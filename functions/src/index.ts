import * as crypto from 'crypto';
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { HttpsError, onCall, onRequest } from 'firebase-functions/v2/https';
import {
  onDocumentCreated,
  onDocumentUpdated,
} from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';

initializeApp();

const FIRESTORE_DATABASE_ID =
  process.env.FIRESTORE_DATABASE_ID || 'ai-studio-be3dff71-4452-44bf-a79e-2b5a814a10ee';
const db = getFirestore(FIRESTORE_DATABASE_ID);
const authAdmin = getAuth();
const messaging = getMessaging();

const OWNER_EMAIL = 'nesarabadblooddonorclub2017@gmail.com';
const REGION = 'asia-south1';

function chunkTokens(tokens: string[], size = 500): string[][] {
  const chunks: string[][] = [];
  for (let i = 0; i < tokens.length; i += size) {
    chunks.push(tokens.slice(i, i + size));
  }
  return chunks;
}

async function sendMulticastNotification(params: {
  tokens: string[];
  title: string;
  body: string;
  imageUrl?: string;
  data?: Record<string, string>;
}): Promise<number> {
  const uniqueTokens = Array.from(new Set(params.tokens.filter(Boolean)));
  if (uniqueTokens.length === 0) return 0;

  let totalSuccess = 0;
  for (const batch of chunkTokens(uniqueTokens, 500)) {
    const resp = await messaging.sendEachForMulticast({
      tokens: batch,
      notification: {
        title: params.title,
        body: params.body,
        ...(params.imageUrl ? { imageUrl: params.imageUrl } : {}),
      },
      data: params.data || {},
    });
    totalSuccess += resp.successCount;

    // Clean up invalid/unregistered tokens
    const invalidDocs: string[] = [];
    resp.responses.forEach((r, idx) => {
      const code = r.error?.code;
      if (
        code === 'messaging/registration-token-not-registered' ||
        code === 'messaging/invalid-registration-token'
      ) {
        invalidDocs.push(batch[idx]);
      }
    });
    if (invalidDocs.length > 0) {
      const snap = await db
        .collection('fcm_tokens')
        .where('token', 'in', invalidDocs.slice(0, 30))
        .get();
      const deleteOps = snap.docs.map((d) => d.ref.delete());
      await Promise.all(deleteOps);
    }
  }
  return totalSuccess;
}

// 1. Trigger FCM notification to admins when a new blood request is submitted
export const onBloodRequestCreated = onDocumentCreated(
  {
    document: 'blood_requests/{requestId}',
    region: REGION,
    database: FIRESTORE_DATABASE_ID,
  },
  async (event) => {
    const data = event.data?.data();
    if (!data) return;

    const adminsSnap = await db.collection('admins').where('active', '==', true).get();
    const adminUids = adminsSnap.docs.map((d) => d.id);
    if (adminUids.length === 0) return;

    const tokenSnap = await db
      .collection('fcm_tokens')
      .where('uid', 'in', adminUids.slice(0, 30))
      .get();
    const tokens = tokenSnap.docs.map((d) => String(d.data().token || ''));

    await sendMulticastNotification({
      tokens,
      title: `নতুন জরুরি রক্তের আবেদন (${data.bloodGroup || ''})`,
      body: `${data.bloodAmount || ''} · স্থান: ${data.donationLocation || ''} · কোড: ${data.requestCode || ''}`,
      data: {
        type: 'BLOOD_REQUEST',
        requestId: event.params.requestId,
      },
    });
  }
);

