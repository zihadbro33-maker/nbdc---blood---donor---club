/**
 * Firestore Security Rules Test Specification (Emulator Suite)
 * Run with: npx firebase emulators:exec --only firestore "npx vitest run firestore.rules.test.ts"
 */
import * as fs from 'fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';

const PROJECT_ID = 'nesarabad-blood-donor-club';

let testEnv: RulesTestEnvironment;

export async function runRulesSuite(): Promise<void> {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
    },
  });

  // 1. Anonymous user cannot read/list donor PII
  const anon = testEnv.unauthenticatedContext().firestore();
  await assertFails(anon.collection('donors').get());
  await assertFails(anon.collection('donor_phone_index').get());
  await assertFails(anon.collection('donor_id_cards').get());

  // 2. Donor self-registration creates PENDING donor and cannot self-approve
  const donorCtx = testEnv.authenticatedContext('donor_123', {
    email: 'donor_01711111111@donor.nesarabad-blood-donor-club.local',
    email_verified: false,
  });
  const donorDb = donorCtx.firestore();

  await assertSucceeds(
    donorDb.collection('donors').doc('donor_123').set({
      uid: 'donor_123',
      donorCode: 'NBDC-1234',
      fullName: 'Test Donor',
      mobile: '01711111111',
      bloodGroup: 'O+',
      address: 'Nesarabad, Pirojpur',
      previousDonationsCount: 0,
      lastDonationDate: '',
      status: 'PENDING',
      consentAccepted: true,
      registeredBy: 'SELF',
    })
  );

  // Privilege escalation attempt blocked
  await assertFails(
    donorDb.collection('donors').doc('donor_123').update({
      status: 'APPROVED',
    })
  );

  // 3. Verified Owner Admin can approve donor & logs remain immutable
  const ownerCtx = testEnv.authenticatedContext('owner_uid', {
    email: 'nesarabadblooddonorclub2017@gmail.com',
    email_verified: true,
  });
  const ownerDb = ownerCtx.firestore();

  await assertSucceeds(
    ownerDb.collection('donors').doc('donor_123').update({
      status: 'APPROVED',
    })
  );

  const logRef = ownerDb.collection('admin_logs').doc('log_1');
  await assertSucceeds(
    logRef.set({
      adminId: 'owner_uid',
      adminDisplayName: 'Owner',
      action: 'DONOR_STATUS_APPROVED',
      targetId: 'donor_123',
      details: 'Approved',
      timestamp: new Date().toISOString(),
    })
  );
  await assertFails(logRef.delete());

  await testEnv.cleanup();
}
