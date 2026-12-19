# NBDC Security Specification & Data Invariants

## 1. Security Architecture & Zero-Trust Boundaries
- **Project**: `nesarabad-blood-donor-club` (Firebase Auth + Firestore + Storage + Functions + App Check)
- **Default-Deny Root**: Global match `/{document=**}` blocks all reads/writes by default.
- **Admin RBAC**:
  - Owner Admin bootstrapped by verified email claim (`nesarabadblooddonorclub2017@gmail.com` with `email_verified == true`) or `admins/{uid}.role == 'OWNER'`.
  - Sub-admins require `admins/{uid}` document with `active == true`, `email_verified == true`, and explicit permission flags (`donors`, `requests`, `committee`, `activities`, `gallery`, `emergency`, `notifications`, `analytics`, `logs`).
  - Admin web login is additionally protected by server-side Email OTP (`/api/admin/send-email-otp`, `/api/admin/verify-email-otp`) when SMTP is configured.

## 2. Data Invariants & PII Isolation
1. **Donor Records (`donors/{donorId}`)**:
   - **Never readable or listable publicly**: Only the owner (`request.auth.uid == donorId`) or admins with `donors` permission may read a donor record.
   - **Immutable verification fields on self-update**: A donor editing their own profile can only update `fullName`, `address`, and `updatedAt`. They cannot alter `status`, `previousDonationsCount`, `lastDonationDate`, `donorCode`, or `uid`.
   - **Self-registration status**: Newly registered self-donors must set `status == 'PENDING'`, `registeredBy == 'SELF'`, `consentAccepted == true`.
2. **Phone Duplicate Prevention (`donor_phone_index/{mobile}`)**:
   - `list` is strictly disabled (`allow list: if false`) to prevent phone number enumeration/scraping.
   - `get` is permitted only for an exact `01[3-9][0-9]{8}` mobile document ID during duplicate checks.
3. **Public QR Verification Cards (`donor_id_cards/{donorCode}`)**:
   - Contains non-PII verification metadata only (`donorCode`, `donorId`, `fullName`, `bloodGroup`, `status`, `totalDonations`). Phone numbers, addresses, and dates of birth are strictly excluded.
   - `list` is disabled (`allow list: if false`) so cards can only be resolved by exact QR code lookup (`get`).
4. **Blood Requests (`blood_requests/{requestId}`)**:
   - Public creation permitted with `status == 'PENDING'` and `fbPublished == false`.
   - Reading contact details is restricted to admins with `requests` permission or the creating `requesterUid`.
5. **Immutable Audit Logs (`admin_logs/{logId}`)**:
   - `update` and `delete` are permanently denied (`if false`) so no administrator can erase or tamper with action history.
   - `create` validates `incoming().adminId == request.auth.uid` to prevent log spoofing.

## 3. Dirty Dozen Attack Matrix (Verified Controls)
| # | Attack Scenario | Expected Rule Result | Control Mechanism |
|---|---|---|---|
| 1 | Unauthenticated user reads `/donors` or `/donors/{id}` | **DENY** | `donors` get/list restricted to self UID or `hasPermission('donors')` |
| 2 | Unauthenticated user lists `/donor_phone_index` to scrape phones | **DENY** | `allow list: if false` on `donor_phone_index` |
| 3 | Donor updates own doc with `status: 'APPROVED'` | **DENY** | `incoming().status == existing().status` + `hasOnly(['fullName', 'address', 'updatedAt'])` |
| 4 | Donor increments own `previousDonationsCount` directly | **DENY** | `incoming().previousDonationsCount == existing().previousDonationsCount` |
| 5 | Sub-admin adds another admin in `/admins/{uid}` | **DENY** | `admins` create/delete restricted to `isOwnerAdmin()` |
| 6 | Unverified email account matches admin email claim | **DENY** | `request.auth.token.email_verified == true` enforced |
| 7 | Admin attempts to delete or edit `/admin_logs/{id}` | **DENY** | `allow update, delete: if false` |
| 8 | Admin writes spoofed `adminId` in `/admin_logs` | **DENY** | `incoming().adminId == request.auth.uid` |
| 9 | Anonymous user lists `/donor_id_cards` | **DENY** | `allow list: if false` |
| 10 | Requester submits blood request pre-approved (`status: 'APPROVED'`) | **DENY** | `incoming().status == 'PENDING' && incoming().fbPublished == false` |
| 11 | Sub-admin without `donors` permission reads `/donors` | **DENY** | Explicit `hasPermission('donors')` check |
| 12 | Oversized or non-image file uploaded to Firebase Storage | **DENY** | `storage.rules` enforces `image/.*` and `size < 5 * 1024 * 1024` |
