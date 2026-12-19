import React, { useState } from 'react';
import { AlertCircle, ArrowUpCircle, Download, X } from 'lucide-react';
import type { AppUpdateConfig } from '../types/nbdc';
import {
  APP_VERSION_NAME,
  NBDC_LOGO_PATH,
  safeExternalHttpUrl,
} from '../utils/nbdcHelpers';

interface ForceUpdateModalProps {
  config: AppUpdateConfig;
  onDismissOptional?: () => void;
  onOpenAdmin?: () => void;
}

export const ForceUpdateModal: React.FC<ForceUpdateModalProps> = ({
  config,
  onDismissOptional,
  onOpenAdmin,
}) => {
  const [blockedHint, setBlockedHint] = useState(false);
  const downloadUrl = safeExternalHttpUrl(config.apkUrl);

  const handleBackdropTap = () => {
    if (config.forceUpdate) {
      setBlockedHint(true);
      window.setTimeout(() => setBlockedHint(false), 1800);
    } else if (onDismissOptional) {
      onDismissOptional();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      onClick={handleBackdropTap}
      role="dialog"
      aria-modal="true"
      aria-labelledby="nbdc-update-title"
    >
      <div
        className={`relative w-full max-w-md rounded-3xl border bg-white p-6 sm:p-7 shadow-2xl text-center space-y-5 transition-transform ${
          blockedHint ? 'border-red-500 scale-[1.02]' : 'border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {!config.forceUpdate && onDismissOptional && (
          <button
            type="button"
            onClick={onDismissOptional}
            aria-label="বন্ধ করুন"
            className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="mx-auto flex flex-col items-center gap-3">
          <div className="relative">
            <img
              src={NBDC_LOGO_PATH}
              alt="NBDC"
              className="h-20 w-20 rounded-full border-2 border-red-100 object-cover shadow-md"
            />
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-red-700 text-white shadow">
              <ArrowUpCircle className="h-5 w-5" />
            </div>
          </div>
          <div>
            <h2
              id="nbdc-update-title"
              className="text-xl sm:text-2xl font-extrabold text-slate-900"
            >
              {config.title || 'অ্যাপ আপডেট করুন'}
            </h2>
            <p className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 border border-red-200">
              <span>বর্তমান: v{APP_VERSION_NAME}</span>
              <span>→</span>
              <span>নতুন: v{config.latestVersionName}</span>
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
          {config.message ||
            'নতুন ফিচার ও উন্নয়ন পেতে এখনই অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপের অন্য কোনো অংশ ব্যবহার করা যাবে না।'}
        </p>

        {blockedHint && config.forceUpdate && (
          <div className="flex items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-bold text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>অ্যাপ আপডেট করুন</span>
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-red-700 px-5 py-3 text-base font-bold text-white shadow-lg shadow-red-700/25 hover:bg-red-800 active:scale-[0.99] transition"
          >
            <Download className="h-5 w-5" />
            <span>এখনই আপডেট করুন</span>
          </a>

          {!config.forceUpdate && onDismissOptional && (
            <button
              type="button"
              onClick={onDismissOptional}
              className="w-full min-h-[42px] rounded-2xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              পরে আপডেট করব
            </button>
          )}

          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="w-full py-1.5 text-[11px] font-semibold text-slate-500 hover:text-red-700 cursor-pointer"
            >
              অ্যাডমিন প্যানেল খুলুন
            </button>
          )}
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed">
          {config.forceUpdate
            ? 'ডাউনলোড শেষ হলে APK ফাইলটিতে ট্যাপ করে ইনস্টল করুন। আপডেট সম্পন্ন হলে এই মেসেজটি নিজে থেকেই চলে যাবে।'
            : 'সর্বোত্তম সেবার জন্য সর্বশেষ ভার্সন ব্যবহার করুন।'}
        </p>
      </div>
    </div>
  );
};
