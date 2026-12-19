import React from 'react';
import {
  AlertTriangle,
  Bell,
  BookOpen,
  CalendarDays,
  Droplets,
  HeartHandshake,
  Image as ImageIcon,
  PhoneCall,
  ShieldAlert,
  UserPlus,
  Users,
} from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import { ImageSlider } from '../components/ImageSlider';
import { registerFcmToken } from '../services/firebaseService';
import { NBDC_LOGO_PATH } from '../utils/nbdcHelpers';

export const HomePage: React.FC = () => {
  const {
    setActiveSection,
    sliders,
    announcements,
    notifications,
    donorProfile,
    user,
    showToast,
  } = useNBDC();

  const activeAnnouncements = announcements.filter((a) => a.active);
  const myNotifications = notifications.filter((n) => {
    if (n.audience === 'USER') {
      return Boolean(user?.uid && n.targetUid === user.uid);
    }
    if (n.audience === 'ALL') return true;
    if (n.audience === 'APPROVED_DONORS') {
      return donorProfile?.status === 'APPROVED';
    }
    return false;
  });

  const handleEnableNotifications = async () => {
    try {
      const token = await registerFcmToken(user?.uid);
      if (token) {
        showToast(
          'নোটিফিকেশন সক্রিয় হয়েছে',
          'জরুরি রক্তের আবেদন ও ক্যাম্পেইনের আপডেট সরাসরি আপনার ডিভাইসে পৌঁছে যাবে।'
        );
      } else {
        showToast(
          'নোটিফিকেশন অনুমোদন বা কনফিগারেশন',
          'ব্রাউজার নোটিফিকেশন অনুমতি দিন এবং Web Push VAPID Key সেট করা আছে কিনা নিশ্চিত করুন।'
        );
      }
    } catch {
      showToast('সমস্যা হয়েছে', 'এই ব্রাউজারে পুশ নোটিফিকেশন চালু করা যায়নি।');
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Organization Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img
              src={NBDC_LOGO_PATH}
              alt="নেছারাবাদ ব্লাড ডোনার ক্লাব লোগো"
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border border-slate-200 object-cover shrink-0"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
                নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-slate-700">
                স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং · সম্পূর্ণ অরাজনৈতিক ও সামাজিক স্বেচ্ছাসেবী সংগঠন
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                Nesarabad Blood Donor Club — মানবতার সেবায় একসাথে
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection('find-blood')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800 whitespace-nowrap cursor-pointer"
            >
              <Droplets className="h-4 w-4" />
              <span>রক্ত খুঁজুন</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('become-donor')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 whitespace-nowrap cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              <span>রক্তদাতা হোন</span>
            </button>
          </div>
        </div>
      </section>

      {/* Real-time Admin Announcements */}
      {activeAnnouncements.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-amber-700 mt-0.5 shrink-0" />
            <div className="space-y-1.5">
              <h2 className="text-sm font-bold text-amber-950">
                জরুরি ঘোষণা ({activeAnnouncements[0].title})
              </h2>
              <p className="text-sm text-amber-900 leading-relaxed">
                {activeAnnouncements[0].message}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Personal & Club Notifications (e.g., Blood Request Approval) */}
      {myNotifications.length > 0 && (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-emerald-700 shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-emerald-950">
              আপনার নোটিফিকেশন ({myNotifications.length})
            </h2>
          </div>
          <div className="space-y-2">
            {myNotifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-emerald-200 bg-white p-3.5 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">{n.title}</p>
                  <span className="text-[11px] text-slate-500">
                    {new Date(n.createdAt).toLocaleString('bn-BD')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  {n.message}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Automatic 3-Second Image Slider */}
      <section aria-label="কার্যক্রম স্লাইডার">
        <ImageSlider items={sliders} />
      </section>

      {/* Hero Section with Official Slogan & Maternal Blood Readiness Notice */}
      <section className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-800 via-red-700 to-red-900 p-6 sm:p-10 text-white">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-red-100">
            নেছারাবাদ ব্লাড ডোনার ক্লাব · অফিসিয়াল স্লোগান
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold leading-tight text-balance">
            “স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান”
          </h2>

          <div className="mt-6 rounded-xl bg-white/10 border border-white/20 p-4 sm:p-5 backdrop-blur-xs">
            <div className="flex items-start gap-3">
              <HeartHandshake className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
              <p className="text-base sm:text-lg font-semibold leading-relaxed text-white">
                গর্ভবতী মায়ের জন্য কমপক্ষে ২ মাস আগে থেকেই তার রক্তের গ্রুপের সাথে মিল রেখে দুইজন রক্তদাতা প্রস্তুত রাখুন।
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveSection('find-blood')}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-red-800 transition hover:bg-red-50 cursor-pointer"
            >
              <Droplets className="h-4 w-4" />
              <span>জরুরি রক্তের আবেদন করুন</span>
            </button>
            <button
              type="button"
              onClick={handleEnableNotifications}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span>জরুরি এলার্ট চালু করুন</span>
            </button>
          </div>
        </div>
      </section>

      {/* Prominent Red Anti-Fraud Warning Banner */}
      <section
        role="alert"
        className="rounded-2xl border-2 border-red-600 bg-red-50 p-6 sm:p-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-700 text-white shrink-0">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-700 shrink-0" />
              <h3 className="text-xl font-bold text-red-900">প্রতারক হতে সাবধান!</h3>
            </div>
            <p className="text-base font-semibold text-red-800 leading-relaxed">
              রক্তদানের কথা বলে অগ্রিম কেউ টাকা চাইলে বুঝবেন সে প্রতারক।
            </p>
            <p className="text-base font-bold text-red-950 leading-relaxed">
              মনে রাখবেন, রক্ত ম্যানেজ করে দেওয়ার জন্য এক পয়সাও নেয় না নেছারাবাদ ব্লাড ডোনার ক্লাব।
            </p>
          </div>
        </div>
      </section>

      {/* Quick Navigation Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">প্রয়োজনীয় সেবাসমূহ</h3>
          <span className="text-xs text-slate-500">তাৎক্ষণিক সেবা</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => setActiveSection('committee')}
            className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer"
          >
            <Users className="h-6 w-6 text-red-700" />
            <span className="mt-3 text-base font-bold text-slate-900">কমিটি সদস্যবৃন্দ</span>
            <span className="mt-1 text-xs text-slate-500">
              প্রতিষ্ঠাতা ও কার্যনির্বাহী পরিষদ
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('activities')}
            className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer"
          >
            <CalendarDays className="h-6 w-6 text-emerald-700" />
            <span className="mt-3 text-base font-bold text-slate-900">সামাজিক কার্যক্রম</span>
            <span className="mt-1 text-xs text-slate-500">
              ক্যাম্পেইন, ত্রাণ ও মানবিক উদ্যোগ
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('emergency')}
            className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer"
          >
            <PhoneCall className="h-6 w-6 text-red-700" />
            <span className="mt-3 text-base font-bold text-slate-900">জরুরি ডিরেক্টরি</span>
            <span className="mt-1 text-xs text-slate-500">
              নেছারাবাদ / স্বরূপকাঠির জরুরি নম্বর
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('faq')}
            className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer"
          >
            <BookOpen className="h-6 w-6 text-emerald-700" />
            <span className="mt-3 text-base font-bold text-slate-900">প্রশ্নোত্তর ও ব্লগ</span>
            <span className="mt-1 text-xs text-slate-500">
              রক্তদানের নিয়ম ও স্বাস্থ্য তথ্য
            </span>
          </button>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setActiveSection('gallery')}
            className="w-full flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left transition hover:border-red-300 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <ImageIcon className="h-5 w-5 text-red-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">ফটো গ্যালারি</p>
                <p className="text-xs text-slate-500">
                  ক্লাবের সকল ক্যাম্পেইন ও মানবিক কর্মসূচির স্থিরচিত্র
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-red-700">দেখুন →</span>
          </button>
        </div>
      </section>
    </div>
  );
};
