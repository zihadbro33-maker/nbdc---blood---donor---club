import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  LogIn,
  ShieldCheck,
} from 'lucide-react';
import { auth } from '../firebase/config';
import { useNBDC } from '../context/NBDCContext';
import {
  createDonorProfile,
  fetchAdminProfile,
  isMobileRegistered,
  recordAdminDeviceLogin,
  upsertOwnerAdminOnLogin,
  writeAdminLog,
} from '../services/firebaseService';
import { BLOOD_GROUPS, type BloodGroup } from '../types/nbdc';
import {
  AUTHORIZED_OWNER_EMAIL,
  collectClientDeviceInfoAsync,
  getLocalTodayDateKey,
  isValidBdMobile,
  MANDATORY_CONSENT_TEXT,
  mobileToAuthEmail,
  NBDC_LOGO_PATH,
  normalizeBdMobile,
} from '../utils/nbdcHelpers';

type AuthMode = 'signup' | 'login' | 'forgot';

export const AuthPage: React.FC = () => {
  const {
    user,
    donorProfile,
    refreshDonorProfile,
    setActiveSection,
    setAdminMode,
    setAdminUser,
    showToast,
  } = useNBDC();
  const [mode, setMode] = useState<AuthMode>('login');

  // Sign Up state
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | ''>('');
  const [address, setAddress] = useState('');
  const [donationCount, setDonationCount] = useState('0');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [password, setPassword] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);

  // Login state
  const [loginMobile, setLoginMobile] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Forgot Password state (real backend SMS OTP)
  const [forgotMobile, setForgotMobile] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerifiedToken, setOtpVerifiedToken] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const parsedCount = Number(donationCount);
  const showLastDonationField = !Number.isNaN(parsedCount) && parsedCount >= 1;

  const isSignUpValid =
    fullName.trim().length >= 2 &&
    isValidBdMobile(mobile) &&
    bloodGroup !== '' &&
    address.trim().length >= 3 &&
    donationCount !== '' &&
    !Number.isNaN(parsedCount) &&
    parsedCount >= 0 &&
    (!showLastDonationField || lastDonationDate.trim().length > 0) &&
    password.length >= 6 &&
    consentAccepted;

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignUpValid || !bloodGroup) return;
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const normalized = normalizeBdMobile(mobile);
      const alreadyExists = await isMobileRegistered(normalized);
      if (alreadyExists) {
        setErrorMsg(
          'এই মোবাইল নম্বরটি দিয়ে ইতোমধ্যে একটি রক্তদাতা অ্যাকাউন্ট নিবন্ধিত রয়েছে। দয়া করে লগইন করুন।'
        );
        setSubmitting(false);
        return;
      }

      const authEmail = mobileToAuthEmail(normalized);
      const cred = await createUserWithEmailAndPassword(auth, authEmail, password);

      await createDonorProfile({
        uid: cred.user.uid,
        fullName,
        mobile: normalized,
        bloodGroup,
        address,
        previousDonationsCount: parsedCount,
        lastDonationDate: showLastDonationField ? lastDonationDate : '',
        consentAccepted,
        consentText: MANDATORY_CONSENT_TEXT,
      });

      // Sign out so user explicitly logs in with registered mobile & password
      await signOut(auth);

      setSuccessMsg(
        'অভিনন্দন! আপনার রক্তদাতা নিবন্ধন সফলভাবে সম্পন্ন হয়েছে এবং অনুমোদনের (PENDING) জন্য পাঠানো হয়েছে। এখন আপনার নিবন্ধিত মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।'
      );
      setLoginMobile(normalized);
      setFullName('');
      setMobile('');
      setBloodGroup('');
      setAddress('');
      setDonationCount('0');
      setLastDonationDate('');
      setPassword('');
      setConsentAccepted(false);
      setMode('login');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('auth/email-already-in-use')) {
        setErrorMsg(
          'এই মোবাইল নম্বর দিয়ে আগে থেকেই অ্যাকাউন্ট রয়েছে। দয়া করে লগইন করুন অথবা পাসওয়ার্ড রিসেট ব্যবহার করুন।'
        );
      } else if (msg.includes('auth/operation-not-allowed')) {
        setErrorMsg(
          'Firebase Console-এ Email/Password Authentication চালু করা নেই। অনুগ্রহ করে Authentication → Sign-in method থেকে Email/Password চালু করুন।'
        );
      } else if (
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('permission-denied') ||
        msg.includes('Cloud Firestore API')
      ) {
        setErrorMsg(
          'Firebase Firestore ডাটাবেস এখনো সক্রিয় করা হয়নি অথবা Security Rules পাবলিশ করা নেই। Firebase Console থেকে Firestore Database চালু করে firestore.rules পাবলিশ করুন।'
        );
      } else {
        setErrorMsg(`নিবন্ধন সম্পন্ন করা যায়নি: ${msg}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const rawIdentifier = loginMobile.trim();
    const isEmailInput = rawIdentifier.includes('@');

    if (!isEmailInput && !isValidBdMobile(rawIdentifier)) {
      setErrorMsg('সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।');
      return;
    }
    if (isEmailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawIdentifier)) {
      setErrorMsg('সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।');
      return;
    }
    if (loginPassword.length < 6) {
      setErrorMsg('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }

    setSubmitting(true);
    try {
      if (isEmailInput) {
        const emailLower = rawIdentifier.toLowerCase();
        const cred = await signInWithEmailAndPassword(
          auth,
          emailLower,
          loginPassword
        );

        const isOwnerEmail = emailLower === AUTHORIZED_OWNER_EMAIL;
        const existingAdmin = isOwnerEmail
          ? null
          : await fetchAdminProfile(cred.user.uid).catch(() => null);

        if (!isOwnerEmail && (!existingAdmin || !existingAdmin.active)) {
          await signOut(auth);
          setErrorMsg('মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়।');
          return;
        }

        if (!cred.user.emailVerified) {
          await sendEmailVerification(cred.user).catch(() => undefined);
          showToast(
            'ইমেইল ভেরিফিকেশন পাঠানো হয়েছে',
            `আপনার জিমেইল (${emailLower}) ইনবক্সে পাঠানো লিংকে ক্লিক করে "ভেরিফাই সম্পন্ন" বাটনে চাপ দিন।`
          );
          return;
        }

        const deviceInfo = await collectClientDeviceInfoAsync();
        const activeAdmin = isOwnerEmail
          ? await upsertOwnerAdminOnLogin({
              uid: cred.user.uid,
              email: emailLower,
              deviceInfo,
            })
          : existingAdmin!;

        if (!isOwnerEmail) {
          await recordAdminDeviceLogin(cred.user.uid, deviceInfo);
        }

        setAdminUser(activeAdmin);
        await writeAdminLog({
          adminId: activeAdmin.uid,
          adminDisplayName: activeAdmin.displayName,
          action: 'ADMIN_LOGIN',
          targetId: activeAdmin.uid,
          details: 'ইমেইল ও পাসওয়ার্ড দিয়ে নিরাপদ লগইন',
          deviceInfo: deviceInfo.approximateSummary,
        }).catch(() => undefined);

        showToast('স্বাগতম!', 'সফলভাবে লগইন সম্পন্ন হয়েছে।');
        setAdminMode(true);
        return;
      }

      const normalized = normalizeBdMobile(rawIdentifier);
      const authEmail = mobileToAuthEmail(normalized);
      await signInWithEmailAndPassword(auth, authEmail, loginPassword);
      await refreshDonorProfile();
      showToast('স্বাগতম!', 'সফলভাবে লগইন সম্পন্ন হয়েছে।');
      setActiveSection('home');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.includes('auth/invalid-credential') ||
        msg.includes('auth/wrong-password') ||
        msg.includes('auth/user-not-found')
      ) {
        setErrorMsg('মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়।');
      } else {
        setErrorMsg(`লগইন ব্যর্থ হয়েছে: ${msg}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendResetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    const rawTarget = forgotMobile.trim();

    if (!isValidBdMobile(rawTarget)) {
      setErrorMsg('সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন।');
      return;
    }
    setSubmitting(true);
    try {
      const normalized = normalizeBdMobile(rawTarget);
      const resp = await fetch('/api/auth/send-mobile-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: normalized }),
      });
      const data = (await resp.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok) {
        setErrorMsg(data.error || 'OTP পাঠানো সম্ভব হয়নি।');
        return;
      }
      setOtpSent(true);
      setSuccessMsg(data.message || 'মোবাইলে OTP পাঠানো হয়েছে।');
    } catch {
      setErrorMsg('সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি।');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyResetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const normalized = normalizeBdMobile(forgotMobile);
      const resp = await fetch('/api/auth/verify-mobile-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: normalized, otp: otpCode.trim() }),
      });
      const data = (await resp.json()) as {
        ok: boolean;
        resetToken?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok || !data.resetToken) {
        setErrorMsg(data.error || 'OTP যাচাই ব্যর্থ হয়েছে।');
        return;
      }
      setOtpVerifiedToken(data.resetToken);
      setSuccessMsg('আপনার মোবাইল নম্বর যাচাই হয়েছে। এখন নতুন পাসওয়ার্ড সেট করুন।');
    } catch {
      setErrorMsg('OTP যাচাই করতে সমস্যা হয়েছে।');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompletePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!otpVerifiedToken) return;
    if (newPassword.length < 6) {
      setErrorMsg('নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMsg('দুটি পাসওয়ার্ড মেলেনি।');
      return;
    }
    setSubmitting(true);
    try {
      const resp = await fetch('/api/auth/complete-password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resetToken: otpVerifiedToken,
          newPassword,
        }),
      });
      const data = (await resp.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok) {
        setErrorMsg(data.error || 'পাসওয়ার্ড পরিবর্তন করা যায়নি।');
        return;
      }
      setSuccessMsg(data.message || 'পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে।');
      setLoginMobile(normalizeBdMobile(forgotMobile));
      setOtpSent(false);
      setOtpVerifiedToken(null);
      setOtpCode('');
      setNewPassword('');
      setConfirmNewPassword('');
      setMode('login');
    } catch {
      setErrorMsg('পাসওয়ার্ড রিসেট সার্ভারে সংযোগ করা যায়নি।');
    } finally {
      setSubmitting(false);
    }
  };

  if (user && donorProfile) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center max-w-xl mx-auto">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-3 text-xl font-bold text-slate-900">
          আপনি ইতোমধ্যে রক্তদাতা হিসেবে লগইন আছেন
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          নাম: {donorProfile.fullName} · রক্তের গ্রুপ: {donorProfile.bloodGroup} · স্ট্যাটাস:{' '}
          {donorProfile.status}
        </p>
        <button
          type="button"
          onClick={() => setActiveSection('profile')}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-red-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer"
        >
          আমার প্রোফাইল ও ডিজিটাল আইডি কার্ড দেখুন
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <img
          src={NBDC_LOGO_PATH}
          alt="NBDC Logo"
          className="mx-auto h-16 w-16 rounded-full border border-slate-200 object-cover"
        />
        <h1 className="mt-3 text-xl sm:text-2xl font-bold text-slate-900">
          নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)
        </h1>
        <p className="mt-1 text-sm font-semibold text-slate-700">
          স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং · “স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান”
        </p>
        <p className="mt-2 text-base font-bold text-red-700">
          {mode === 'login'
            ? 'অ্যাপে প্রবেশ করতে আপনার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।'
            : mode === 'signup'
              ? 'নতুন রক্তদাতা হিসেবে নিবন্ধন (Sign Up) করুন।'
              : 'মোবাইল OTP-এর মাধ্যমে পাসওয়ার্ড পুনরুদ্ধার করুন।'}
        </p>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-800 cursor-pointer"
          >
            <LogIn className="h-4 w-4" />
            <span>লগইন (Login)</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Sign Up Form */}
      {mode === 'signup' && (
        <form
          onSubmit={handleSignUp}
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                পূর্ণ নাম (Full Name) *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="আপনার পূর্ণ নাম লিখুন"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                মোবাইল নম্বর (Mobile Number) *
              </label>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                রক্তের গ্রুপ (Blood Group) *
              </label>
              <select
                required
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
              >
                <option value="">রক্তের গ্রুপ নির্বাচন করুন</option>
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                পূর্বে কতবার রক্তদান করেছেন *
              </label>
              <input
                type="number"
                min={0}
                max={200}
                required
                value={donationCount}
                onChange={(e) => setDonationCount(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Conditional Last Blood Donation Date Logic: appears automatically for 1 or more donations */}
          {showLastDonationField && (
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                সর্বশেষ রক্তদানের তারিখ (Last Blood Donation Date) *
              </label>
              <input
                type="date"
                required
                max={getLocalTodayDateKey()}
                value={lastDonationDate}
                onChange={(e) => setLastDonationDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              বর্তমান ঠিকানা (Current Address) *
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="গ্রাম / ইউনিয়ন / নেছারাবাদ (স্বরূপকাঠি), পিরোজপুর"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              পাসওয়ার্ড তৈরি করুন (Create Password — ন্যূনতম ৬ অক্ষর) *
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-red-700 shrink-0"
              />
              <span className="text-sm text-slate-800 leading-relaxed">
                {MANDATORY_CONSENT_TEXT}
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={!isSignUpValid || submitting}
            className="w-full min-h-[48px] rounded-xl bg-red-700 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
          >
            {submitting ? 'নিবন্ধন সম্পন্ন হচ্ছে...' : 'সাইন আপ সম্পন্ন করুন'}
          </button>
        </form>
      )}

      {/* Login Form */}
      {mode === 'login' && (
        <form
          onSubmit={handleLogin}
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
        >
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              মোবাইল নম্বর (Mobile Number)
            </label>
            <input
              type="text"
              autoComplete="username"
              required
              value={loginMobile}
              onChange={(e) => setLoginMobile(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              পাসওয়ার্ড (Password)
            </label>
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="আপনার পাসওয়ার্ড লিখুন"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] rounded-xl bg-red-700 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'লগইন হচ্ছে...' : 'লগইন করুন'}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-sm">
            <button
              type="button"
              onClick={() => {
                setMode('forgot');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-red-700 hover:underline cursor-pointer"
            >
              <KeyRound className="h-4 w-4" />
              <span>পাসওয়ার্ড ভুলে গেছেন? (Forgot Password)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
              }}
              className="font-semibold text-emerald-700 hover:underline cursor-pointer"
            >
              নতুন অ্যাকাউন্ট তৈরি করুন (Sign Up)
            </button>
          </div>
        </form>
      )}

      {/* Forgot Password via Verified Mobile OTP */}
      {mode === 'forgot' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 text-red-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                মোবাইল OTP-এর মাধ্যমে পাসওয়ার্ড পুনরুদ্ধার
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                নিরাপত্তার স্বার্থে আপনার নিবন্ধিত মোবাইল নম্বরে রিয়েল SMS গেটওয়ে থেকে যাচাইকরণ কোড পাঠানো হবে।
              </p>
            </div>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendResetOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  নিবন্ধিত মোবাইল নম্বর
                </label>
                <input
                  type="tel"
                  required
                  value={forgotMobile}
                  onChange={(e) => setForgotMobile(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[44px] rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
              >
                {submitting ? 'কোড পাঠানো হচ্ছে...' : 'OTP পাঠান'}
              </button>
            </form>
          ) : !otpVerifiedToken ? (
            <form onSubmit={handleVerifyResetOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  ৬ ডিজিটের OTP কোড
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tracking-widest tabular-nums focus:border-red-600 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[44px] rounded-xl bg-emerald-700 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
              >
                {submitting ? 'যাচাই হচ্ছে...' : 'OTP যাচাই করুন'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleCompletePasswordReset} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="নতুন পাসওয়ার্ড লিখুন"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                  পাসওয়ার্ড নিশ্চিত করুন
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="পুনরায় নতুন পাসওয়ার্ড লিখুন"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[44px] rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
              >
                {submitting ? 'আপডেট হচ্ছে...' : 'নতুন পাসওয়ার্ড সেট করুন'}
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={() => {
              setMode('login');
              setOtpSent(false);
              setOtpVerifiedToken(null);
            }}
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            ← লগইন পাতায় ফিরে যান
          </button>
        </div>
      )}
    </div>
  );
};
