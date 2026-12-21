import React, { useState } from 'react';
import { Phone, User, Users } from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import type { CommitteeCategory } from '../types/nbdc';
import {
  COMMITTEE_CATEGORY_LABELS,
  formatTelHref,
  normalizeCommitteeCategory,
} from '../utils/nbdcHelpers';

const CATEGORIES: CommitteeCategory[] = [
  'CURRENT',
  'PERMANENT',
  'ADVISORY',
  'FOUNDER',
];

export const CommitteePage: React.FC = () => {
  const { committee } = useNBDC();
  const [selectedCat, setSelectedCat] = useState<CommitteeCategory>('CURRENT');

  const activeMembers = committee.filter((m) => m.active !== false);
  const filtered = activeMembers.filter(
    (m) => normalizeCommitteeCategory(m.category) === selectedCat
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              নেছারাবাদ ব্লাড ডোনার ক্লাব কমিটি
            </h1>
            <p className="text-sm text-slate-600">
              বর্তমান কমিটি, স্থায়ী কমিটি, উপদেষ্টা মন্ডলী ও প্রতিষ্ঠাতা।
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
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
              {COMMITTEE_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <Users className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-slate-900">
            কোনো কমিটির সদস্য তথ্য পাওয়া যায়নি
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            অ্যাডমিন ড্যাশবোর্ড থেকে কমিটির সদস্যদের তথ্য যুক্ত করলে তা স্বয়ংক্রিয়ভাবে এখানে প্রদর্শিত হবে।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((member) => (
            <article
              key={member.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col items-center text-center transition hover:border-red-200"
            >
              <div className="relative h-48 w-48 sm:h-52 sm:w-52 rounded-full bg-gradient-to-tr from-red-800 via-red-600 to-rose-500 p-1.5 shadow-lg shadow-red-900/15 ring-4 ring-red-50 shrink-0">
                <div className="h-full w-full rounded-full bg-white p-1">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <User className="h-20 w-20" />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 flex-1 flex flex-col items-center w-full">
                <p className="text-xs font-medium text-slate-500">
                  {COMMITTEE_CATEGORY_LABELS[normalizeCommitteeCategory(member.category)]}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm font-semibold text-red-700">{member.position}</p>

                {(member.bloodGroup || member.contact) && (
                  <div className="mt-3 pt-3 border-t border-slate-100 w-full flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600">
                    {member.bloodGroup && <span>রক্তের গ্রুপ: {member.bloodGroup}</span>}
                    {member.contact && (
                      <a
                        href={formatTelHref(member.contact)}
                        className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{member.contact}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
