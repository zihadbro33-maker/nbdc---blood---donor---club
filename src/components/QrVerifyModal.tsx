import React, { useEffect, useState } from 'react';
import { CheckCircle2, QrCode, ShieldAlert, X } from 'lucide-react';
import { verifyDonorIdCard } from '../services/firebaseService';
import type { DonorIdCardPublic } from '../types/nbdc';
import { NBDC_LOGO_PATH } from '../utils/nbdcHelpers';

export const QrVerifyModal: React.FC<{
  donorCode: string;
  onClose: () => void;
}> = ({ donorCode, onClose }) => {
  const [loading, setLoading] = useState(true);
  const [card, setCard] = useState<DonorIdCardPublic | null>(null);

  useEffect(() => {
    setLoading(true);
    verifyDonorIdCard(donorCode)
      .then(setCard)
      .catch(() => setCard(null))
      .finally(() => setLoading(false));
  }, [donorCode]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <img
          src={NBDC_LOGO_PATH}
          alt="NBDC"
          className="mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
        />

        <h2 className="mt-3 text-lg font-bold text-slate-900 flex items-center justify-center gap-2">
          <QrCode className="h-5 w-5 text-red-700" />
          <span>ডিজিটাল ডোনার আইডি যাচাই</span>
        </h2>

        {loading ? (
          <p className="mt-4 text-sm text-slate-600">তথ্য যাচাই করা হচ্ছে...</p>
        ) : card && card.status === 'APPROVED' ? (
          <div className="mt-4 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-700" />
            <p className="text-sm font-bold text-emerald-900">
              যাচাইকৃত NBDC রক্তদাতা
            </p>
            <p className="text-base font-bold text-slate-900">{card.fullName}</p>
            <p className="text-xs font-mono text-slate-700">ID: {card.donorCode}</p>
            <p className="text-sm font-bold text-red-700">
              রক্তের গ্রুপ: {card.bloodGroup} · মোট দান: {card.totalDonations}
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-2 rounded-xl border border-red-200 bg-red-50 p-4">
            <ShieldAlert className="mx-auto h-8 w-8 text-red-700" />
            <p className="text-sm font-bold text-red-900">
              এই ডোনার আইডি ({donorCode}) সক্রিয় বা অনুমোদিত পাওয়া যায়নি
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