// 2. Sync public QR verification card & notify donor when donor status changes
export const onDonorStatusChanged = onDocumentUpdated(
  {
    document: 'donors/{donorId}',
    region: REGION,
    database: FIRESTORE_DATABASE_ID,
  },
  async (event) => {
    const before = event.data?.before.data();
    const after = event.data?.after.data();
    if (!before || !after) return;
    if (before.status === after.status && before.previousDonationsCount === after.previousDonationsCount) {
      return;
    }

    if (after.donorCode) {
      await db
        .collection('donor_id_cards')
        .doc(String(after.donorCode))
        .set(
          {
            donorCode: after.donorCode,
            donorId: event.params.donorId,
            fullName: after.fullName,
            bloodGroup: after.bloodGroup,
            status: after.status,
            totalDonations: after.previousDonationsCount || 0,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
    }

    if (before.status !== 'APPROVED' && after.status === 'APPROVED' && after.uid) {
      const tokenSnap = await db
        .collection('fcm_tokens')
        .where('uid', '==', String(after.uid))
        .get();
      const tokens = tokenSnap.docs.map((d) => String(d.data().token || ''));
      await sendMulticastNotification({
        tokens,
        title: 'অভিনন্দন! আপনার রক্তদাতা প্রোফাইল অনুমোদিত হয়েছে',
        body: 'এখন আপনি NBDC অ্যাপে লগইন করে আপনার ডিজিটাল ডোনার আইডি কার্ড ডাউনলোড করতে পারবেন।',
        data: {
          type: 'DONOR_APPROVAL',
          donorCode: String(after.donorCode || ''),
        },
      });
    }
  }
);

// 3. Admin-triggered broadcast push notification (RBAC verified)
export const sendAdminBroadcastNotification = onCall(
  { region: REGION },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'অনুগ্রহ করে প্রথমে অ্যাডমিন হিসেবে লগইন করুন।');
    }

    const uid = request.auth.uid;
    const email = String(request.auth.token.email || '').toLowerCase();
    const emailVerified = request.auth.token.email_verified === true;
    const isOwner = emailVerified && email === OWNER_EMAIL;

    if (!isOwner) {
      const adminDoc = await db.collection('admins').doc(uid).get();
      const adminData = adminDoc.data();
      const perms = Array.isArray(adminData?.permissions) ? adminData.permissions : [];
      if (
        !adminDoc.exists ||
        !emailVerified ||
        adminData?.active !== true ||
        (adminData?.role !== 'OWNER' && !perms.includes('notifications'))
      ) {
        throw new HttpsError('permission-denied', 'নোটিফিকেশন পাঠানোর অনুমতি নেই।');
      }
    }

    const title = String(request.data?.title || '').trim();
    const message = String(request.data?.message || '').trim();
    const imageUrl = String(request.data?.imageUrl || '').trim();
    const audience = String(request.data?.audience || 'ALL');

    if (!title || !message) {
      throw new HttpsError('invalid-argument', 'শিরোনাম ও বার্তা প্রয়োজন।');
    }

    let targetTokens: string[] = [];
    if (audience === 'ADMINS') {
      const adminsSnap = await db.collection('admins').where('active', '==', true).get();
      const adminUids = adminsSnap.docs.map((d) => d.id);
      if (adminUids.length > 0) {
        const snap = await db
          .collection('fcm_tokens')
          .where('uid', 'in', adminUids.slice(0, 30))
          .get();
        targetTokens = snap.docs.map((d) => String(d.data().token || ''));
      }
    } else if (audience === 'APPROVED_DONORS') {
      const donorsSnap = await db
        .collection('donors')
        .where('status', '==', 'APPROVED')
        .limit(500)
        .get();
      const approvedUids = new Set(donorsSnap.docs.map((d) => String(d.data().uid || d.id)));
      const allTokensSnap = await db.collection('fcm_tokens').get();
      targetTokens = allTokensSnap.docs
        .filter((d) => approvedUids.has(String(d.data().uid || '')))
        .map((d) => String(d.data().token || ''));
    } else {
      const allTokensSnap = await db.collection('fcm_tokens').get();
      targetTokens = allTokensSnap.docs.map((d) => String(d.data().token || ''));
    }

    const sentCount = await sendMulticastNotification({
      tokens: targetTokens,
      title,
      body: message,
      ...(imageUrl ? { imageUrl } : {}),
      data: { type: String(request.data?.category || 'ANNOUNCEMENT') },
    });

    return { ok: true, sentCount };
  }
);

// 4. Complete Mobile OTP Password Reset (called only by trusted NBDC backend with INTERNAL_FUNCTION_KEY)
export const completeDonorPasswordReset = onRequest(
  { region: REGION },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).json({ ok: false, error: 'Method Not Allowed' });
      return;
    }

    const expectedKey = process.env.INTERNAL_FUNCTION_KEY || '';
    const providedKey = String(req.headers['x-internal-key'] || '');
    if (
      !expectedKey ||
      providedKey.length !== expectedKey.length ||
      !crypto.timingSafeEqual(Buffer.from(providedKey), Buffer.from(expectedKey))
    ) {
      res.status(403).json({ ok: false, error: 'Forbidden' });
      return;
    }

    const mobile = typeof req.body?.mobile === 'string' ? req.body.mobile.trim() : '';
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (!/^01[3-9][0-9]{8}$/.test(mobile) || newPassword.length < 6 || newPassword.length > 128) {
      res.status(400).json({ ok: false, error: 'Invalid mobile number or password.' });
      return;
    }

    try {
      const phoneSnap = await db.collection('donor_phone_index').doc(mobile).get();
      let targetUid = phoneSnap.exists ? String(phoneSnap.data()?.uid || '') : '';

      if (!targetUid) {
        const fallbackEmail = `donor_${mobile}@donor.nesarabad-blood-donor-club.local`;
        const userRecord = await authAdmin.getUserByEmail(fallbackEmail);
        targetUid = userRecord.uid;
      }

      await authAdmin.updateUser(targetUid, { password: newPassword });
      res.json({ ok: true });
    } catch (err) {
      res.status(404).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Account lookup failed.',
      });
    }
  }
);

