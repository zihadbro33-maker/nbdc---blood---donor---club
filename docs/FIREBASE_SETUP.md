# Nesarabad Blood Donor Club (NBDC) — Firebase & Deployment Setup Guide

This application is wired to your Firebase project **`nesarabad-blood-donor-club`** (`src/firebase/config.ts`).

## 1. Required Services to Activate in Firebase Console

Open [Firebase Console — nesarabad-blood-donor-club](https://console.firebase.google.com/project/nesarabad-blood-donor-club) and verify these services are enabled:

1. **Authentication** (`Build → Authentication → Sign-in method`)
   - Enable **Email/Password** (used for both donor login and verified Admin login).
   - Enable **Google** (recommended for verified admin Google login `nesarabadblooddonorclub2017@gmail.com`).
   - Enable **Phone** (if using Firebase Phone Auth directly; note that mobile OTP password reset also supports a real backend SMS gateway via `.env`).
   - Go to **Authentication → Settings → Authorized domains** and add:
     - `ais-dev-4kvjo7vn7igxyojpeo2wdp-695481229896.asia-northeast1.run.app`
     - `ais-pre-4kvjo7vn7igxyojpeo2wdp-695481229896.asia-northeast1.run.app`
     - Your production custom domain (if any).

2. **Cloud Firestore** (`Build → Firestore Database`)
   - Ensure the `(default)` database is created.
   - Paste the contents of `/firestore.rules` into **Firestore → Rules** and click **Publish**.

3. **Firebase Storage** (`Build → Storage`)
   - Click **Get started** to activate `nesarabad-blood-donor-club.firebasestorage.app`.
   - Paste the contents of `/storage.rules` into **Storage → Rules** and click **Publish**.

4. **Firebase Cloud Messaging (FCM)** (`Project Settings → Cloud Messaging`)
   - Under **Web configuration → Web Push certificates**, generate a **VAPID key pair** and set `VITE_FIREBASE_VAPID_KEY` in AI Studio Secrets / `.env`.

5. **Firebase App Check** (`Build → App Check`)
   - Register your Web App with **reCAPTCHA v3** and set `VITE_RECAPTCHA_SITE_KEY` in AI Studio Secrets / `.env`.

## 2. Backend Environment Variables (Optional Integrations)

Configure these in AI Studio Secrets or `.env` (never commit secrets):

- `OWNER_ADMIN_EMAIL`: `nesarabadblooddonorclub2017@gmail.com`
- **Admin Email OTP (SMTP):** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- **Mobile OTP SMS Provider (Forgot Password):** `SMS_PROVIDER` (`bulksmsbd` | `sslwireless` | `twilio` | `webhook`), `SMS_API_URL`, `SMS_API_KEY`, `SMS_SENDER_ID`
- **Mobile OTP Password Reset Bridge (Firebase Cloud Function):** `CLOUD_FUNCTION_RESET_URL` (the deployed HTTPS URL of `completeDonorPasswordReset`), `INTERNAL_FUNCTION_KEY` (matching secret set on the Cloud Function)
- **Facebook Official Page Publishing:** `FB_PAGE_ID`, `FB_PAGE_ACCESS_TOKEN`

## 3. Deploying Rules & Cloud Functions (CLI)

The repository includes `/firebase.json`, `/firestore.rules`, `/storage.rules`, and `/functions/src/index.ts`. To deploy rules, Storage rules, and Cloud Functions together:

```bash
cd functions && npm install && npm run build && cd ..
firebase deploy --only firestore:rules,storage,functions --project nesarabad-blood-donor-club
```

