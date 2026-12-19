import React, { useState } from 'react';
import { MapPin, Phone, PhoneCall, ShieldCheck } from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import type { EmergencyCategory } from '../types/nbdc';
import { EMERGENCY_CATEGORY_LABELS, formatTelHref } from '../utils/nbdcHelpers';

const CATEGORIES: EmergencyCategory[] = [
  'HOSPITALS',
  'AMBULANCE',
  'FERRY',
  'COURIER',
  'FIRE_SERVICE',
];

export const EmergencyPage: React.FC = () => {
  const { emergencyContacts } = useNBDC();
  const [selectedCat, setSelectedCat] = useState<'ALL' | EmergencyCategory>('ALL');

  const verifiedList = emergencyContacts.filter((c) => c.verified !== false);
  const filtered =
    selectedCat === 'ALL'
      ? verifiedList
      : verifiedList.filter((c) => c.category === selectedCat);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0">
            <PhoneCall className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              জরুরি যোগাযোগ ডিরেক্টরি (নেছারাবাদ / স্বরূপকাঠি)
            </h1>
            <p className="text-sm text-slate-600">
              কেবলমাত্র অ্যাডমিন কর্তৃক যাচাইকৃত হাসপাতাল, অ্যাম্বুলেন্স, ফেরি, কুরিয়ার ও ফায়ার সার্ভিসের নম্বর।
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat('ALL')}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              selectedCat === 'ALL'
                ? 'bg-red-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            সকল সেবা
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-red-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {EMERGENCY_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-slate-900">
            যাচাইকৃত জরুরি নম্বর এখনো যুক্ত করা হয়নি
          </h3>
          <p className="mt-1 text-sm text-slate-600 max-w-md mx-auto">
            ভুল বা অযাচাইকৃত নম্বর এড়াতে আমরা কোনো কাল্পনিক নম্বর প্রদর্শন করি না। অ্যাডমিন ড্যাশবোর্ড থেকে যাচাইকৃত নম্বর যুক্ত করার সাথে সাথে এখানে দেখা যাবে।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {EMERGENCY_CATEGORY_LABELS[item.category]}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  {item.organizationName}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 flex items-start gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>{item.address}</span>
                </p>
                <p className="mt-2 text-sm font-mono font-bold text-slate-900 tabular-nums">
                  {item.contactNumber}
                </p>
              </div>

              <a
                href={formatTelHref(item.contactNumber)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                <Phone className="h-4 w-4" />
                <span>কল করুন (Call Now)</span>
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
