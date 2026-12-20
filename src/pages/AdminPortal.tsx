import React, { useEffect, useRef, useState } from 'react';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  sendSignInLinkToEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updatePassword,
} from 'firebase/auth';
import {
  Activity,
  ArrowUpCircle,
  BarChart3,
  BellRing,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Edit3,
  ExternalLink,
  History,
  KeyRound,
  LogOut,
  Phone,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { auth } from '../firebase/config';
import { useNBDC } from '../context/NBDCContext';
import {
  adminCreateDonor,
  adminModerateDonationUpdate,
  adminUpdateBloodRequest,
  adminUpdateDonorDetails,
  adminUpdateDonorStatus,
  bootstrapOfficialNbdcContent,
  checkAndNotifyThreeMonthEligibleDonors,
  fetchAdminLogs,
  fetchAdminNotifications,
  fetchAdminProfile,
  fetchAllBloodRequestsAdmin,
  fetchAllDonorsAdmin,
  fetchPendingDonationUpdates,
  fetchVisitorStats,
  markAdminNotificationRead,
  notifyBloodRequestApproved,
  recordAdminDeviceLogin,
  removeAdminDevice,
  renameAdminDevice,
  saveAppUpdateConfig,
  updateAdminDisplayName,
  upsertOwnerAdminOnLogin,
  writeAdminLog,
} from '../services/firebaseService';
import {
  BLOOD_GROUPS,
  type AdminLog,
  type AdminNotification,
  type AdminPermission,
  type BloodGroup,
  type BloodRequest,
  type BloodRequestStatus,
  type DeviceInfo,
  type DonationUpdateRequest,
  type Donor,
  type VisitorStat,
} from '../types/nbdc';
import {
  ADMIN_APPROVAL_CALLBACK_URL,
  APP_VERSION_CODE,
  APP_VERSION_NAME,
  AUTHORIZED_OWNER_EMAIL,
  collectClientDeviceInfoAsync,
  DEFAULT_APK_DOWNLOAD_URL,
  FB_GROUP_URL,
  FB_PAGE_URL,
  formatBloodRequestShareText,
  formatTelHref,
  getLocalTodayDateKey,
  getOrCreateAdminDeviceId,
  getThreeMonthEligibility,
  isValidBdMobile,
  NBDC_LOGO_PATH,
} from '../utils/nbdcHelpers';
import { AdminContentManagers } from '../components/admin/AdminContentManagers';

type AdminTab =
  | 'overview'
  | 'donors'
  | 'requests'
  | 'sliders'
  | 'committee'
  | 'activities'
  | 'emergency'
  | 'faqs'
  | 'notifications'
  | 'logs'
  | 'devices'
  | 'app-update';

export const AdminPortal: React.FC<{ onExitAdmin: () => void }> = ({
  onExitAdmin,
}) => {
  const {
    user,
    adminUser,
    setAdminUser,
    adminOtpToken,
    setAdminOtpToken,
    isAuthorizedAdmin,
    appUpdateConfig,
    logout,
    showToast,
  } = useNBDC();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [loginEmail, setLoginEmail] = useState(AUTHORIZED_OWNER_EMAIL);
  const [loginPass, setLoginPass] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Email OTP state
  const [smtpConfigured, setSmtpConfigured] = useState<boolean | null>(null);
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [gmailApprovalSending, setGmailApprovalSending] = useState(false);
  const [gmailApprovalSent, setGmailApprovalSent] = useState(false);
  const [gmailApprovalError, setGmailApprovalError] = useState('');
  const [gmailCooldown, setGmailCooldown] = useState(0);

  // Admin data states
  const [donors, setDonors] = useState<Donor[]>([]);
  const [donationUpdates, setDonationUpdates] = useState<DonationUpdateRequest[]>([]);
  const [bloodRequests, setBloodRequests] = useState<BloodRequest[]>([]);
  const [requestStatusFilter, setRequestStatusFilter] = useState<'PENDING' | 'APPROVED' | 'FULFILLED' | 'REJECTED' | 'ALL'>('PENDING');
  const [logs, setLogs] = useState<AdminLog[]>([]);
  const [visitorStats, setVisitorStats] = useState<VisitorStat[]>([]);
  const [adminAlerts, setAdminAlerts] = useState<AdminNotification[]>([]);
  const [devicesList, setDevicesList] = useState<DeviceInfo[]>([]);
  const [editingDeviceId, setEditingDeviceId] = useState<string | null>(null);
  const [deviceNameDraft, setDeviceNameDraft] = useState('');
  const [savingDeviceId, setSavingDeviceId] = useState<string | null>(null);
  const [dataLoading, setDataLoading] = useState(false);

  // App Force Update form state
  const [updVersionCode, setUpdVersionCode] = useState(String(APP_VERSION_CODE + 1));
  const [updVersionName, setUpdVersionName] = useState('1.2');
  const [updApkUrl, setUpdApkUrl] = useState(DEFAULT_APK_DOWNLOAD_URL);
  const [updForce, setUpdForce] = useState(true);
  const [updTitle, setUpdTitle] = useState('অ্যাপ আপডেট করুন');
  const [updMessage, setUpdMessage] = useState(
    'নতুন ফিচার ও উন্নয়ন পেতে এখনই NBDC অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপ ব্যবহার করা যাবে না।'
  );
  const [updSaving, setUpdSaving] = useState(false);

  // Donor Search & Filters
  const [searchText, setSearchText] = useState('');
  const [filterGroup, setFilterGroup] = useState<'ALL' | BloodGroup>('ALL');
  const [filterStatus, setFilterStatus] = useState<'ALL' | Donor['status']>('ALL');
  const [filterEligibility, setFilterEligibility] = useState<'ALL' | 'ELIGIBLE' | 'WAIT'>('ALL');
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [editFullName, setEditFullName] = useState('');
  const [editBloodGroup, setEditBloodGroup] = useState<BloodGroup>('O+');
  const [editAddress, setEditAddress] = useState('');
  const [editDob, setEditDob] = useState('');
  const [editLastDate, setEditLastDate] = useState('');
  const [editCount, setEditCount] = useState('');
  const [savingDonor, setSavingDonor] = useState(false);

  // Manual donor registration state
  const [showManualDonorForm, setShowManualDonorForm] = useState(false);
  const [mName, setMName] = useState('');
  const [mGroup, setMGroup] = useState<BloodGroup>('O+');
  const [mMobile, setMMobile] = useState('');
  const [mAddress, setMAddress] = useState('');
  const [mLastDate, setMLastDate] = useState('');
  const [mCount, setMCount] = useState('0');

  // Admin display name
  const [displayNameDraft, setDisplayNameDraft] = useState('');

  // Admin Password & Gmail Forgot modal state
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentAdminPass, setCurrentAdminPass] = useState('');
  const [newAdminPass, setNewAdminPass] = useState('');
  const [confirmAdminPass, setConfirmAdminPass] = useState('');
  const [passBusy, setPassBusy] = useState(false);
  const [passMessage, setPassMessage] = useState('');
  const [passError, setPassError] = useState('');

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d: { integrations?: { smtpConfigured?: boolean } }) => {
        setSmtpConfigured(Boolean(d.integrations?.smtpConfigured));
      })
      .catch(() => setSmtpConfigured(false));
  }, []);

  useEffect(() => {
    if (adminUser?.displayName) {
      setDisplayNameDraft(adminUser.displayName);
    }
  }, [adminUser?.displayName]);

  useEffect(() => {
    if (adminUser?.devices) {
      setDevicesList(adminUser.devices);
    } else if (adminUser?.lastDeviceInfo) {
      setDevicesList([adminUser.lastDeviceInfo]);
    }
  }, [adminUser?.devices, adminUser?.lastDeviceInfo]);

  useEffect(() => {
    if (gmailCooldown <= 0) return;
    const timer = window.setTimeout(() => {
      setGmailCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [gmailCooldown]);

  const hasHydratedUpdateConfigRef = useRef(false);

  useEffect(() => {
    if (appUpdateConfig && !hasHydratedUpdateConfigRef.current) {
      hasHydratedUpdateConfigRef.current = true;
      setUpdVersionCode(String(appUpdateConfig.latestVersionCode));
      setUpdVersionName(appUpdateConfig.latestVersionName);
      setUpdApkUrl(appUpdateConfig.apkUrl);
      setUpdForce(appUpdateConfig.forceUpdate);
      setUpdTitle(appUpdateConfig.title || 'অ্যাপ আপডেট করুন');
      setUpdMessage(appUpdateConfig.message || '');
    }
  }, [appUpdateConfig]);

  const loadAllAdminData = async () => {
    setDataLoading(true);
    try {
      const [dList, uList, rList, vList, lList, alertsList, freshAdmin] = await Promise.all([
        fetchAllDonorsAdmin().catch(() => []),
        fetchPendingDonationUpdates().catch(() => []),
        fetchAllBloodRequestsAdmin().catch(() => []),
        fetchVisitorStats().catch(() => []),
        fetchAdminLogs().catch(() => []),
        fetchAdminNotifications().catch(() => []),
        adminUser ? fetchAdminProfile(adminUser.uid).catch(() => null) : Promise.resolve(null),
      ]);
      setDonors(dList);
      setDonationUpdates(uList);
      setBloodRequests(rList);
      setVisitorStats(vList);
      setLogs(lList);
      setAdminAlerts(alertsList);

      if (freshAdmin) {
        setAdminUser(freshAdmin);
        setDevicesList(
          freshAdmin.devices?.length
            ? freshAdmin.devices
            : freshAdmin.lastDeviceInfo
              ? [freshAdmin.lastDeviceInfo]
              : []
        );
      }

      if (adminUser) {
        bootstrapOfficialNbdcContent({
          adminUid: adminUser.uid,
          adminName: adminUser.displayName,
        }).catch(() => undefined);

        checkAndNotifyThreeMonthEligibleDonors({
          donors: dList,
          adminUid: adminUser.uid,
          adminName: adminUser.displayName,
        })
          .then(async (newlyEligible) => {
            if (newlyEligible.length > 0) {
              const latestAlerts = await fetchAdminNotifications().catch(() => alertsList);
              setAdminAlerts(latestAlerts);
              showToast(
                '৩ মাস পূর্ণ: রক্তদাতা প্রস্তুত!',
                `${newlyEligible.length} জন রক্তদাতার রক্তদানের ৩ মাস পূর্ণ হয়েছে। ডোনার ডিরেক্টরিতে সবার আগে দেখানো হচ্ছে।`
              );
            }
          })
          .catch(() => undefined);
      }
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorizedAdmin && (smtpConfigured === false || adminOtpToken)) {
      loadAllAdminData();
    }
  }, [isAuthorizedAdmin, smtpConfigured, adminOtpToken]);

  const handleGoogleAdminLogin = async () => {
    setAuthError('');
    setAuthLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await signInWithPopup(auth, provider);
      const deviceInfo = await collectClientDeviceInfoAsync();

      if (res.user.email?.toLowerCase() === AUTHORIZED_OWNER_EMAIL) {
        const admin = await upsertOwnerAdminOnLogin({
          uid: res.user.uid,
          email: res.user.email,
          deviceInfo,
        });
        setAdminUser(admin);
        setDevicesList(admin.devices || [deviceInfo]);
        await writeAdminLog({
          adminId: admin.uid,
          adminDisplayName: admin.displayName,
          action: 'ADMIN_LOGIN',
          targetId: admin.uid,
          details: 'Google ভেরিফাইড সেশন লগইন',
          deviceInfo: deviceInfo.approximateSummary,
        }).catch(() => undefined);
      } else {
        await recordAdminDeviceLogin(res.user.uid, deviceInfo);
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google লগইন সম্পন্ন হয়নি।'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailPassAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPass);
      if (!res.user.emailVerified) {
        await sendEmailVerification(res.user).catch(() => undefined);
        setAuthError(
          'নিরাপত্তার স্বার্থে আপনার ইমেইল একবার ভেরিফাই করা প্রয়োজন। আপনার Gmail ইনবক্সে ভেরিফিকেশন লিংক পাঠানো হয়েছে—লিংকে ক্লিক করে তারপর আবার লগইন করুন।'
        );
        setAuthLoading(false);
        return;
      }
      const deviceInfo = await collectClientDeviceInfoAsync();
      if (res.user.email?.toLowerCase() === AUTHORIZED_OWNER_EMAIL) {
        const admin = await upsertOwnerAdminOnLogin({
          uid: res.user.uid,
          email: res.user.email,
          deviceInfo,
        });
        setAdminUser(admin);
        setDevicesList(admin.devices || [deviceInfo]);
        await writeAdminLog({
          adminId: admin.uid,
          adminDisplayName: admin.displayName,
          action: 'ADMIN_LOGIN',
          targetId: admin.uid,
          details: 'Email/Password ভেরিফাইড লগইন',
          deviceInfo: deviceInfo.approximateSummary,
        }).catch(() => undefined);
      } else {
        await recordAdminDeviceLogin(res.user.uid, deviceInfo);
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRequestEmailOtp = async () => {
    if (!user) return;
    setOtpError('');
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/admin/send-email-otp', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });
      const data = (await resp.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok) {
        setOtpError(data.error || 'OTP পাঠানো সম্ভব হয়নি।');
        return;
      }
      setOtpRequested(true);
      showToast('OTP পাঠানো হয়েছে', data.message || 'আপনার ইমেইল ইনবক্স দেখুন।');
    } catch {
      setOtpError('OTP সার্ভারে সংযোগ করা যায়নি।');
    }
  };

  const handleVerifyEmailOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setOtpError('');
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/admin/verify-email-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ otp: otpInput.trim() }),
      });
      const data = (await resp.json()) as {
        ok: boolean;
        otpSessionToken?: string;
        error?: string;
      };
      if (!resp.ok || !data.ok || !data.otpSessionToken) {
        setOtpError(data.error || 'OTP যাচাই ব্যর্থ।');
        return;
      }
      setAdminOtpToken(data.otpSessionToken);
      showToast('যাচাই সম্পন্ন', 'অ্যাডমিন ড্যাশবোর্ড আনলক হয়েছে।');
    } catch {
      setOtpError('OTP যাচাই করা যায়নি।');
    }
  };

  // Gate 1: Not signed in as verified admin
  if (!isAuthorizedAdmin || !adminUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 pt-safe pb-safe">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 space-y-6">
          <div className="text-center">
            <img
              src={NBDC_LOGO_PATH}
              alt="NBDC"
              className="mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
            />
            <h1 className="mt-3 text-xl font-bold text-slate-900">
              NBDC সুরক্ষিত অ্যাডমিন প্যানেল
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              শুধুমাত্র অনুমোদিত ও ভেরিফাইড অ্যাডমিনিস্ট্রেটরদের জন্য সংরক্ষিত।
            </p>
          </div>

          {user && !isAuthorizedAdmin && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
              বর্তমান অ্যাকাউন্ট ({user.email || user.uid}) অ্যাডমিন হিসেবে অনুমোদিত নয়। অনুগ্রহ করে অনুমোদিত অ্যাডমিন ইমেইল ({AUTHORIZED_OWNER_EMAIL}) দিয়ে লগইন করুন।
            </div>
          )}

          {authError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
              {authError}
            </div>
          )}

          <button
            type="button"
            disabled={authLoading}
            onClick={handleGoogleAdminLogin}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Google দিয়ে অ্যাডমিন লগইন করুন</span>
          </button>

          <form onSubmit={handleEmailPassAdminLogin} className="space-y-3 pt-3 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-600">
              অথবা ভেরিফাইড ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন:
            </p>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Admin Email"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="password"
              required
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={authLoading}
              className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              ইমেইল দিয়ে লগইন
            </button>
            <button
              type="button"
              disabled={authLoading}
              onClick={async () => {
                setAuthError('');
                const target = loginEmail.trim().toLowerCase();
                if (!target) {
                  setAuthError('প্রথমে উপরের ঘরে আপনার অ্যাডমিন ইমেইল লিখুন।');
                  return;
                }
                setAuthLoading(true);
                try {
                  await sendPasswordResetEmail(auth, target);
                  showToast(
                    'রিসেট লিংক পাঠানো হয়েছে',
                    `${target} জিমেইলে পাসওয়ার্ড রিসেট লিংক/নির্দেশনা পাঠানো হয়েছে।`
                  );
                } catch (err) {
                  setAuthError(
                    err instanceof Error ? err.message : 'রিসেট ইমেইল পাঠানো যায়নি।'
                  );
                } finally {
                  setAuthLoading(false);
                }
              }}
              className="w-full text-center text-xs font-semibold text-red-700 hover:underline pt-1 cursor-pointer"
            >
              পাসওয়ার্ড ভুলে গেছেন? জিমেইলে রিসেট লিংক পাঠান
            </button>
          </form>

          <div className="flex items-center justify-between pt-2 text-xs">
            <button
              type="button"
              onClick={onExitAdmin}
              className="font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              ← পাবলিক অ্যাপে ফিরুন
            </button>
            {user && (
              <button
                type="button"
                onClick={logout}
                className="font-semibold text-red-700 hover:underline cursor-pointer"
              >
                লগআউট
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Gate 2: Email OTP Verification when SMTP is configured
  if (smtpConfigured && !adminOtpToken) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 pt-safe pb-safe">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700">
              <KeyRound className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                অ্যাডমিন ইমেইল OTP যাচাইকরণ
              </h2>
              <p className="text-xs text-slate-600">{adminUser.email}</p>
            </div>
          </div>

          {otpError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {otpError}
            </div>
          )}

          {!otpRequested ? (
            <button
              type="button"
              onClick={handleRequestEmailOtp}
              className="w-full min-h-[44px] rounded-xl bg-red-700 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
            >
              ইমেইলে ৬ ডিজিটের OTP পাঠান
            </button>
          ) : (
            <form onSubmit={handleVerifyEmailOtp} className="space-y-3">
              <input
                type="text"
                required
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="৬ ডিজিটের কোড লিখুন"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tracking-widest tabular-nums"
              />
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-emerald-700 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
              >
                কোড যাচাই করে প্রবেশ করুন
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Computed Analytics
  const approvedDonors = donors.filter((d) => d.status === 'APPROVED');
  const pendingDonors = donors.filter((d) => d.status === 'PENDING');
  const rejectedDonors = donors.filter((d) => d.status === 'REJECTED');
  const pendingRequestsCount = bloodRequests.filter((r) => r.status === 'PENDING').length;
  const approvedRequestsCount = bloodRequests.filter((r) => r.status === 'APPROVED').length;
  const fulfilledRequestsCount = bloodRequests.filter((r) => r.status === 'FULFILLED').length;
  const rejectedRequestsCount = bloodRequests.filter((r) => r.status === 'REJECTED').length;

  const todayKey = getLocalTodayDateKey();
  const monthPrefix = todayKey.slice(0, 7);
  const totalVisitors = visitorStats.reduce((s, v) => s + (v.count || 0), 0);
  const dailyVisitors =
    visitorStats.find((v) => v.date === todayKey)?.count || 0;
  const monthlyVisitors = visitorStats
    .filter((v) => v.date.startsWith(monthPrefix))
    .reduce((s, v) => s + (v.count || 0), 0);

  // 14-day Daily Visitor Trend
  const visitorMap = new Map(visitorStats.map((v) => [v.date, v.count || 0]));
  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    return {
      date: key,
      shortLabel: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
      count: visitorMap.get(key) ?? 0,
    };
  });
  const maxDailyVisitorCount = Math.max(1, ...last14Days.map((d) => d.count));

  const requestStatusBreakdown = [
    { label: 'অপেক্ষমাণ (Pending)', count: pendingRequestsCount, barClass: 'bg-amber-500' },
    { label: 'অনুমোদিত (Approved)', count: approvedRequestsCount, barClass: 'bg-emerald-600' },
    { label: 'সম্পন্ন (Fulfilled)', count: fulfilledRequestsCount, barClass: 'bg-slate-800' },
    { label: 'বাতিল (Rejected)', count: rejectedRequestsCount, barClass: 'bg-red-700' },
  ];
  const maxReqBreakdownCount = Math.max(1, ...requestStatusBreakdown.map((r) => r.count));

  const bloodGroupCounts = BLOOD_GROUPS.map((bg) => ({
    group: bg,
    count: approvedDonors.filter((d) => d.bloodGroup === bg).length,
  }));
  const maxBgCount = Math.max(1, ...bloodGroupCounts.map((b) => b.count));

  const unreadAlerts = adminAlerts.filter((a) => !a.read);

  const filteredDonors = donors
    .filter((d) => {
      if (filterStatus !== 'ALL' && d.status !== filterStatus) return false;
      if (filterGroup !== 'ALL' && d.bloodGroup !== filterGroup) return false;
      const elig = getThreeMonthEligibility(d.lastDonationDate);
      if (filterEligibility === 'ELIGIBLE' && !elig.threeMonthsPassed) return false;
      if (filterEligibility === 'WAIT' && elig.threeMonthsPassed) return false;

      if (searchText.trim()) {
        const q = searchText.trim().toLowerCase();
        return (
          d.fullName.toLowerCase().includes(q) ||
          d.address.toLowerCase().includes(q) ||
          d.mobile.includes(q) ||
          d.donorCode.toLowerCase().includes(q) ||
          d.bloodGroup.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      const eligA = getThreeMonthEligibility(a.lastDonationDate);
      const eligB = getThreeMonthEligibility(b.lastDonationDate);

      // Priority 1: Donors whose 3 months completed / ready always come FIRST
      if (eligA.threeMonthsPassed !== eligB.threeMonthsPassed) {
        return eligA.threeMonthsPassed ? -1 : 1;
      }

      // Priority 2: Approved donors before pending/suspended
      const aApproved = a.status === 'APPROVED' ? 1 : 0;
      const bApproved = b.status === 'APPROVED' ? 1 : 0;
      if (aApproved !== bApproved) return bApproved - aApproved;

      // Priority 3: Among ready donors, prioritize donors with 3+ months completed date (longest days first), then no-date first-timers
      if (eligA.threeMonthsPassed && eligB.threeMonthsPassed) {
        const aDays = eligA.daysSinceLast ?? 0;
        const bDays = eligB.daysSinceLast ?? 0;
        if (aDays !== bDays) return bDays - aDays;
      }

      // Priority 4: Among waiting donors, fewer remaining days comes sooner
      return eligA.remainingDays - eligB.remainingDays;
    });

  const eligibleResultCount = filteredDonors.filter(
    (d) => getThreeMonthEligibility(d.lastDonationDate).threeMonthsPassed
  ).length;

  const hasPerm = (perm: AdminPermission) =>
    adminUser.role === 'OWNER' ||
    adminUser.email.toLowerCase() === AUTHORIZED_OWNER_EMAIL ||
    adminUser.permissions.includes(perm);

  const handlePublishFacebook = async (reqItem: BloodRequest) => {
    if (!user) return;
    const shareText = formatBloodRequestShareText(reqItem);
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/facebook/publish-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
          ...(adminOtpToken ? { 'x-admin-otp-token': adminOtpToken } : {}),
        },
        body: JSON.stringify({ message: shareText }),
      });
      const data = (await resp.json()) as {
        ok: boolean;
        configured?: boolean;
        postId?: string;
        message?: string;
        error?: string;
      };
      if (data.ok && data.postId) {
        await adminUpdateBloodRequest({
          requestId: reqItem.id,
          requestCode: reqItem.requestCode,
          updates: { fbPublished: true, fbPostId: data.postId, status: 'APPROVED' },
          adminUid: adminUser.uid,
          adminName: adminUser.displayName,
          action: 'FACEBOOK_PUBLISH_SUCCESS',
        });
        await loadAllAdminData();
        showToast('ফেসবুকে প্রকাশিত', `পোস্ট আইডি: ${data.postId}`);
      } else {
        await navigator.clipboard?.writeText(shareText);
        showToast(
          'কপি করা হয়েছে',
          data.message ||
            data.error ||
            'পোস্ট টেক্সট কপি করা হয়েছে — এখন অফিশিয়াল গ্রুপ বা পেজে পেস্ট করুন।'
        );
      }
    } catch {
      await navigator.clipboard?.writeText(shareText);
      showToast('টেক্সট কপি হয়েছে', 'অফিশিয়াল ফেসবুক গ্রুপ বা পেজে শেয়ার করুন।');
    }
  };

  const handleManualCreateDonor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidBdMobile(mMobile)) {
      showToast('ত্রুটি', 'সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।');
      return;
    }
    try {
      await adminCreateDonor({
        fullName: mName,
        bloodGroup: mGroup,
        mobile: mMobile,
        address: mAddress,
        dateOfBirth: '',
        lastDonationDate: mLastDate,
        previousDonationsCount: Number(mCount) || 0,
        adminUid: adminUser.uid,
        adminName: adminUser.displayName,
      });
      setMName('');
      setMMobile('');
      setMAddress('');
      setMLastDate('');
      setMCount('0');
      setShowManualDonorForm(false);
      await loadAllAdminData();
      showToast('সফল', 'ম্যানুয়াল রক্তদাতা নিবন্ধিত ও অনুমোদিত হয়েছে।');
    } catch (err) {
      showToast('ত্রুটি', err instanceof Error ? err.message : 'নিবন্ধন ব্যর্থ');
    }
  };

  const handleRequestStatusUpdate = async (
    req: BloodRequest,
    newStatus: BloodRequestStatus
  ) => {
    try {
      await adminUpdateBloodRequest({
        requestId: req.id,
        requestCode: req.requestCode,
        updates: { status: newStatus },
        adminUid: adminUser.uid,
        adminName: adminUser.displayName,
        action: `BLOOD_REQUEST_${newStatus}`,
      });
      // Immediately update local state so approved/rejected/fulfilled leaves Pending right away
      setBloodRequests((prev) =>
        prev.map((item) =>
          item.id === req.id
            ? { ...item, status: newStatus, updatedAt: new Date().toISOString() }
            : item
        )
      );
      if (newStatus === 'APPROVED') {
        await notifyBloodRequestApproved({
          request: req,
          adminUid: adminUser.uid,
          adminName: adminUser.displayName,
        });
        showToast(
          'অনুমোদিত হয়েছে',
          `${req.requestCode} আবেদনটি এপ্রুভ হয়েছে এবং আবেদনকারীর কাছে নোটিফিকেশন পাঠানো হয়েছে।`
        );
      } else if (newStatus === 'FULFILLED') {
        showToast('সম্পন্ন', `${req.requestCode} আবেদনটি সম্পন্ন হিসেবে চিহ্নিত হয়েছে।`);
      } else if (newStatus === 'REJECTED') {
        showToast('বাতিল', `${req.requestCode} আবেদনটি বাতিল করা হয়েছে।`);
      }
      void loadAllAdminData();
    } catch (err) {
      showToast('ত্রুটি', err instanceof Error ? err.message : 'আপডেট করা যায়নি');
    }
  };

  const currentDeviceId = getOrCreateAdminDeviceId();

  const filteredBloodRequests =
    requestStatusFilter === 'ALL'
      ? bloodRequests
      : bloodRequests.filter((r) => r.status === requestStatusFilter);

  const pendingDevicesCount = devicesList.filter((d) => d.approved === false).length;
  const currentDeviceRecord = devicesList.find((d) => d.deviceId === currentDeviceId);
  const hasOtherApprovedDevice = devicesList.some(
    (d) => d.deviceId !== currentDeviceId && d.approved !== false
  );
  const isThisDevicePendingApproval = Boolean(
    currentDeviceRecord && currentDeviceRecord.approved === false && hasOtherApprovedDevice
  );

  // Gate 3: Gmail-only new-device approval (Email Link + unlimited zero-quota Google approval link)
  if (isThisDevicePendingApproval) {
    const unlimitedGoogleApprovalUrl = `${ADMIN_APPROVAL_CALLBACK_URL}?approveDevice=${encodeURIComponent(
      currentDeviceId
    )}&mode=google`;

    const handleSendGmailApprovalLink = async () => {
      if (gmailCooldown > 0) return;
      setGmailApprovalSending(true);
      setGmailApprovalError('');
      try {
        const continueUrl = `${ADMIN_APPROVAL_CALLBACK_URL}?approveDevice=${encodeURIComponent(
          currentDeviceId
        )}`;
        await sendSignInLinkToEmail(auth, AUTHORIZED_OWNER_EMAIL, {
          url: continueUrl,
          handleCodeInApp: true,
        });
        setGmailApprovalSent(true);
        setGmailCooldown(30);
        showToast(
          'অনুমোদন লিংক পাঠানো হয়েছে',
          `${AUTHORIZED_OWNER_EMAIL} ইনবক্সে গিয়ে লিংকে ক্লিক করুন।`
        );
      } catch (err) {
        const code = (err as { code?: string })?.code || '';
        if (code === 'auth/quota-exceeded') {
          setGmailApprovalError(
            'আজকের জন্য Firebase-এর ফ্রি ইমেইল লিংক লিমিট (দৈনিক সর্বোচ্চ ৫টি) শেষ হয়ে গেছে। এটি আমাদের অ্যাপের নয়, Google/Firebase-এর ফ্রি প্ল্যানের সীমা। এখন কোনো লিমিট ছাড়াই নিচের "Google অনুমোদন লিংক শেয়ার/কপি করুন" বাটন ব্যবহার করে সাথে সাথে অনুমোদন দিতে পারবেন।'
          );
        } else if (code === 'auth/too-many-requests') {
          setGmailApprovalError(
            'অল্প সময়ে অনেকবার ইমেইল পাঠানো হয়েছে। কয়েক মিনিট অপেক্ষা করুন অথবা নিচের লিমিট-মুক্ত Google অনুমোদন লিংক ব্যবহার করুন।'
          );
        } else if (code === 'auth/operation-not-allowed') {
          setGmailApprovalError(
            'Firebase Console → Authentication → Sign-in method → Email/Password → "Email link (passwordless sign-in)" অপশনটি চালু (Enable) করুন।'
          );
        } else if (code === 'auth/unauthorized-continue-uri') {
          setGmailApprovalError(
            'Firebase Console → Authentication → Settings → Authorized domains-এ "zihadbro33-maker.github.io" যুক্ত করুন।'
          );
        } else {
          setGmailApprovalError(
            err instanceof Error
              ? err.message
              : 'জিমেইলে অনুমোদন লিংক পাঠানো যায়নি।'
          );
        }
      } finally {
        setGmailApprovalSending(false);
      }
    };

    const handleShareGoogleApprovalLink = async () => {
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'NBDC ডিভাইস অনুমোদন',
            text: `${AUTHORIZED_OWNER_EMAIL} দিয়ে নতুন NBDC অ্যাডমিন ডিভাইসটি অনুমোদন করুন:`,
            url: unlimitedGoogleApprovalUrl,
          });
          return;
        }
      } catch {
        // Fallback to clipboard copy if share sheet dismissed/unsupported
      }
      try {
        await navigator.clipboard.writeText(unlimitedGoogleApprovalUrl);
        showToast(
          'লিংক কপি হয়েছে',
          `যে ফোনে ${AUTHORIZED_OWNER_EMAIL} লগইন আছে সেখানে এই লিংকটি খুলে Google দিয়ে অনুমোদন দিন।`
        );
      } catch {
        showToast('কপি করা যায়নি', 'অনুগ্রহ করে ব্রাউজারে আবার চেষ্টা করুন।');
      }
    };

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 pt-safe pb-safe">
        <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-7 space-y-5 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700 border border-red-200">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              জিমেইল অনুমোদন প্রয়োজন
            </h2>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900 break-all">
                {AUTHORIZED_OWNER_EMAIL}
              </strong>{' '}
              ইমেইলে একটি অনুমোদন লিংক পাঠানো হবে। যে ফোনেই এই জিমেইল থাকুক না কেন, সেখান থেকে অনুমোদন দিলেই এখানে অটোমেটিক লগইন হয়ে যাবে।
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left text-xs space-y-1">
            <p className="font-bold text-slate-900">
              {currentDeviceRecord?.model || 'নতুন ডিভাইস'}
            </p>
            <p className="text-slate-600">
              {currentDeviceRecord?.os} · {currentDeviceRecord?.browser}
            </p>
          </div>

          {gmailApprovalError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-left text-xs text-red-800 leading-relaxed">
              {gmailApprovalError}
            </div>
          )}

          {gmailApprovalSent && !gmailApprovalError && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900 leading-relaxed">
              অনুমোদন লিংক পাঠানো হয়েছে! জিমেইলের লিংকে ক্লিক করলেই অটোমেটিক লগইন হয়ে যাবে।
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              disabled={gmailApprovalSending || gmailCooldown > 0}
              onClick={handleSendGmailApprovalLink}
              className="w-full min-h-[46px] rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
            >
              {gmailApprovalSending
                ? 'জিমেইলে পাঠানো হচ্ছে...'
                : gmailCooldown > 0
                  ? `আবার পাঠাতে ${gmailCooldown} সেকেন্ড অপেক্ষা করুন`
                  : gmailApprovalSent
                    ? 'লিংক আবার পাঠান'
                    : 'জিমেইলে অনুমোদন লিংক পাঠান'}
            </button>

            <button
              type="button"
              onClick={handleShareGoogleApprovalLink}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <Share2 className="h-4 w-4 text-red-700 shrink-0" />
              <span>লিমিট ছাড়া Google অনুমোদন লিংক শেয়ার / কপি করুন</span>
            </button>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              ইমেইল লিমিট শেষ হলে এই লিংকটি যে ফোনে {AUTHORIZED_OWNER_EMAIL} লগইন আছে সেখানে খুলে যতবার খুশি অনুমোদন দিতে পারবেন।
            </p>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={onExitAdmin}
                className="font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                ← পাবলিক অ্যাপে ফিরুন
              </button>
              <button
                type="button"
                onClick={logout}
                className="font-semibold text-red-700 hover:underline cursor-pointer"
              >
                লগআউট করুন
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; visible: boolean }[] = [
    { id: 'overview', label: 'ওভারভিউ ও অ্যানালিটিক্স', visible: true },
    { id: 'donors', label: 'রক্তদাতা ডিরেক্টরি', visible: hasPerm('donors') },
    {
      id: 'requests',
      label:
        pendingRequestsCount > 0
          ? `রক্তের আবেদন (${pendingRequestsCount})`
          : 'রক্তের আবেদন',
      visible: hasPerm('requests'),
    },
    { id: 'sliders', label: 'হোম স্লাইডার', visible: hasPerm('gallery') },
    { id: 'committee', label: 'কমিটি', visible: hasPerm('committee') },
    { id: 'activities', label: 'কার্যক্রম ও গ্যালারি', visible: hasPerm('activities') },
    { id: 'emergency', label: 'জরুরি নম্বর', visible: hasPerm('emergency') },
    { id: 'faqs', label: 'প্রশ্নোত্তর ও ব্লগ', visible: hasPerm('activities') },
    { id: 'notifications', label: 'নোটিফিকেশন', visible: hasPerm('notifications') },
    { id: 'logs', label: 'অ্যাক্টিভিটি লগ', visible: hasPerm('logs') },
    {
      id: 'devices',
      label:
        pendingDevicesCount > 0
          ? `বর্তমান ডিভাইস (${pendingDevicesCount})`
          : 'বর্তমান ডিভাইস',
      visible: true,
    },
    { id: 'app-update', label: 'অ্যাপ আপডেট', visible: true },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 sm:px-6 header-safe pb-3.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={NBDC_LOGO_PATH}
              alt="NBDC"
              className="h-9 w-9 rounded-full border border-slate-200 object-cover"
            />
            <div>
              <h1 className="text-base font-bold text-slate-900">
                NBDC অ্যাডমিন ড্যাশবোর্ড
              </h1>
              <p className="text-xs text-slate-500">
                {adminUser.displayName} · {adminUser.role} · v{APP_VERSION_NAME}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPassError('');
                setPassMessage('');
                setPasswordModalOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5 text-red-700" />
              <span>পাসওয়ার্ড / ফরগেট</span>
            </button>
            <button
              type="button"
              onClick={loadAllAdminData}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {dataLoading ? 'রিফ্রেশ হচ্ছে...' : 'তথ্য রিফ্রেশ'}
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              পাবলিক অ্যাপ
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1 rounded-xl bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="mx-auto max-w-7xl mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {tabs
            .filter((t) => t.visible)
            .map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  tab === t.id
                    ? 'bg-red-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
        {/* Live 3-Month Donor Eligibility Admin Notifications Banner */}
        {unreadAlerts.length > 0 && (
          <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white shrink-0">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-emerald-950">
                    ৩ মাস পূর্ণ হওয়া রক্তদাতা নোটিফিকেশন ({unreadAlerts.length}টি নতুন)
                  </h2>
                  <p className="text-xs text-emerald-800">
                    নিচের রক্তদাতাদের সর্বশেষ রক্তদানের ৩ মাস পূর্ণ হয়েছে এবং ডোনার সার্চে তারা সবার উপরে অবস্থান করছেন।
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFilterEligibility('ELIGIBLE');
                  setTab('donors');
                }}
                className="rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
              >
                সকল প্রস্তুত রক্তদাতা দেখুন
              </button>
            </div>

            <div className="space-y-2">
              {unreadAlerts.slice(0, 5).map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-xl border border-emerald-200 bg-white p-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{alert.title}</p>
                    <p className="text-slate-600 mt-0.5">{alert.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {alert.mobile && (
                      <a
                        href={formatTelHref(alert.mobile)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 font-semibold text-white hover:bg-emerald-800"
                      >
                        <Phone className="h-3 w-3" />
                        <span>কল</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSearchText(alert.mobile || alert.donorName);
                        setFilterEligibility('ALL');
                        setTab('donors');
                      }}
                      className="rounded-lg border border-emerald-300 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
                    >
                      খুঁজুন
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await markAdminNotificationRead(alert.id);
                          setAdminAlerts((prev) =>
                            prev.map((a) =>
                              a.id === alert.id ? { ...a, read: true } : a
                            )
                          );
                        } catch (err) {
                          showToast('ত্রুটি', err instanceof Error ? err.message : 'আপডেট করা যায়নি');
                        }
                      }}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer"
                    >
                      পঠিত
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Overview Analytics */}
        {tab === 'overview' && (
          <div className="space-y-6">

            {/* Overview KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'মোট নিবন্ধিত রক্তদাতা', val: donors.length },
                { label: 'অনুমোদিত রক্তদাতা', val: approvedDonors.length },
                { label: 'অপেক্ষমাণ রক্তদাতা (Pending)', val: pendingDonors.length },
                { label: 'প্রত্যাখ্যাত রক্তদাতা', val: rejectedDonors.length },
                { label: 'মোট রক্তের আবেদন', val: bloodRequests.length },
                { label: 'অনুমোদিত রক্তের আবেদন', val: approvedRequestsCount },
                { label: 'অপেক্ষমাণ রক্তের আবেদন', val: pendingRequestsCount },
                { label: 'আজকের / মাসিক / মোট ভিজিটর', val: `${dailyVisitors} / ${monthlyVisitors} / ${totalVisitors}` },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-xs text-slate-500">{kpi.label}</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
                    {kpi.val}
                  </p>
                </div>
              ))}
            </div>

            {/* Visitor Trend (14 Days) & Blood Request Status Breakdown Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-emerald-700" />
                    <span>গত ১৪ দিনের ইউনিক ভিজিটর প্রবণতা</span>
                  </h2>
                  <span className="text-xs text-slate-500 tabular-nums">
                    আজ: {dailyVisitors}
                  </span>
                </div>
                <div className="mt-6 flex items-end justify-between gap-1.5 h-44 pt-4 border-b border-slate-200">
                  {last14Days.map((day) => {
                    const heightPct = Math.max(
                      day.count > 0 ? 10 : 3,
                      Math.round((day.count / maxDailyVisitorCount) * 100)
                    );
                    return (
                      <div
                        key={day.date}
                        className="flex-1 flex flex-col items-center justify-end h-full group"
                        title={`${day.date}: ${day.count} জন`}
                      >
                        <span className="text-[10px] font-semibold text-slate-600 tabular-nums mb-1">
                          {day.count > 0 ? day.count : ''}
                        </span>
                        <div
                          className="w-full max-w-[20px] rounded-t-md bg-emerald-700 transition-all group-hover:bg-emerald-800"
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center justify-between gap-1 text-[10px] text-slate-500 font-mono tabular-nums">
                  {last14Days.map((day, i) => (
                    <span key={day.date} className="flex-1 text-center truncate">
                      {i % 2 === 0 || i === 13 ? day.shortLabel : ''}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-red-700" />
                  <span>রক্তের আবেদনের অবস্থাভিত্তিক বিশ্লেষণ</span>
                </h2>
                <div className="mt-5 space-y-4">
                  {requestStatusBreakdown.map((item) => {
                    const pct =
                      bloodRequests.length > 0
                        ? Math.round((item.count / bloodRequests.length) * 100)
                        : 0;
                    return (
                      <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                          <span>{item.label}</span>
                          <span className="font-mono tabular-nums">
                            {item.count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.barClass}`}
                            style={{
                              width: `${(item.count / maxReqBreakdownCount) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Blood Group Distribution Chart + Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-red-700" />
                  <span>অনুমোদিত রক্তদাতা গ্রুপভিত্তিক পরিসংখ্যান</span>
                </h2>
                <div className="mt-5 space-y-3">
                  {bloodGroupCounts.map((b) => (
                    <div key={b.group} className="flex items-center gap-3 text-sm">
                      <span className="w-10 font-bold text-slate-800">{b.group}</span>
                      <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-red-700"
                          style={{ width: `${(b.count / maxBgCount) * 100}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono font-semibold text-slate-700 tabular-nums">
                        {b.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Activity className="h-5 w-5 text-emerald-700" />
                    <span>অ্যাডমিন পরিচিতি ও সাম্প্রতিক কার্যক্রম</span>
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={displayNameDraft}
                    onChange={(e) => setDisplayNameDraft(e.target.value)}
                    placeholder="অ্যাডমিনের প্রদর্শিত নাম"
                    className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (!displayNameDraft.trim()) return;
                      try {
                        await updateAdminDisplayName(adminUser.uid, displayNameDraft);
                        setAdminUser({
                          ...adminUser,
                          displayName: displayNameDraft.trim(),
                        });
                        showToast('আপডেট হয়েছে', 'অ্যাডমিন নাম সংরক্ষিত হয়েছে।');
                      } catch (err) {
                        showToast('ত্রুটি', err instanceof Error ? err.message : 'নাম সংরক্ষণ হয়নি');
                      }
                    }}
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    নাম সেভ করুন
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {logs.slice(0, 6).map((l) => (
                    <div key={l.id} className="py-2.5 text-xs">
                      <p className="font-bold text-slate-900">
                        {l.adminDisplayName} · {l.action}
                      </p>
                      <p className="text-slate-600">{l.details}</p>
                    </div>
                  ))}
                  {logs.length === 0 && (
                    <p className="py-4 text-xs text-slate-500">
                      এখনো কোনো কার্যক্রম লগ নেই।
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Donors Directory & Smart Search (Admin-Only) */}
        {tab === 'donors' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    রক্তদাতা ডিরেক্টরি ও স্মার্ট অনুসন্ধান (শুধুমাত্র অ্যাডমিন)
                  </h2>
                  <p className="text-xs text-slate-500">
                    ৩ মাসের বিরতি শুধুমাত্র প্রশাসনিক ট্র্যাকিং সূচক; চূড়ান্ত চিকিৎসাগত যোগ্যতা স্বাস্থ্যকর্মী দ্বারা যাচাইযোগ্য।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowManualDonorForm(!showManualDonorForm)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>ম্যানুয়াল রক্তদাতা যুক্ত করুন</span>
                </button>
              </div>

              {showManualDonorForm && (
                <form
                  onSubmit={handleManualCreateDonor}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      পূর্ণ নাম *
                    </label>
                    <input
                      type="text"
                      required
                      value={mName}
                      onChange={(e) => setMName(e.target.value)}
                      placeholder="পূর্ণ নাম লিখুন"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      রক্তের গ্রুপ *
                    </label>
                    <select
                      value={mGroup}
                      onChange={(e) => setMGroup(e.target.value as BloodGroup)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      মোবাইল নম্বর *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={mMobile}
                      onChange={(e) => setMMobile(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      ঠিকানা / ইউনিয়ন *
                    </label>
                    <input
                      type="text"
                      required
                      value={mAddress}
                      onChange={(e) => setMAddress(e.target.value)}
                      placeholder="গ্রাম / ইউনিয়ন / নেছারাবাদ"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      সর্বশেষ রক্তদানের তারিখ
                    </label>
                    <input
                      type="date"
                      value={mLastDate}
                      onChange={(e) => setMLastDate(e.target.value)}
                      placeholder="সর্বশেষ রক্তদানের তারিখ"
                      aria-label="সর্বশেষ রক্তদানের তারিখ"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <p className="mt-1 text-[11px] text-slate-500">
                      হিন্ট: সর্বশেষ রক্তদানের তারিখ (ঐচ্ছিক)
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      মোট রক্তদান সংখ্যা
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={mCount}
                      onChange={(e) => setMCount(e.target.value)}
                      placeholder="যেমন: 0 বা 3"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                  <button
                    type="submit"
                    className="sm:col-span-2 lg:col-span-3 rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
                  >
                    রক্তদাতা সংরক্ষণ ও অনুমোদন করুন
                  </button>
                </form>
              )}

              {/* Search & Filter Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="নাম, ঠিকানা বা মোবাইল খুঁজুন..."
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-sm"
                  />
                </div>
                <select
                  value={filterGroup}
                  onChange={(e) => setFilterGroup(e.target.value as 'ALL' | BloodGroup)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="ALL">সকল রক্তের গ্রুপ</option>
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(e.target.value as 'ALL' | Donor['status'])
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="ALL">সকল স্ট্যাটাস</option>
                  <option value="APPROVED">APPROVED</option>
                  <option value="PENDING">PENDING</option>
                  <option value="REJECTED">REJECTED</option>
                  <option value="SUSPENDED">SUSPENDED</option>
                </select>
                <select
                  value={filterEligibility}
                  onChange={(e) =>
                    setFilterEligibility(e.target.value as 'ALL' | 'ELIGIBLE' | 'WAIT')
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="ALL">সকল ট্র্যাকিং অবস্থা</option>
                  <option value="ELIGIBLE">৩+ মাস অতিক্রান্ত</option>
                  <option value="WAIT">৩ মাস পূর্ণ হয়নি</option>
                </select>
              </div>
            </div>

            {/* Donation Update Requests Moderation */}
            {donationUpdates.some((u) => u.status === 'PENDING') && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-3">
                <h3 className="text-sm font-bold text-amber-950">
                  অপেক্ষমাণ রক্তদানের ইতিহাস আপডেট অনুরোধসমূহ
                </h3>
                {donationUpdates
                  .filter((u) => u.status === 'PENDING')
                  .map((u) => (
                    <div
                      key={u.id}
                      className="rounded-xl bg-white border border-amber-200 p-3.5 flex flex-wrap items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-bold text-slate-900">
                          {u.donorName} ({u.bloodGroup}) — {u.donationDate}
                        </p>
                        <p className="text-xs text-slate-600">{u.location}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminModerateDonationUpdate({
                                request: u,
                                decision: 'APPROVED',
                                adminUid: adminUser.uid,
                                adminName: adminUser.displayName,
                              });
                              await loadAllAdminData();
                              showToast('অনুমোদিত', 'রক্তদানের ইতিহাস আপডেট করা হয়েছে।');
                            } catch (err) {
                              showToast('ত্রুটি', err instanceof Error ? err.message : 'অনুমোদন ব্যর্থ হয়েছে।');
                            }
                          }}
                          className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          অনুমোদন
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminModerateDonationUpdate({
                                request: u,
                                decision: 'REJECTED',
                                adminUid: adminUser.uid,
                                adminName: adminUser.displayName,
                              });
                              await loadAllAdminData();
                              showToast('বাতিল', 'রক্তদানের আপডেট অনুরোধ বাতিল করা হয়েছে।');
                            } catch (err) {
                              showToast('ত্রুটি', err instanceof Error ? err.message : 'বাতিল করা যায়নি।');
                            }
                          }}
                          className="rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          বাতিল
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* Search Priority Info Strip */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
              <span>
                মোট পাওয়া গেছে: <strong className="tabular-nums">{filteredDonors.length}</strong> জন · ৩+ মাস পূর্ণ / রক্তদানে প্রস্তুত:{' '}
                <strong className="tabular-nums text-emerald-700">{eligibleResultCount}</strong> জন
              </span>
              <span className="font-semibold">
                স্বয়ংক্রিয়ভাবে ৩+ মাস পূর্ণ হওয়া রক্তদাতারা তালিকার সবার উপরে প্রদর্শিত হচ্ছে
              </span>
            </div>

            {/* Donor Cards List */}
            <div className="space-y-3">
              {filteredDonors.map((d) => {
                const elig = getThreeMonthEligibility(d.lastDonationDate);
                return (
                  <div
                    key={d.id}
                    className={`rounded-2xl border bg-white p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ${
                      elig.threeMonthsPassed && d.status === 'APPROVED'
                        ? 'border-emerald-300'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-red-700 text-sm">
                          {d.bloodGroup}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{d.donorCode}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-700">{d.status}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            elig.threeMonthsPassed
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {elig.threeMonthsPassed
                            ? elig.daysSinceLast !== null
                              ? `৩ মাস পূর্ণ (${elig.daysSinceLast} দিন)`
                              : 'রক্তদানে প্রস্তুত'
                            : `${elig.remainingDays} দিন বাকি`}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{d.fullName}</h3>
                      <p className="text-sm text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>মোবাইল:</span>
                        <a
                          href={formatTelHref(d.mobile)}
                          className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline tabular-nums"
                          title="কল করতে ক্লিক করুন"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>{d.mobile}</span>
                        </a>
                        <span>· ঠিকানা: {d.address}</span>
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        মোট দান: {d.previousDonationsCount} · সর্বশেষ: {d.lastDonationDate || 'নেই'} · {elig.labelBn}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDonor(d);
                          setEditFullName(d.fullName);
                          setEditBloodGroup(d.bloodGroup);
                          setEditAddress(d.address);
                          setEditDob(d.dateOfBirth || '');
                          setEditLastDate(d.lastDonationDate || '');
                          setEditCount(String(d.previousDonationsCount));
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>সম্পূর্ণ তথ্য ও এডিট</span>
                      </button>

                      {d.status !== 'APPROVED' && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminUpdateDonorStatus({
                                donor: d,
                                status: 'APPROVED',
                                adminUid: adminUser.uid,
                                adminName: adminUser.displayName,
                              });
                              await loadAllAdminData();
                              showToast('অনুমোদিত', `${d.fullName}-এর অ্যাকাউন্ট অনুমোদিত হয়েছে।`);
                            } catch (err) {
                              showToast('ত্রুটি', err instanceof Error ? err.message : 'আপডেট ব্যর্থ হয়েছে।');
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>
                            {d.status === 'SUSPENDED' || d.status === 'REJECTED'
                              ? 'পুনরায় সক্রিয় করুন (Reactivate)'
                              : 'অনুমোদন (Approve)'}
                          </span>
                        </button>
                      )}

                      {d.status === 'PENDING' && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminUpdateDonorStatus({
                                donor: d,
                                status: 'REJECTED',
                                adminUid: adminUser.uid,
                                adminName: adminUser.displayName,
                              });
                              await loadAllAdminData();
                              showToast('প্রত্যাখ্যাত', `${d.fullName}-এর আবেদন প্রত্যাখ্যান করা হয়েছে।`);
                            } catch (err) {
                              showToast('ত্রুটি', err instanceof Error ? err.message : 'আপডেট ব্যর্থ হয়েছে।');
                            }
                          }}
                          className="rounded-xl bg-red-700 px-3 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                        >
                          প্রত্যাখ্যান
                        </button>
                      )}

                      {d.status === 'APPROVED' && (
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await adminUpdateDonorStatus({
                                donor: d,
                                status: 'SUSPENDED',
                                adminUid: adminUser.uid,
                                adminName: adminUser.displayName,
                              });
                              await loadAllAdminData();
                              showToast('স্থগিত', `${d.fullName}-এর অ্যাকাউন্ট স্থগিত করা হয়েছে।`);
                            } catch (err) {
                              showToast('ত্রুটি', err instanceof Error ? err.message : 'আপডেট ব্যর্থ হয়েছে।');
                            }
                          }}
                          className="rounded-xl border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          স্থগিত (Suspend)
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredDonors.length === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  কোনো রক্তদাতা পাওয়া যায়নি।
                </div>
              )}
            </div>
          </div>
        )}

        {/* Blood Requests Moderation & Facebook Integration */}
        {tab === 'requests' && (
          <div className="space-y-4">
            {/* Status Filter Sub-Tabs so approved requests immediately leave Pending */}
            <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3">
              {[
                { key: 'PENDING' as const, label: `পেন্ডিং (${pendingRequestsCount})` },
                { key: 'APPROVED' as const, label: `এপ্রুভড (${approvedRequestsCount})` },
                { key: 'FULFILLED' as const, label: `সম্পন্ন (${fulfilledRequestsCount})` },
                { key: 'REJECTED' as const, label: `বাতিল (${rejectedRequestsCount})` },
                { key: 'ALL' as const, label: `সকল (${bloodRequests.length})` },
              ].map((st) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setRequestStatusFilter(st.key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    requestStatusFilter === st.key
                      ? 'bg-red-700 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {filteredBloodRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
                      <span>{req.requestCode}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          req.status === 'APPROVED'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : req.status === 'PENDING'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : req.status === 'FULFILLED'
                                ? 'bg-slate-100 text-slate-800 border border-slate-300'
                                : 'bg-red-50 text-red-800 border border-red-200'
                        }`}
                      >
                        {req.status === 'PENDING'
                          ? 'পেন্ডিং'
                          : req.status === 'APPROVED'
                            ? 'এপ্রুভড'
                            : req.status === 'FULFILLED'
                              ? 'সম্পন্ন'
                              : 'বাতিল'}
                      </span>
                      <span>
                        তারিখ: {req.donationDate} ({req.donationTime})
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                      রক্তের গ্রুপ: <span className="text-red-700">{req.bloodGroup}</span> — {req.patientProblem}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      পরিমাণ: {req.bloodAmount} · হিমোগ্লোবিন: {req.hemoglobin || 'নেই'} · স্থান: {req.donationLocation}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums flex items-center gap-1.5">
                      <span>যোগাযোগ:</span>
                      <a
                        href={formatTelHref(req.contactNumber)}
                        className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{req.contactNumber}</span>
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {req.status !== 'APPROVED' && (
                      <button
                        type="button"
                        onClick={() => handleRequestStatusUpdate(req, 'APPROVED')}
                        className="rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                      >
                        অনুমোদন (Approve)
                      </button>
                    )}
                    {req.status !== 'FULFILLED' && (
                      <button
                        type="button"
                        onClick={() => handleRequestStatusUpdate(req, 'FULFILLED')}
                        className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                      >
                        সম্পন্ন
                      </button>
                    )}
                    {req.status !== 'REJECTED' && (
                      <button
                        type="button"
                        onClick={() => handleRequestStatusUpdate(req, 'REJECTED')}
                        className="rounded-xl border border-red-300 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        বাতিল
                      </button>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePublishFacebook(req)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>
                      {req.fbPublished
                        ? 'ফেসবুকে প্রকাশিত হয়েছে'
                        : 'Facebook পেজে প্রকাশ / শেয়ার'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(formatBloodRequestShareText(req));
                        showToast('কপি হয়েছে', 'ফেসবুকে শেয়ারের বার্তা কপি করা হয়েছে।');
                      } catch {
                        showToast('ত্রুটি', 'বার্তা কপি করা যায়নি, আবার চেষ্টা করুন।');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <ClipboardCopy className="h-3.5 w-3.5" />
                    <span>বার্তা কপি করুন</span>
                  </button>
                  <a
                    href={FB_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline ml-2"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>NBDC গ্রুপ</span>
                  </a>
                  <a
                    href={FB_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline ml-2"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>NBDC পেজ</span>
                  </a>
                </div>
              </div>
            ))}
            {filteredBloodRequests.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                {requestStatusFilter === 'PENDING'
                  ? 'এই মুহূর্তে কোনো অপেক্ষমাণ (পেন্ডিং) রক্তের আবেদন নেই।'
                  : 'এই তালিকায় কোনো রক্তের আবেদন নেই।'}
              </div>
            )}
          </div>
        )}

        {(tab === 'sliders' ||
          tab === 'committee' ||
          tab === 'activities' ||
          tab === 'emergency' ||
          tab === 'faqs' ||
          tab === 'notifications') && <AdminContentManagers tab={tab} />}

        {/* Immutable Audit Logs */}
        {tab === 'logs' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <History className="h-5 w-5 text-red-700" />
              <span>অ্যাডমিন অ্যাক্টিভিটি অডিট লগ (অপরিবর্তনীয়)</span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 pr-4">সময়</th>
                    <th className="py-2.5 pr-4">অ্যাডমিন নাম</th>
                    <th className="py-2.5 pr-4">কার্যক্রম</th>
                    <th className="py-2.5 pr-4">রেকর্ড আইডি</th>
                    <th className="py-2.5">বিস্তারিত</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {logs.map((l) => (
                    <tr key={l.id}>
                      <td className="py-2.5 pr-4 font-mono tabular-nums text-slate-600 whitespace-nowrap">
                        {new Date(l.timestamp).toLocaleString('bn-BD')}
                      </td>
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">
                        {l.adminDisplayName}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-red-700">{l.action}</td>
                      <td className="py-2.5 pr-4 font-mono text-slate-500">{l.targetId}</td>
                      <td className="py-2.5 text-slate-700">{l.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {/* Active Admin Devices Panel (with phone model & custom renaming) */}
        {tab === 'devices' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-red-700" />
                    <span>বর্তমান ডিভাইসসমূহ (Admin Devices)</span>
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    <strong>{adminUser.email}</strong> জিমেইল দিয়ে লগইন করা সকল ডিভাইস ও ফোনের মডেল এখানে দেখাবে। যেকোনো ডিভাইসের নাম আপনি কাস্টমাইজ করে সেভ করতে পারবেন।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadAllAdminData}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  রিফ্রেশ করুন
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {devicesList.map((dev, idx) => {
                const devKey = dev.deviceId || `dev_${idx}`;
                const isCurrent = dev.deviceId === currentDeviceId;
                const isEditing = editingDeviceId === devKey;
                const displayLabel = dev.customName?.trim() || dev.model || dev.deviceType || 'Unknown Device';
                const isPending = dev.approved === false;
                return (
                  <div
                    key={devKey}
                    className={`rounded-2xl border bg-white p-5 space-y-3 ${
                      isPending
                        ? 'border-amber-400 bg-amber-50/40'
                        : isCurrent
                          ? 'border-emerald-400'
                          : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                            isPending
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          <Smartphone className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-slate-900">
                              {displayLabel}
                            </h3>
                            {isPending ? (
                              <span className="rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                                জিমেইল অনুমোদন বাকি
                              </span>
                            ) : (
                              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                                {isCurrent ? 'এই ডিভাইস · অনুমোদিত' : 'অনুমোদিত'}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600">
                            ফোনের মডেল: <strong>{dev.model || 'অজানা মডেল'}</strong> · {dev.os} · {dev.browser}
                            {dev.screenSize ? ` · ${dev.screenSize}` : ''}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            লগইন সময়:{' '}
                            {new Date(dev.lastSeenTime || dev.loginTime).toLocaleString('bn-BD')}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {!isEditing && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingDeviceId(devKey);
                              setDeviceNameDraft(dev.customName || dev.model || '');
                            }}
                            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>নাম পরিবর্তন করুন</span>
                          </button>
                        )}
                        {!isCurrent && dev.deviceId && (
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                const updated = await removeAdminDevice(adminUser.uid, dev.deviceId!);
                                setDevicesList(updated);
                                setAdminUser({ ...adminUser, devices: updated });
                                showToast('মুছে ফেলা হয়েছে', 'ডিভাইসটি তালিকা থেকে সরানো হয়েছে।');
                              } catch (err) {
                                showToast('ত্রুটি', err instanceof Error ? err.message : 'ব্যর্থ হয়েছে');
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                            title="তালিকা থেকে সরান"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{isPending ? 'বাতিল' : 'সরান'}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {isEditing && (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (!dev.deviceId) return;
                          setSavingDeviceId(devKey);
                          try {
                            const updated = await renameAdminDevice(
                              adminUser.uid,
                              dev.deviceId,
                              deviceNameDraft
                            );
                            setDevicesList(updated);
                            setAdminUser({ ...adminUser, devices: updated });
                            setEditingDeviceId(null);
                            showToast('সংরক্ষিত হয়েছে', 'ডিভাইসের কাস্টম নাম আপডেট হয়েছে।');
                          } catch (err) {
                            showToast('ত্রুটি', err instanceof Error ? err.message : 'নাম সেভ হয়নি');
                          } finally {
                            setSavingDeviceId(null);
                          }
                        }}
                        className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100"
                      >
                        <input
                          type="text"
                          required
                          value={deviceNameDraft}
                          onChange={(e) => setDeviceNameDraft(e.target.value)}
                          placeholder="যেমন: জিহাদ ভাইয়ের ফোন / সভাপতির মোবাইল"
                          className="flex-1 min-w-[200px] rounded-xl border border-slate-300 px-3 py-2 text-sm"
                        />
                        <button
                          type="submit"
                          disabled={savingDeviceId === devKey}
                          className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>{savingDeviceId === devKey ? 'সেভ হচ্ছে...' : 'নাম সেভ করুন'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingDeviceId(null)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>বাতিল</span>
                        </button>
                      </form>
                    )}
                  </div>
                );
              })}

              {devicesList.length === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  এখনো কোনো লগইন করা ডিভাইস তথ্য পাওয়া যায়নি।
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: APP FORCE UPDATE CONTROL */}
        {tab === 'app-update' && (
          <div className="space-y-5 max-w-2xl">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <ArrowUpCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      অ্যাপ ফোর্স আপডেট কন্ট্রোল
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      নতুন APK তৈরি করার পর এখান থেকে ভার্সন কোড বাড়িয়ে প্রকাশ করলেই সকল ইউজারের হোম স্ক্রিনে <strong>&ldquo;অ্যাপ আপডেট করুন&rdquo;</strong> ভেসে উঠবে এবং আপডেট না করা পর্যন্ত তারা অন্য কিছু করতে পারবে না।
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold border ${
                    appUpdateConfig && appUpdateConfig.latestVersionCode > APP_VERSION_CODE
                      ? 'border-red-200 bg-red-50 text-red-700'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {appUpdateConfig && appUpdateConfig.latestVersionCode > APP_VERSION_CODE
                    ? `আপডেট চালু (v${appUpdateConfig.latestVersionName})`
                    : `বর্তমান v${APP_VERSION_NAME} (Code ${APP_VERSION_CODE})`}
                </span>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const parsedCode = Number(updVersionCode);
                  if (!Number.isFinite(parsedCode) || parsedCode < 1) {
                    showToast('ত্রুটি', 'সঠিক ভার্সন কোড সংখ্যা দিন।');
                    return;
                  }
                  setUpdSaving(true);
                  try {
                    await saveAppUpdateConfig(
                      {
                        latestVersionCode: parsedCode,
                        latestVersionName: updVersionName.trim() || String(parsedCode),
                        apkUrl: updApkUrl.trim() || DEFAULT_APK_DOWNLOAD_URL,
                        forceUpdate: updForce,
                        title: updTitle.trim() || 'অ্যাপ আপডেট করুন',
                        message: updMessage.trim(),
                      },
                      { adminId: adminUser.uid, adminName: adminUser.displayName }
                    );
                    showToast(
                      'সংরক্ষিত হয়েছে',
                      parsedCode > APP_VERSION_CODE
                        ? `সকল ইউজারের জন্য v${updVersionName} আপডেট নোটিশ চালু হয়েছে।`
                        : 'আপডেট নোটিশ বন্ধ রাখা হয়েছে।'
                    );
                  } catch (err) {
                    showToast(
                      'ত্রুটি',
                      err instanceof Error ? err.message : 'আপডেট তথ্য সেভ করা যায়নি।'
                    );
                  } finally {
                    setUpdSaving(false);
                  }
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      নতুন ভার্সন কোড (বর্তমান: {APP_VERSION_CODE})
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={updVersionCode}
                      onChange={(e) => setUpdVersionCode(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <p className="text-[11px] text-slate-500">
                      বর্তমানের ({APP_VERSION_CODE}) চেয়ে বড় সংখ্যা দিলেই ইউজারদের স্ক্রিন লক হয়ে আপডেট চাইবে।
                    </p>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      নতুন ভার্সন নাম (যেমন: 1.2)
                    </label>
                    <input
                      type="text"
                      required
                      value={updVersionName}
                      onChange={(e) => setUpdVersionName(e.target.value)}
                      placeholder="1.2"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    APK ডাউনলোড লিংক
                  </label>
                  <input
                    type="url"
                    required
                    value={updApkUrl}
                    onChange={(e) => setUpdApkUrl(e.target.value)}
                    placeholder={DEFAULT_APK_DOWNLOAD_URL}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                  <p className="text-[11px] text-slate-500">
                    ডিফল্টভাবে আপনার GitHub Releases-এর সরাসরি APK লিংক বসানো আছে।
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    শিরোনাম
                  </label>
                  <input
                    type="text"
                    required
                    value={updTitle}
                    onChange={(e) => setUpdTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    ইউজারদের জন্য আপডেট বার্তা
                  </label>
                  <textarea
                    rows={3}
                    value={updMessage}
                    onChange={(e) => setUpdMessage(e.target.value)}
                    placeholder="নতুন ভার্সনে কী কী পরিবর্তন এসেছে লিখুন..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <label className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={updForce}
                    onChange={(e) => setUpdForce(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded accent-red-700"
                  />
                  <span className="text-xs text-amber-950 leading-relaxed">
                    <strong>বাধ্যতামূলক আপডেট (Force Update):</strong> চালু রাখলে আপডেট না করা পর্যন্ত ইউজাররা অ্যাপের ভেতরে অন্য কোনো কাজ করতে পারবে না।
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={updSaving}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
                  >
                    <ArrowUpCircle className="h-4 w-4" />
                    <span>{updSaving ? 'সেভ হচ্ছে...' : 'আপডেট প্রকাশ করুন'}</span>
                  </button>

                  {appUpdateConfig && appUpdateConfig.latestVersionCode > APP_VERSION_CODE && (
                    <button
                      type="button"
                      disabled={updSaving}
                      onClick={async () => {
                        setUpdSaving(true);
                        try {
                          await saveAppUpdateConfig(
                            {
                              latestVersionCode: APP_VERSION_CODE,
                              latestVersionName: APP_VERSION_NAME,
                              apkUrl: updApkUrl.trim() || DEFAULT_APK_DOWNLOAD_URL,
                              forceUpdate: false,
                              title: 'অ্যাপ আপডেট করুন',
                              message: updMessage.trim(),
                            },
                            { adminId: adminUser.uid, adminName: adminUser.displayName }
                          );
                          showToast('বন্ধ করা হয়েছে', 'ফোর্স আপডেট নোটিশ বন্ধ করা হয়েছে।');
                        } catch (err) {
                          showToast(
                            'ত্রুটি',
                            err instanceof Error ? err.message : 'বন্ধ করা যায়নি।'
                          );
                        } finally {
                          setUpdSaving(false);
                        }
                      }}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      আপডেট নোটিশ বন্ধ করুন
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Full Donor Profile View & Edit Modal */}
      {selectedDonor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 space-y-5 my-8">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  রক্তদাতার সম্পূর্ণ প্রোফাইল ও সম্পাদনা
                </h3>
                <p className="text-xs text-slate-500 font-mono">
                  কোড: {selectedDonor.donorCode} · স্ট্যাটাস: {selectedDonor.status} · নিবন্ধন:{' '}
                  {new Date(selectedDonor.createdAt).toLocaleString('bn-BD')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <div>
                <span className="text-slate-500">যাচাইকৃত মোবাইল নম্বর:</span>{' '}
                <a
                  href={formatTelHref(selectedDonor.mobile)}
                  className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline"
                >
                  <Phone className="h-3 w-3" />
                  <span>{selectedDonor.mobile}</span>
                </a>
              </div>
              <div>
                <span className="text-slate-500">নিবন্ধনের ধরন:</span>{' '}
                <strong className="text-slate-900">{selectedDonor.registeredBy}</strong>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500">সম্মতি অবস্থা:</span>{' '}
                <strong className="text-emerald-700">
                  {selectedDonor.consentAccepted ? 'গৃহীত (Verified Consent)' : 'অগৃহীত'}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  পূর্ণ নাম
                </label>
                <input
                  type="text"
                  value={editFullName}
                  onChange={(e) => setEditFullName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  রক্তের গ্রুপ
                </label>
                <select
                  value={editBloodGroup}
                  onChange={(e) => setEditBloodGroup(e.target.value as BloodGroup)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  বর্তমান ঠিকানা
                </label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  জন্ম তারিখ (ঐচ্ছিক)
                </label>
                <input
                  type="date"
                  value={editDob}
                  onChange={(e) => setEditDob(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  মোট রক্তদানের সংখ্যা
                </label>
                <input
                  type="number"
                  min={0}
                  max={200}
                  value={editCount}
                  onChange={(e) => setEditCount(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  সর্বশেষ রক্তদানের তারিখ
                </label>
                <input
                  type="date"
                  value={editLastDate}
                  onChange={(e) => setEditLastDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedDonor(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="button"
                disabled={savingDonor || !editFullName.trim() || !editAddress.trim()}
                onClick={async () => {
                  setSavingDonor(true);
                  try {
                    await adminUpdateDonorDetails({
                      donor: selectedDonor,
                      updates: {
                        fullName: editFullName.trim(),
                        bloodGroup: editBloodGroup,
                        address: editAddress.trim(),
                        dateOfBirth: editDob,
                        lastDonationDate: editLastDate,
                        previousDonationsCount: Number(editCount) || 0,
                      },
                      adminUid: adminUser.uid,
                      adminName: adminUser.displayName,
                      actionLabel: 'DONOR_PROFILE_EDITED',
                    });
                    setSelectedDonor(null);
                    await loadAllAdminData();
                    showToast('আপডেট সম্পন্ন', 'রক্তদাতার তথ্য ও অডিট লগ সংরক্ষিত হয়েছে।');
                  } catch (err) {
                    showToast(
                      'ত্রুটি',
                      err instanceof Error ? err.message : 'আপডেট ব্যর্থ'
                    );
                  } finally {
                    setSavingDonor(false);
                  }
                }}
                className="rounded-xl bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
              >
                {savingDonor ? 'সংরক্ষণ হচ্ছে...' : 'পরিবর্তন সংরক্ষণ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Password Change & Gmail Forgot Password Modal */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  অ্যাডমিন পাসওয়ার্ড ও ফরগেট সেটিংস
                </h3>
                <p className="text-xs text-slate-500">{adminUser.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>

            {passError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                {passError}
              </div>
            )}
            {passMessage && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                {passMessage}
              </div>
            )}

            {/* Option 1: Send Reset Link/Code to Gmail */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <p className="text-xs font-bold text-slate-900">
                জিমেইলে ফরগেট পাসওয়ার্ড কোড/লিংক পাঠান
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                বাটনে চাপ দিলে আপনার জিমেইল (<strong>{adminUser.email}</strong>)-এ Firebase থেকে রিসেট লিংক পাঠানো হবে। চাইলে সরাসরি Firebase Console থেকেও পাসওয়ার্ড পরিবর্তন করতে পারবেন।
              </p>
              <button
                type="button"
                disabled={passBusy}
                onClick={async () => {
                  setPassError('');
                  setPassMessage('');
                  setPassBusy(true);
                  try {
                    await sendPasswordResetEmail(auth, adminUser.email);
                    setPassMessage(
                      `পাসওয়ার্ড রিসেট লিংক সফলভাবে ${adminUser.email} ইনবক্সে পাঠানো হয়েছে।`
                    );
                    await writeAdminLog({
                      adminId: adminUser.uid,
                      adminDisplayName: adminUser.displayName,
                      action: 'ADMIN_PASSWORD_RESET_EMAIL',
                      targetId: adminUser.uid,
                      details: 'অ্যাডমিন প্যানেল থেকে জিমেইলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে',
                    }).catch(() => undefined);
                  } catch (err) {
                    setPassError(
                      err instanceof Error ? err.message : 'রিসেট ইমেইল পাঠানো যায়নি।'
                    );
                  } finally {
                    setPassBusy(false);
                  }
                }}
                className="w-full min-h-[40px] rounded-xl bg-red-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
              >
                {passBusy ? 'পাঠানো হচ্ছে...' : 'জিমেইলে রিসেট লিংক পাঠান'}
              </button>
            </div>

            {/* Option 2: Direct Password Update */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setPassError('');
                setPassMessage('');
                if (newAdminPass.length < 6) {
                  setPassError('নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
                  return;
                }
                if (newAdminPass !== confirmAdminPass) {
                  setPassError('নতুন পাসওয়ার্ড দুটি মেলেনি।');
                  return;
                }
                if (!auth.currentUser) return;
                setPassBusy(true);
                try {
                  if (currentAdminPass && auth.currentUser.email) {
                    const cred = EmailAuthProvider.credential(
                      auth.currentUser.email,
                      currentAdminPass
                    );
                    await reauthenticateWithCredential(auth.currentUser, cred);
                  }
                  await updatePassword(auth.currentUser, newAdminPass);
                  setCurrentAdminPass('');
                  setNewAdminPass('');
                  setConfirmAdminPass('');
                  setPassMessage('অ্যাডমিন পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে।');
                  await writeAdminLog({
                    adminId: adminUser.uid,
                    adminDisplayName: adminUser.displayName,
                    action: 'ADMIN_PASSWORD_CHANGED',
                    targetId: adminUser.uid,
                    details: 'অ্যাডমিন প্যানেল থেকে পাসওয়ার্ড পরিবর্তন করা হয়েছে',
                  }).catch(() => undefined);
                } catch (err) {
                  const msg = err instanceof Error ? err.message : String(err);
                  if (msg.includes('auth/requires-recent-login')) {
                    setPassError(
                      'নিরাপত্তার স্বার্থে বর্তমান পাসওয়ার্ড দিন অথবা জিমেইলে রিসেট লিংক পাঠান।'
                    );
                  } else {
                    setPassError(`পাসওয়ার্ড পরিবর্তন করা যায়নি: ${msg}`);
                  }
                } finally {
                  setPassBusy(false);
                }
              }}
              className="space-y-3 border-t border-slate-100 pt-4"
            >
              <p className="text-xs font-bold text-slate-900">
                সরাসরি নতুন পাসওয়ার্ড সেট/পরিবর্তন করুন
              </p>
              <input
                type="password"
                value={currentAdminPass}
                onChange={(e) => setCurrentAdminPass(e.target.value)}
                placeholder="বর্তমান পাসওয়ার্ড (প্রযোজ্য ক্ষেত্রে)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="password"
                required
                minLength={6}
                value={newAdminPass}
                onChange={(e) => setNewAdminPass(e.target.value)}
                placeholder="নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="password"
                required
                minLength={6}
                value={confirmAdminPass}
                onChange={(e) => setConfirmAdminPass(e.target.value)}
                placeholder="নতুন পাসওয়ার্ড পুনরায় লিখুন"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={passBusy}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
              >
                {passBusy ? 'আপডেট হচ্ছে...' : 'নতুন পাসওয়ার্ড সংরক্ষণ করুন'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
