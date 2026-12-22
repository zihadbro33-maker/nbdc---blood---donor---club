import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { DEFAULT_APK_DOWNLOAD_URL } from '../utils/nbdcHelpers';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-800 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isIOS ? (
          <Smartphone className="h-3.5 w-3.5" />
        ) : (
          <Download className="h-3.5 w-3.5" />
        )}
        <span>{compact ? 'ইনস্টল' : 'অ্যাপ ইনস্টল করুন'}</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                {isIOS ? 'আইফোন / আইপ্যাডে ইনস্টল করুন' : 'NBDC অ্যাপ ইনস্টল করুন'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="বন্ধ করুন"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside">
                <li>Safari ব্রাউজারের নিচের Share বাটনে ট্যাপ করুন।</li>
                <li>নিচে স্ক্রল করে Add to Home Screen নির্বাচন করুন।</li>
                <li>Add বাটনে ট্যাপ করে অ্যাপটি হোম স্ক্রিনে যুক্ত করুন।</li>
              </ol>
            ) : (
              <div className="space-y-3">
                <a
                  href={DEFAULT_APK_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800"
                >
                  <Download className="h-4 w-4" />
                  <span>Android APK ডাউনলোড করুন</span>
                </a>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                  <p className="text-xs font-bold text-slate-800">
                    অথবা ব্রাউজার থেকে সরাসরি ইনস্টল করুন:
                  </p>
                  <ol className="space-y-1 text-xs text-slate-600 list-decimal list-inside">
                    <li>Chrome ব্রাউজারের উপরের <strong>⋮</strong> মেনুতে ট্যাপ করুন।</li>
                    <li><strong>Install app</strong> অথবা <strong>Add to Home screen</strong> সিলেক্ট করুন।</li>
                    <li><strong>Install / Add</strong> ট্যাপ করলেই অ্যাপ চলে আসবে।</li>
                  </ol>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              বন্ধ করুন
            </button>
          </div>
        </div>
      )}
    </>
  );
};
