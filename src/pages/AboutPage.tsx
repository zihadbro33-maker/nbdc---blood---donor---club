import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  DEVELOPER_PHOTO_PATH,
  DEV_FACEBOOK_URL,
  DEV_WHATSAPP_URL,
  FB_GROUP_URL,
  FB_PAGE_URL,
  NBDC_LOGO_PATH,
} from '../utils/nbdcHelpers';
import { AppQrCard } from '../components/AppQrCard';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Organization Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <img
            src={NBDC_LOGO_PATH}
            alt="নেছারাবাদ ব্লাড ডোনার ক্লাব লোগো"
            className="h-20 w-20 rounded-full border border-slate-200 object-cover shrink-0"
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              নেছারাবাদ ব্লাড ডোনার ক্লাব
            </h1>
            <p className="mt-1 text-base font-medium text-red-700">
              সম্পূর্ণ অরাজনৈতিক ও সামাজিক স্বেচ্ছাসেবী সংগঠন।
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং।</span>
              <span aria-hidden="true">·</span>
              <span>প্রতিষ্ঠাতা: ফজলে রাব্বি নাভেল।</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-red-700" />
            <span>লক্ষ্য ও উদ্দেশ্য</span>
          </h2>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'বিনামূল্যে নিরাপদ রক্তদান নিশ্চিত করা।',
              'রক্তদান সম্পর্কে সচেতনতা বৃদ্ধি।',
              'স্বেচ্ছাসেবক ও রক্তদাতা তৈরি করা।',
              'মানবসেবা।',
            ].map((goal) => (
              <li
                key={goal}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <a
            href={FB_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <ExternalLink className="h-4 w-4 text-blue-600" />
            <span>অফিসিয়াল ফেসবুক গ্রুপ</span>
          </a>
          <a
            href={FB_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <ExternalLink className="h-4 w-4 text-blue-600" />
            <span>অফিসিয়াল ফেসবুক পেজ</span>
          </a>
        </div>
      </section>

      {/* Organization Transparency & Privacy Commitment */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-bold text-slate-900">
              গোপনীয়তা ও স্বেচ্ছাসেবী নীতিমালা
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              রক্তদাতাদের ব্যক্তিগত নিরাপত্তার স্বার্থে সাধারণ ব্যবহারকারীদের জন্য সম্পূর্ণ ডোনার ডিরেক্টরি গোপন রাখা হয়। জরুরি রক্তের চাহিদা ফর্ম জমা দেওয়ার পর কেবল অনুমোদিত ক্লাব প্রতিনিধিরাই উপযুক্ত রক্তদাতার সাথে যোগাযোগের সমন্বয় করেন।
            </p>
          </div>
        </div>
      </section>

      {/* App Homepage QR Code */}
      <AppQrCard />

      {/* Developer Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-medium text-slate-500">অ্যাপ্লিকেশন ডেভেলপার তথ্য</p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">Developer Information</h2>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="w-52 sm:w-60 mx-auto sm:mx-0 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm shrink-0">
            <img
              src={DEVELOPER_PHOTO_PATH}
              alt="Mohammed Jihad"
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-xl object-contain"
            />
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-red-700" />
                <span className="text-sm text-slate-500">ডেভেলপার</span>
              </div>
              <h3 className="mt-0.5 text-xl font-bold text-slate-900">
                Mohammed Jihad
              </h3>
              <p className="text-sm text-slate-600">
                নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) অফিসিয়াল ওয়েব ও PWA অ্যাপ্লিকেশন নির্মাতা
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={DEV_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: 01718287691</span>
              </a>
              <a
                href={DEV_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Facebook Profile</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
