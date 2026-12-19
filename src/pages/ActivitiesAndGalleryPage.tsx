import React, { useState } from 'react';
import { CalendarDays, Image as ImageIcon, X } from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import type { ActivityCategory } from '../types/nbdc';
import { ACTIVITY_CATEGORY_LABELS } from '../utils/nbdcHelpers';

const CATEGORIES: ActivityCategory[] = [
  'FREE_BLOOD_GROUP_TESTING',
  'BLOOD_DONATION_CAMPAIGN',
  'AWARENESS_RALLY',
  'ANNUAL_TOUR',
  'FLOOD_RELIEF',
  'WINTER_CLOTHES',
  'HUMANITARIAN',
];

export const ActivitiesAndGalleryPage: React.FC<{
  mode: 'activities' | 'gallery';
}> = ({ mode }) => {
  const { activities } = useNBDC();
  const [selectedCat, setSelectedCat] = useState<'ALL' | ActivityCategory>('ALL');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const filtered =
    selectedCat === 'ALL'
      ? activities
      : activities.filter((a) => a.category === selectedCat);

  const allImages = filtered.flatMap((act) =>
    (act.images || []).map((url) => ({
      url,
      title: act.title,
      date: act.date,
      category: ACTIVITY_CATEGORY_LABELS[act.category],
    }))
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0">
            {mode === 'activities' ? (
              <CalendarDays className="h-6 w-6" />
            ) : (
              <ImageIcon className="h-6 w-6" />
            )}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {mode === 'activities'
                ? 'সামাজিক ও মানবিক কার্যক্রম'
                : 'ক্লাব ফটো গ্যালারি'}
            </h1>
            <p className="text-sm text-slate-600">
              বিনামূল্যে রক্তের গ্রুপ নির্ণয়, রক্তদান ক্যাম্পেইন, ত্রাণ ও মানবিক সেবার বিবরণ।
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
            সকল ক্যাটাগরি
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
              {ACTIVITY_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {mode === 'activities' ? (
        filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <CalendarDays className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-base font-bold text-slate-900">
              কোনো কার্যক্রম এখনো যুক্ত করা হয়নি
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              অ্যাডমিন প্যানেল থেকে নতুন কার্যক্রম ও ছবি আপলোড করলে তা রিয়েল-টাইমে এখানে দেখা যাবে।
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filtered.map((act) => (
              <article
                key={act.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                  <span>{ACTIVITY_CATEGORY_LABELS[act.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{act.date}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{act.title}</h2>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {act.description}
                </p>
                {act.images && act.images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
                    {act.images.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setLightboxImg(url)}
                        className="overflow-hidden rounded-xl border border-slate-200 aspect-[4/3] cursor-pointer"
                      >
                        <img
                          src={url}
                          alt={`${act.title} ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )
      ) : allImages.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <ImageIcon className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-slate-900">
            গ্যালারিতে কোনো ছবি নেই
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            অ্যাডমিন প্যানেল থেকে কার্যক্রম ও গ্যালারির ছবি যুক্ত করলে এখানে প্রদর্শিত হবে।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {allImages.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setLightboxImg(img.url)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={img.url}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-bold text-slate-900 truncate">{img.title}</p>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {img.category} · {img.date}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightboxImg}
            alt="গ্যালারি ছবি"
            referrerPolicy="no-referrer"
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
};
