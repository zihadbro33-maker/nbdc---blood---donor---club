import 'dotenv/config';
import crypto from 'node:crypto';
import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT || 3000);
const OWNER_ADMIN_EMAIL =
  (process.env.OWNER_ADMIN_EMAIL || 'nesarabadblooddonorclub2017@gmail.com').toLowerCase();

const FIREBASE_API_KEY =
  process.env.VITE_FIREBASE_API_KEY ||
  'AIzaSyDWintXuH26g5rHgOI76gYXBVMh4G8Rcpo';

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface OtpRecord {
  hash: string;
  salt: string;
  expiresAt: number;
  attempts: number;
  subject: string;
}

const emailOtpStore = new Map<string, OtpRecord>();
const mobileOtpStore = new Map<string, OtpRecord>();
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function rateLimit(maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${req.path}:${ip}`;
    const now = Date.now();
    const record = rateLimitMap.get(key);
    if (!record || record.resetAt < now) {
      rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (record.count >= maxRequests) {
      return res.status(429).json({
        ok: false,
        error: 'অনুরোধের সীমা অতিক্রম করেছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
      });
    }
    record.count += 1;
    return next();
  };
}

function hashOtp(otp: string, salt: string): string {
  return crypto.createHmac('sha256', salt).update(otp).digest('hex');
}

function signSessionToken(payload: Record<string, unknown>): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): Record<string, unknown> | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (
    sig.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  ) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (typeof parsed.exp === 'number' && parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

interface VerifiedFirebaseUser {
  localId: string;
  email?: string;
  emailVerified?: boolean;
}

async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser | null> {
  if (!idToken) return null;
  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) return null;
    const data = (await resp.json()) as { users?: VerifiedFirebaseUser[] };
    return data.users && data.users.length > 0 ? data.users[0] : null;
  } catch {
    return null;
  }
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

function isSmsConfigured(): boolean {
  return Boolean(
    process.env.SMS_PROVIDER &&
      process.env.SMS_API_KEY &&
      (process.env.SMS_API_URL || process.env.SMS_PROVIDER === 'bulksmsbd')
  );
}

function isFacebookConfigured(): boolean {
  return Boolean(process.env.FB_PAGE_ID && process.env.FB_PAGE_ACCESS_TOKEN);
}

async function sendRealEmailOtp(toEmail: string, otp: string): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: toEmail,
    subject: 'NBDC Admin Verification OTP — নেছারাবাদ ব্লাড ডোনার ক্লাব',
    text: `আপনার নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) অ্যাডমিন ভেরিফিকেশন OTP কোড: ${otp}\nএই কোডটি ৫ মিনিটের জন্য কার্যকর থাকবে।`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
        <h2 style="color: #b91c1c; margin-top: 0;">নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)</h2>
        <p>অ্যাডমিন ড্যাশবোর্ডে প্রবেশের জন্য আপনার ইমেইল ভেরিফিকেশন OTP কোড:</p>
        <div style="font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #0f172a; background: #fef2f2; padding: 16px; text-align: center; border-radius: 8px; border: 1px solid #fecaca;">
          ${otp}
        </div>
        <p style="font-size: 13px; color: #64748b; margin-top: 16px;">এই কোডটি ৫ মিনিটের মধ্যে ব্যবহার করুন। কারো সাথে শেয়ার করবেন না।</p>
      </div>
    `,
  });
}

