import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  isSignInWithEmailLink,
  sendEmailVerification,
  signInWithEmailLink,
} from 'firebase/auth';
import {
  BookOpen,
  CalendarDays,
  Droplets,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Info,
  LogOut,
  Menu,
  PhoneCall,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ForceUpdateModal } from './components/ForceUpdateModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { NBDCProvider, useNBDC } from './context/NBDCContext';
import { auth } from './firebase/config';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { approveAdminDevice } from './services/firebaseService';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';
import type { PublicNavSection } from './types/nbdc';
import {
  APP_VERSION_CODE,
  AUTHORIZED_OWNER_EMAIL,
  NBDC_LOGO_PATH,
} from './utils/nbdcHelpers';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ActivitiesAndGalleryPage = lazy(() =>
  import('./pages/ActivitiesAndGalleryPage').then((m) => ({
    default: m.ActivitiesAndGalleryPage,
  }))
);
const AdminPortal = lazy(() =>
  import('./pages/AdminPortal').then((m) => ({ default: m.AdminPortal }))
);
const CommitteePage = lazy(() =>
  import('./pages/CommitteePage').then((m) => ({ default: m.CommitteePage }))
);
const DonorProfilePage = lazy(() =>
  import('./pages/DonorProfilePage').then((m) => ({ default: m.DonorProfilePage }))
);
const EmergencyPage = lazy(() =>
  import('./pages/EmergencyPage').then((m) => ({ default: m.EmergencyPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const FindBloodPage = lazy(() =>
  import('./pages/FindBloodPage').then((m) => ({ default: m.FindBloodPage }))
);
const QrVerifyModal = lazy(() =>
  import('./components/QrVerifyModal').then((m) => ({ default: m.QrVerifyModal }))
);

const PageFallback: React.FC = () => (
  <div className="flex min-h-[220px] items-center justify-center p-8 text-center">
    <p className="text-sm font-semibold text-slate-500">পৃষ্ঠা লোড হচ্ছে...</p>
  </div>
);

const PUBLIC_NAV_ITEMS: {
  id: PublicNavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'হোম (Home)', icon: Home },
  { id: 'find-blood', label: 'রক্ত খুঁজুন (Find Blood)', icon: Droplets },
  { id: 'become-donor', label: 'রক্তদাতা হোন', icon: UserPlus },
  { id: 'committee', label: 'কমিটি', icon: Users },
  { id: 'activities', label: 'কার্যক্রম', icon: CalendarDays },
  { id: 'gallery', label: 'গ্যালারি', icon: ImageIcon },
  { id: 'emergency', label: 'জরুরি যোগাযোগ', icon: PhoneCall },
  { id: 'faq', label: 'প্রশ্নোত্তর (FAQ)', icon: HelpCircle },
  { id: 'about', label: 'আমাদের সম্পর্কে', icon: Info },
  { id: 'profile', label: 'আমার প্রোফাইল', icon: User },
];

function isAdminRouteActive(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return (
    window.location.hash === '#admin' ||
    window.location.pathname === '/admin' ||
    params.get('admin') === '1'
  );
}

const NBDCAppShell: React.FC = () => {
  const {
    authReady,
    user,
    refreshCurrentUser,
    isAuthorizedAdmin,
    logout,
    activeSection,
    setActiveSection,
    adminMode,
    setAdminMode,
    appUpdateConfig,
    dataQuotaExceeded,
    showToast,
    toastMessage,
    dismissToast,
  } = useNBDC();

  const isOnline = useOnlineStatus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [verifyDonorCode, setVerifyDonorCode] = useState<string | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState('');
  const [gmailLinkState, setGmailLinkState] = useState<
    null | { status: 'loading' | 'success' | 'error'; message: string }
  >(null);
  const [dismissedUpdateCode, setDismissedUpdateCode] = useState<number | null>(null);

  const hasNewerAppVersion = Boolean(
    appUpdateConfig && appUpdateConfig.latestVersionCode > APP_VERSION_CODE
  );
  const isUpdateModalVisible = Boolean(
    !adminMode &&
      hasNewerAppVersion &&
      appUpdateConfig &&
      (appUpdateConfig.forceUpdate ||
        dismissedUpdateCode !== appUpdateConfig.latestVersionCode)
  );
  const isForceUpdateBlocked = Boolean(
    isUpdateModalVisible && appUpdateConfig?.forceUpdate
  );
  const forceUpdateRef = useRef(isForceUpdateBlocked);
  useEffect(() => {
    forceUpdateRef.current = isForceUpdateBlocked;
  }, [isForceUpdateBlocked]);

  const navHistoryRef = useRef<PublicNavSection[]>(['home']);
  const lastBackPressRef = useRef<number>(0);
  const activeSectionRef = useRef(activeSection);
  const adminModeRef = useRef(adminMode);
  const mobileMenuOpenRef = useRef(mobileMenuOpen);
  const verifyDonorCodeRef = useRef(verifyDonorCode);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    adminModeRef.current = adminMode;
  }, [adminMode]);

  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
  }, [mobileMenuOpen]);

  useEffect(() => {
    verifyDonorCodeRef.current = verifyDonorCode;
  }, [verifyDonorCode]);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.history.state?.nbdcGuard) {
      const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.history.replaceState({ nbdcRoot: true }, '', currentPath || '/');
      window.history.pushState({ nbdcGuard: true, section: 'home' }, '', currentPath || '/');
    }

    const syncRoute = () => {
      if (isAdminRouteActive()) {
        setAdminMode(true);
      }
      const params = new URLSearchParams(window.location.search);
      const verifyCode = params.get('verify');
      if (verifyCode) {
        setVerifyDonorCode(verifyCode);
      }
    };

    const handlePopState = () => {
      if (isAdminRouteActive()) {
        setAdminMode(true);
        return;
      }

      if (forceUpdateRef.current) {
        showToast('অ্যাপ আপডেট করুন', 'ব্যবহার চালিয়ে যেতে আগে নতুন ভার্সনে আপডেট করুন।');
        window.history.pushState({ nbdcGuard: true }, '');
        return;
      }

      if (mobileMenuOpenRef.current) {
        setMobileMenuOpen(false);
        window.history.pushState({ nbdcGuard: true }, '');
        return;
      }

      if (verifyDonorCodeRef.current) {
        setVerifyDonorCode(null);
        window.history.pushState({ nbdcGuard: true }, '');
        return;
      }

      if (adminModeRef.current) {
        setAdminMode(false);
        navHistoryRef.current = ['home'];
        setActiveSection('home');
        window.history.pushState({ nbdcGuard: true }, '');
        return;
      }

      if (activeSectionRef.current !== 'home') {
        const stack = navHistoryRef.current;
        if (stack.length > 1) {
          stack.pop();
        }
        const prev = stack[stack.length - 1] || 'home';
        setActiveSection(prev);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState({ nbdcGuard: true, section: prev }, '');
        return;
      }

      const now = Date.now();
      if (now - lastBackPressRef.current > 2500) {
        lastBackPressRef.current = now;
        showToast('হোম স্ক্রিন', 'অ্যাপ থেকে বের হতে চাইলে আরেকবার Back চাপুন।');
        window.history.pushState({ nbdcGuard: true, section: 'home' }, '');
      }
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [setActiveSection, setAdminMode, showToast]);

  // Handle Firebase Email Link approval callback from nesarabadblooddonorclub2017@gmail.com
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const approveDeviceId = params.get('approveDevice');
    if (!approveDeviceId) return;
    if (!isSignInWithEmailLink(auth, window.location.href)) return;

    let cancelled = false;
    setGmailLinkState({
      status: 'loading',
      message: 'জিমেইল অনুমোদন যাচাই করা হচ্ছে...',
    });

    signInWithEmailLink(auth, AUTHORIZED_OWNER_EMAIL, window.location.href)
      .then(async (cred) => {
        await approveAdminDevice(cred.user.uid, approveDeviceId);
        if (!cancelled) {
          setGmailLinkState({
            status: 'success',
            message:
              'নতুন ডিভাইসটি সফলভাবে অনুমোদিত হয়েছে! এখন আপনার NBDC অ্যাপে ফিরে যান—অ্যাডমিন প্যানেল নিজে থেকেই খুলে যাবে।',
          });
          window.history.replaceState(null, '', '/');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setGmailLinkState({
            status: 'error',
            message:
              err instanceof Error
                ? err.message
                : 'অনুমোদন লিংকটির মেয়াদ শেষ বা অবৈধ। অ্যাপ থেকে নতুন লিংক পাঠান।',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (gmailLinkState) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center space-y-4 shadow-sm">
          <img
            src={NBDC_LOGO_PATH}
            alt="NBDC"
            className="mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
          />
          <h2 className="text-lg font-bold text-slate-900">
            {gmailLinkState.status === 'success'
              ? 'ডিভাইস অনুমোদিত হয়েছে'
              : gmailLinkState.status === 'error'
                ? 'অনুমোদন সম্পন্ন হয়নি'
                : 'যাচাই চলছে...'}
          </h2>
          <p
            className={`rounded-xl border p-3 text-xs font-semibold leading-relaxed ${
              gmailLinkState.status === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : gmailLinkState.status === 'error'
                  ? 'border-red-200 bg-red-50 text-red-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {gmailLinkState.message}
          </p>
          {gmailLinkState.status !== 'loading' && (
            <button
              type="button"
              onClick={() => setGmailLinkState(null)}
              className="w-full min-h-[42px] rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 cursor-pointer"
            >
              অ্যাপে প্রবেশ করুন
            </button>
          )}
        </div>
      </div>
    );
  }

  const navigateTo = (section: PublicNavSection) => {
    if (section !== activeSection) {
      const stack = navHistoryRef.current;
      if (stack[stack.length - 1] !== section) {
        stack.push(section);
      }
      window.history.pushState({ nbdcGuard: true, section }, '');
    }
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (adminMode) {
    return (
      <Suspense fallback={<PageFallback />}>
        <AdminPortal
          onExitAdmin={() => {
            setAdminMode(false);
            navHistoryRef.current = ['home'];
            setActiveSection('home');
            if (window.location.hash === '#admin') {
              window.history.replaceState({ nbdcGuard: true, section: 'home' }, '', '/');
            } else {
              window.history.pushState({ nbdcGuard: true, section: 'home' }, '');
            }
          }}
        />
      </Suspense>
    );
  }

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <img
          src={NBDC_LOGO_PATH}
          alt="NBDC Logo"
          className="h-16 w-16 rounded-full border border-slate-200 object-cover animate-pulse"
        />
        <p className="mt-4 text-sm font-semibold text-slate-700">
          নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) লোড হচ্ছে...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between py-6 pt-safe pb-safe px-4 sm:px-6">
        <div className="mx-auto w-full max-w-2xl space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src={NBDC_LOGO_PATH}
                alt="NBDC"
                className="h-9 w-9 rounded-full border border-slate-200 object-cover"
              />
              <div>
                <p className="text-base font-bold text-slate-900">
                  নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-700">
                  স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং · সম্পূর্ণ অরাজনৈতিক ও সামাজিক স্বেচ্ছাসেবী সংগঠন
                </p>
              </div>
            </div>
            <PWAInstallButton compact />
          </div>

          <AuthPage />
        </div>

        <footer className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) · মানবতার সেবায় নিয়োজিত
        </footer>

        {!isOnline && (
          <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
            <WifiOff className="h-4 w-4" />
            <span>অফলাইন মোড — সংরক্ষিত তথ্য দেখানো হচ্ছে</span>
          </div>
        )}

        {toastMessage && (
          <div className="fixed top-4 right-4 z-50 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-900">{toastMessage.title}</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {toastMessage.body}
                </p>
              </div>
              <button
                type="button"
                onClick={dismissToast}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {verifyDonorCode && (
          <Suspense fallback={null}>
            <QrVerifyModal
              donorCode={verifyDonorCode}
              onClose={() => {
                setVerifyDonorCode(null);
                window.history.replaceState(null, '', '/');
              }}
            />
          </Suspense>
        )}

        {isUpdateModalVisible && appUpdateConfig && (
          <ForceUpdateModal
            config={appUpdateConfig}
            onDismissOptional={
              !appUpdateConfig.forceUpdate
                ? () => setDismissedUpdateCode(appUpdateConfig.latestVersionCode)
                : undefined
            }
          />
        )}
      </div>
    );
  }

  if (
    user.email &&
    user.email.toLowerCase() === AUTHORIZED_OWNER_EMAIL &&
    !user.emailVerified
  ) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 space-y-5 text-center">
          <img
            src={NBDC_LOGO_PATH}
            alt="NBDC"
            className="mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
          />
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              অ্যাডমিন ইমেইল ভেরিফিকেশন প্রয়োজন
            </h2>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              আপনি সফলভাবে সাইন-ইন করেছেন (<strong>{user.email}</strong>)। নিরাপত্তা নিশ্চিত করতে আপনার Gmail ইনবক্সে পাঠানো ভেরিফিকেশন লিংকে ১ বার ক্লিক করুন, তারপর নিচের বাটনে চাপ দিন।
            </p>
          </div>

          {verifyMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              {verifyMsg}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={verifyBusy}
              onClick={async () => {
                setVerifyBusy(true);
                setVerifyMsg('');
                try {
                  await refreshCurrentUser();
                  if (!auth.currentUser?.emailVerified) {
                    setVerifyMsg(
                      'এখনো ভেরিফিকেশন সম্পন্ন হয়নি—জিমেইলের লিংকে ক্লিক করে আবার চেষ্টা করুন।'
                    );
                  }
                } finally {
                  setVerifyBusy(false);
                }
              }}
              className="w-full min-h-[44px] rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
            >
              {verifyBusy ? 'যাচাই হচ্ছে...' : 'ভেরিফাই সম্পন্ন করেছি — প্রবেশ করুন'}
            </button>

            <button
              type="button"
              disabled={verifyBusy}
              onClick={async () => {
                setVerifyBusy(true);
                setVerifyMsg('');
                try {
                  await sendEmailVerification(user);
                  setVerifyMsg(
                    `${user.email} ইনবক্সে নতুন ভেরিফিকেশন লিংক পাঠানো হয়েছে। (Spam ফোল্ডারও চেক করুন)`
                  );
                } catch (err) {
                  setVerifyMsg(
                    err instanceof Error
                      ? err.message
                      : 'ইমেইল পাঠাতে কিছুক্ষণ পর আবার চেষ্টা করুন।'
                  );
                } finally {
                  setVerifyBusy(false);
                }
              }}
              className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              ভেরিফিকেশন লিংক আবার পাঠান
            </button>

            <button
              type="button"
              onClick={logout}
              className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-red-700 cursor-pointer"
            >
              লগআউট করুন
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white z-30">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100">
          <img
            src={NBDC_LOGO_PATH}
            alt="NBDC Logo"
            className="h-11 w-11 rounded-full border border-slate-200 object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">
              নেছারাবাদ ব্লাড ডোনার ক্লাব
            </p>
            <p className="text-xs font-medium text-slate-600 truncate">
              স্থাপিত: ২২ এপ্রিল ২০১৭
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {PUBLIC_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-red-700 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-2.5">
          <PWAInstallButton />
          {isAuthorizedAdmin && (
            <button
              type="button"
              onClick={() => setAdminMode(true)}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-red-700" />
              <span>অ্যাডমিন প্যানেল</span>
            </button>
          )}
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>লগআউট করুন</span>
          </button>
          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} NBDC · মানবতার সেবায় নিয়োজিত
          </p>
        </div>
      </aside>

      {/* Mobile Compact Top Header */}
      <header className="lg:hidden sticky top-0 z-30 min-h-14 pt-safe border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <img
            src={NBDC_LOGO_PATH}
            alt="NBDC"
            className="h-8 w-8 rounded-full border border-slate-200 object-cover shrink-0"
          />
          <span className="text-sm font-bold text-slate-900 truncate">
            নেছারাবাদ ব্লাড ডোনার ক্লাব
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={() => {
              window.history.pushState({ nbdcGuard: true, menu: true }, '');
              setMobileMenuOpen(true);
            }}
            aria-label="মেনু খুলুন"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
          {dataQuotaExceeded && (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
              {isAuthorizedAdmin ? (
                <>
                  <strong>আপনার কোনো তথ্য মুছে যায়নি।</strong> আজকের Firebase ফ্রি ডেইলি রিড কোটা সাময়িকভাবে শেষ হয়ে গেছে। কোটা রিসেট হলেই সব ছবি, কমিটি সদস্য ও জরুরি নম্বর নিজে থেকেই আবার দেখাবে।
                </>
              ) : (
                <>
                  <strong>সার্ভার সাময়িক ব্যস্ত</strong> — কিছুক্ষণ পর আবার চেষ্টা করুন।
                </>
              )}
            </div>
          )}
          <Suspense fallback={<PageFallback />}>
            {activeSection === 'home' && <HomePage />}
            {activeSection === 'find-blood' && <FindBloodPage />}
            {activeSection === 'become-donor' && <DonorProfilePage />}
            {activeSection === 'committee' && <CommitteePage />}
            {activeSection === 'activities' && (
              <ActivitiesAndGalleryPage mode="activities" />
            )}
            {activeSection === 'gallery' && <ActivitiesAndGalleryPage mode="gallery" />}
            {activeSection === 'emergency' && <EmergencyPage />}
            {activeSection === 'faq' && <FaqPage />}
            {activeSection === 'about' && <AboutPage />}
            {activeSection === 'profile' && <DonorProfilePage />}
          </Suspense>
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation (Thumb Zone) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe">
        <div className="grid grid-cols-5 h-16 items-center">
          {[
            { id: 'home' as PublicNavSection, label: 'হোম', icon: Home },
            { id: 'find-blood' as PublicNavSection, label: 'রক্ত খুঁজুন', icon: Droplets },
            { id: 'become-donor' as PublicNavSection, label: 'রক্তদাতা', icon: UserPlus },
            { id: 'emergency' as PublicNavSection, label: 'জরুরি', icon: PhoneCall },
            { id: 'profile' as PublicNavSection, label: 'প্রোফাইল', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateTo(tab.id)}
                className={`flex flex-col items-center justify-center h-full px-1 cursor-pointer ${
                  active ? 'text-red-700' : 'text-slate-600'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="mt-1 text-[10px] font-semibold truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Full Drawer for All 10 Sections */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
          <div className="w-72 max-w-[85vw] bg-white h-full p-5 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-base font-bold text-slate-900">সকল মেনু</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-1">
                {PUBLIC_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold cursor-pointer ${
                        active
                          ? 'bg-red-700 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              {isAuthorizedAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAdminMode(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-red-700" />
                  <span>অ্যাডমিন প্যানেল</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>লগআউট করুন</span>
              </button>
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-red-700" />
                <span>নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Offline Mode Indicator */}
      {!isOnline && (
        <div className="fixed bottom-20 lg:bottom-5 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
          <WifiOff className="h-4 w-4" />
          <span>অফলাইন মোড — সংরক্ষিত তথ্য দেখানো হচ্ছে</span>
        </div>
      )}

      {/* Foreground Toast */}
      {toastMessage && (
        <div className="fixed top-16 lg:top-5 right-4 z-50 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-slate-900">{toastMessage.title}</p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {toastMessage.body}
              </p>
            </div>
            <button
              type="button"
              onClick={dismissToast}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {verifyDonorCode && (
        <Suspense fallback={null}>
          <QrVerifyModal
            donorCode={verifyDonorCode}
            onClose={() => {
              setVerifyDonorCode(null);
              window.history.replaceState(null, '', '/');
            }}
          />
        </Suspense>
      )}

      {isUpdateModalVisible && appUpdateConfig && (
        <ForceUpdateModal
          config={appUpdateConfig}
          onDismissOptional={
            !appUpdateConfig.forceUpdate
              ? () => setDismissedUpdateCode(appUpdateConfig.latestVersionCode)
              : undefined
          }
          onOpenAdmin={isAuthorizedAdmin ? () => setAdminMode(true) : undefined}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <NBDCProvider>
        <NBDCAppShell />
      </NBDCProvider>
    </ErrorBoundary>
  );
}