// 5. Scheduled Daily Firestore Backup Export (requires Cloud Storage bucket & IAM export permissions)
export const scheduledFirestoreBackup = onSchedule(
  { schedule: 'every 24 hours', region: REGION },
  async () => {
    const projectId = process.env.GCLOUD_PROJECT || process.env.GCP_PROJECT || 'nesarabad-blood-donor-club';
    const bucketUri =
      process.env.BACKUP_BUCKET_URI || `gs://${projectId}-firestore-backups`;
    const { GoogleAuth } = await import('google-auth-library');
    const authClient = await new GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/datastore'],
    }).getClient();
    const tokenResp = await authClient.getAccessToken();
    const accessToken = tokenResp.token;
    if (!accessToken) {
      console.error('Failed to obtain access token for Firestore backup.');
      return;
    }

    const resp = await fetch(
      `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${FIRESTORE_DATABASE_ID}:exportDocuments`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          outputUriPrefix: `${bucketUri}/${new Date().toISOString().slice(0, 10)}`,
        }),
      }
    );
    if (!resp.ok) {
      const text = await resp.text();
      console.error('Firestore export failed:', resp.status, text);
    } else {
      console.log('Scheduled Firestore backup initiated successfully.');
    }
  }
);

// 6. Check APPROVED donors who completed 3 months (90 days) since last donation and notify admins
export const checkThreeMonthEligibleDonors = onSchedule(
  { schedule: 'every 12 hours', region: REGION },
  async () => {
    const donorsSnap = await db
      .collection('donors')
      .where('status', '==', 'APPROVED')
      .get();

    const nowMs = Date.now();
    const newlyEligible: Array<{
      id: string;
      donorCode: string;
      fullName: string;
      bloodGroup: string;
      mobile: string;
      lastDonationDate: string;
    }> = [];

    for (const docSnap of donorsSnap.docs) {
      const d = docSnap.data();
      const lastDate = String(d.lastDonationDate || '').trim();
      if (!lastDate) continue;
      if (d.eligibilityNotifiedForDate === lastDate) continue;

      const parsed = new Date(lastDate);
      if (Number.isNaN(parsed.getTime())) continue;
      const days = Math.floor((nowMs - parsed.getTime()) / (1000 * 60 * 60 * 24));
      if (days < 90) continue;

      newlyEligible.push({
        id: docSnap.id,
        donorCode: String(d.donorCode || ''),
        fullName: String(d.fullName || ''),
        bloodGroup: String(d.bloodGroup || ''),
        mobile: String(d.mobile || ''),
        lastDonationDate: lastDate,
      });
    }

    if (newlyEligible.length === 0) return;

    const nowIso = new Date().toISOString();
    for (const donor of newlyEligible.slice(0, 50)) {
      const alertId = `${donor.id}_${donor.lastDonationDate}`.replace(/[^a-zA-Z0-9_-]/g, '_');
      await db
        .collection('admin_notifications')
        .doc(alertId)
        .set(
          {
            type: 'THREE_MONTH_ELIGIBLE',
            donorId: donor.id,
            donorCode: donor.donorCode,
            donorName: donor.fullName,
            bloodGroup: donor.bloodGroup,
            mobile: donor.mobile,
            lastDonationDate: donor.lastDonationDate,
            title: `৩ মাস পূর্ণ: ${donor.fullName} (${donor.bloodGroup})`,
            message: `${donor.fullName} (${donor.bloodGroup}, মোবাইল: ${donor.mobile})-এর সর্বশেষ রক্তদানের (${donor.lastDonationDate}) ৩ মাস পূর্ণ হয়েছে এবং তিনি পুনরায় রক্তদানের জন্য প্রস্তুত।`,
            read: false,
            createdAt: nowIso,
          },
          { merge: true }
        );
      await db
        .collection('donors')
        .doc(donor.id)
        .update({ eligibilityNotifiedForDate: donor.lastDonationDate });
    }

    const adminsSnap = await db.collection('admins').where('active', '==', true).get();
    const adminUids = adminsSnap.docs.map((a) => a.id);
    if (adminUids.length === 0) return;

    const tokenSnap = await db
      .collection('fcm_tokens')
      .where('uid', 'in', adminUids.slice(0, 30))
      .get();
    const tokens = tokenSnap.docs.map((t) => String(t.data().token || ''));
    const previewNames = newlyEligible
      .slice(0, 3)
      .map((x) => `${x.fullName} (${x.bloodGroup})`)
      .join(', ');

    await sendMulticastNotification({
      tokens,
      title: `${newlyEligible.length} জন রক্তদাতার ৩ মাস পূর্ণ হয়েছে`,
      body: `${previewNames} — এখন রক্তদানের জন্য প্রস্তুত। ডোনার ডিরেক্টরি দেখুন।`,
      data: { type: 'ELIGIBILITY_READY' },
    });
  }
);