async function sendRealSmsOtp(mobile: string, otp: string): Promise<void> {
  const provider = (process.env.SMS_PROVIDER || '').toLowerCase();
  const apiKey = process.env.SMS_API_KEY || '';
  const senderId = process.env.SMS_SENDER_ID || 'NBDC';
  const message = `NBDC Password Reset OTP: ${otp}. Valid for 5 minutes.`;

  if (provider === 'bulksmsbd') {
    const url = new URL(
      process.env.SMS_API_URL || 'https://bulksmsbd.net/api/smsapi'
    );
    url.searchParams.set('api_key', apiKey);
    url.searchParams.set('type', 'text');
    url.searchParams.set('number', `88${mobile}`);
    url.searchParams.set('senderid', senderId);
    url.searchParams.set('message', message);
    const resp = await fetch(url.toString(), { method: 'GET' });
    if (!resp.ok) {
      throw new Error(`BulkSMSBD HTTP ${resp.status}`);
    }
    return;
  }

  if (provider === 'webhook' || provider === 'sslwireless' || provider === 'twilio') {
    const apiUrl = process.env.SMS_API_URL;
    if (!apiUrl) {
      throw new Error('SMS_API_URL is missing');
    }
    const resp = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        api_key: apiKey,
        sender_id: senderId,
        to: `88${mobile}`,
        mobile,
        message,
      }),
    });
    if (!resp.ok) {
      throw new Error(`SMS gateway error HTTP ${resp.status}`);
    }
    return;
  }

  throw new Error(`Unsupported SMS_PROVIDER: ${provider}`);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'nbdc-api',
      integrations: {
        smtpConfigured: isSmtpConfigured(),
        smsConfigured: isSmsConfigured(),
        facebookConfigured: isFacebookConfigured(),
        ownerEmail: OWNER_ADMIN_EMAIL,
      },
    });
  });

  // Admin Email OTP Send
  app.post(
    '/api/admin/send-email-otp',
    rateLimit(5, 5 * 60 * 1000),
    async (req: Request, res: Response) => {
      const authHeader = req.headers.authorization || '';
      const idToken = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';

      const user = await verifyFirebaseIdToken(idToken);
      if (!user || !user.email || !user.emailVerified) {
        return res.status(401).json({
          ok: false,
          error: 'ভেরিফাইড ফায়ারবেস অ্যাকাউন্ট দিয়ে লগইন করুন।',
        });
      }

      if (!isSmtpConfigured()) {
        return res.status(503).json({
          ok: false,
          code: 'SMTP_NOT_CONFIGURED',
          error:
            'সার্ভারে SMTP ইমেইল কনফিগারেশন (SMTP_HOST, SMTP_USER, SMTP_PASS) সেট করা নেই। রিয়েল ইমেইল OTP পাঠাতে এনভায়রনমেন্ট ভ্যারিয়েবল যুক্ত করুন।',
        });
      }

      const otp = String(crypto.randomInt(100000, 999999));
      const salt = crypto.randomBytes(16).toString('hex');
      emailOtpStore.set(user.localId, {
        hash: hashOtp(otp, salt),
        salt,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0,
        subject: user.email.toLowerCase(),
      });

      try {
        await sendRealEmailOtp(user.email, otp);
        return res.json({
          ok: true,
          message: `${user.email} ঠিকানায় ৬ ডিজিটের ভেরিফিকেশন কোড পাঠানো হয়েছে।`,
        });
      } catch (err) {
        emailOtpStore.delete(user.localId);
        return res.status(502).json({
          ok: false,
          error:
            err instanceof Error
              ? `ইমেইল পাঠাতে সমস্যা হয়েছে: ${err.message}`
              : 'ইমেইল পাঠানো সম্ভব হয়নি।',
        });
      }
    }
  );

  // Admin Email OTP Verify
  app.post(
    '/api/admin/verify-email-otp',
    rateLimit(10, 5 * 60 * 1000),
    async (req: Request, res: Response) => {
      const authHeader = req.headers.authorization || '';
      const idToken = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';
      const otp = typeof req.body?.otp === 'string' ? req.body.otp.trim() : '';

      const user = await verifyFirebaseIdToken(idToken);
      if (!user || !user.email || !user.emailVerified) {
        return res.status(401).json({
          ok: false,
          error: 'অবৈধ বা অসমর্থিত সেশন।',
        });
      }

      const record = emailOtpStore.get(user.localId);
      if (!record) {
        return res.status(400).json({
          ok: false,
          error: 'কোনো সক্রিয় OTP পাওয়া যায়নি। নতুন কোড পাঠান।',
        });
      }

      if (record.expiresAt < Date.now()) {
        emailOtpStore.delete(user.localId);
        return res.status(400).json({
          ok: false,
          error: 'OTP-এর মেয়াদ শেষ হয়ে গেছে। নতুন কোড পাঠান।',
        });
      }

      if (record.attempts >= 5) {
        emailOtpStore.delete(user.localId);
        return res.status(429).json({
          ok: false,
          error: 'অনেকবার ভুল চেষ্টা করা হয়েছে। নতুন OTP পাঠান।',
        });
      }

      record.attempts += 1;
      const incomingHash = hashOtp(otp, record.salt);
      if (
        incomingHash.length !== record.hash.length ||
        !crypto.timingSafeEqual(Buffer.from(incomingHash), Buffer.from(record.hash))
      ) {
        return res.status(400).json({
          ok: false,
          error: 'OTP কোডটি সঠিক নয়।',
        });
      }

      emailOtpStore.delete(user.localId);
      const otpSessionToken = signSessionToken({
        uid: user.localId,
        email: user.email.toLowerCase(),
        exp: Date.now() + 8 * 60 * 60 * 1000,
      });

      return res.json({
        ok: true,
        otpSessionToken,
      });
    }
  );

  // Real Mobile OTP for Password Reset (never simulated)
  app.post(
    '/api/auth/send-mobile-otp',
    rateLimit(3, 10 * 60 * 1000),
    async (req: Request, res: Response) => {
      const mobile = typeof req.body?.mobile === 'string' ? req.body.mobile.trim() : '';
      if (!/^01[3-9][0-9]{8}$/.test(mobile)) {
        return res.status(400).json({
          ok: false,
          error: 'সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন (01XXXXXXXXX)।',
        });
      }

      if (!isSmsConfigured()) {
        return res.status(503).json({
          ok: false,
          code: 'SMS_NOT_CONFIGURED',
          error:
            'সার্ভারে রিয়েল SMS গেটওয়ে কনফিগার করা নেই (SMS_PROVIDER, SMS_API_KEY)। অনুগ্রহ করে SMS প্রদানকারীর তথ্য কনফিগার করুন অথবা Firebase Phone OTP ব্যবহার করুন।',
        });
      }

      const otp = String(crypto.randomInt(100000, 999999));
      const salt = crypto.randomBytes(16).toString('hex');
      mobileOtpStore.set(mobile, {
        hash: hashOtp(otp, salt),
        salt,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0,
        subject: mobile,
      });

      try {
        await sendRealSmsOtp(mobile, otp);
        return res.json({
          ok: true,
          message: `${mobile} নম্বরে ভেরিফিকেশন OTP পাঠানো হয়েছে।`,
        });
      } catch (err) {
        mobileOtpStore.delete(mobile);
        return res.status(502).json({
          ok: false,
          error:
            err instanceof Error
              ? `SMS পাঠাতে ব্যর্থ: ${err.message}`
              : 'SMS পাঠানো সম্ভব হয়নি।',
        });
      }
    }
  );

  app.post(
    '/api/auth/verify-mobile-otp',
    rateLimit(10, 10 * 60 * 1000),
    (req: Request, res: Response) => {
      const mobile = typeof req.body?.mobile === 'string' ? req.body.mobile.trim() : '';
      const otp = typeof req.body?.otp === 'string' ? req.body.otp.trim() : '';
      if (!/^01[3-9][0-9]{8}$/.test(mobile) || !/^\d{6}$/.test(otp)) {
        return res.status(400).json({
          ok: false,
          error: 'সঠিক মোবাইল নম্বর ও ৬ ডিজিটের OTP দিন।',
        });
      }

      const record = mobileOtpStore.get(mobile);
      if (!record || record.expiresAt < Date.now() || record.attempts >= 5) {
        mobileOtpStore.delete(mobile);
        return res.status(400).json({
          ok: false,
          error: 'OTP-এর মেয়াদ শেষ বা অকার্যকর। পুনরায় কোড পাঠান।',
        });
      }

      record.attempts += 1;
      const incomingHash = hashOtp(otp, record.salt);
      if (
        incomingHash.length !== record.hash.length ||
        !crypto.timingSafeEqual(Buffer.from(incomingHash), Buffer.from(record.hash))
      ) {
        return res.status(400).json({
          ok: false,
          error: 'OTP কোডটি সঠিক নয়।',
        });
      }

      mobileOtpStore.delete(mobile);
      const resetToken = signSessionToken({
        mobile,
        purpose: 'password-reset',
        exp: Date.now() + 10 * 60 * 1000,
      });
      return res.json({ ok: true, resetToken });
    }
  );

  // Complete Mobile OTP Password Reset (via Cloud Function URL or Firebase Auth Admin API if configured)
  app.post(
    '/api/auth/complete-password-reset',
    rateLimit(5, 10 * 60 * 1000),
    async (req: Request, res: Response) => {
      const resetToken =
        typeof req.body?.resetToken === 'string' ? req.body.resetToken.trim() : '';
      const newPassword =
        typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

      if (!resetToken || newPassword.length < 6 || newPassword.length > 128) {
        return res.status(400).json({
          ok: false,
          error: 'সঠিক রিসেট টোকেন এবং কমপক্ষে ৬ অক্ষরের নতুন পাসওয়ার্ড দিন।',
        });
      }

      const verified = verifySessionToken(resetToken);
      if (
        !verified ||
        verified.purpose !== 'password-reset' ||
        typeof verified.mobile !== 'string'
      ) {
        return res.status(401).json({
          ok: false,
          error: 'রিসেট টোকেনের মেয়াদ শেষ বা অবৈধ। অনুগ্রহ করে পুনরায় OTP যাচাই করুন।',
        });
      }

      const resetFunctionUrl = process.env.CLOUD_FUNCTION_RESET_URL;
      const internalKey = process.env.INTERNAL_FUNCTION_KEY;
      if (!resetFunctionUrl || !internalKey) {
        return res.status(503).json({
          ok: false,
          code: 'PASSWORD_RESET_BACKEND_NOT_CONFIGURED',
          error:
            'পাসওয়ার্ড পরিবর্তনের জন্য Firebase Cloud Function (`completeDonorPasswordReset`) ডিপ্লয় করে CLOUD_FUNCTION_RESET_URL ও INTERNAL_FUNCTION_KEY সেট করুন।',
        });
      }

      try {
        const fnResp = await fetch(resetFunctionUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-internal-key': internalKey,
          },
          body: JSON.stringify({
            mobile: verified.mobile,
            newPassword,
          }),
        });
        const fnData = (await fnResp.json()) as { ok?: boolean; error?: string };
        if (!fnResp.ok || !fnData.ok) {
          return res.status(502).json({
            ok: false,
            error: fnData.error || 'পাসওয়ার্ড আপডেট সম্পন্ন করা যায়নি।',
          });
        }
        return res.json({
          ok: true,
          message: 'আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে। এখন নতুন পাসওয়ার্ড দিয়ে লগইন করুন।',
        });
      } catch (err) {
        return res.status(502).json({
          ok: false,
          error:
            err instanceof Error
              ? `সার্ভার ত্রুটি: ${err.message}`
              : 'পাসওয়ার্ড রিসেট ব্যর্থ হয়েছে।',
        });
      }
    }
  );

  // Official Facebook Page Publish (never fakes success)
  app.post(
    '/api/facebook/publish-request',
    rateLimit(15, 5 * 60 * 1000),
    async (req: Request, res: Response) => {
      const authHeader = req.headers.authorization || '';
      const idToken = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';
      const user = await verifyFirebaseIdToken(idToken);
      if (!user || !user.emailVerified) {
        return res.status(401).json({ ok: false, error: 'অ্যাডমিন অনুমোদন প্রয়োজন।' });
      }

      const otpHeader = req.headers['x-admin-otp-token'];
      if (isSmtpConfigured()) {
        const otpSession =
          typeof otpHeader === 'string' ? verifySessionToken(otpHeader) : null;
        if (!otpSession || otpSession.uid !== user.localId) {
          return res.status(403).json({
            ok: false,
            error: 'ইমেইল OTP ভেরিফিকেশন সম্পন্ন করুন।',
          });
        }
      }

      const message =
        typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      if (!message || message.length > 2000) {
        return res.status(400).json({ ok: false, error: 'পোস্টের বার্তা সঠিক নয়।' });
      }

      if (!isFacebookConfigured()) {
        return res.status(200).json({
          ok: false,
          configured: false,
          message:
            'অফিসিয়াল Facebook Graph API টোকেন কনফিগার করা নেই। নিচের রেডি-টু-শেয়ার বার্তা কপি করে অফিসিয়াল গ্রুপ বা পেজে পোস্ট করুন।',
        });
      }

      try {
        const pageId = process.env.FB_PAGE_ID!;
        const token = process.env.FB_PAGE_ACCESS_TOKEN!;
        const fbResp = await fetch(
          `https://graph.facebook.com/v21.0/${encodeURIComponent(pageId)}/feed`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message,
              access_token: token,
            }),
          }
        );
        const fbData = (await fbResp.json()) as { id?: string; error?: { message?: string } };
        if (!fbResp.ok || !fbData.id) {
          return res.status(502).json({
            ok: false,
            configured: true,
            error: fbData.error?.message || 'Facebook Graph API-তে পোস্ট ব্যর্থ হয়েছে।',
          });
        }
        return res.json({
          ok: true,
          configured: true,
          postId: fbData.id,
          message: 'অফিসিয়াল Facebook পেজে সফলভাবে প্রকাশিত হয়েছে।',
        });
      } catch (err) {
        return res.status(502).json({
          ok: false,
          configured: true,
          error: err instanceof Error ? err.message : 'Facebook প্রকাশনা ব্যর্থ।',
        });
      }
    }
  );

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NBDC Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
