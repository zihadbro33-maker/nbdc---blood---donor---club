import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Download, QrCode, Share2, X } from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import { NBDC_LOGO_PATH } from '../utils/nbdcHelpers';
import { saveCanvasAsPng } from '../utils/saveImage';

const STORAGE_KEY = 'nbdc_public_app_url';
const FALLBACK_PUBLIC_URL =
  'https://ais-pre-4kvjo7vn7igxyojpeo2wdp-695481229896.asia-northeast1.run.app';

function getDefaultAppUrl(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && /^https?:\/\//i.test(saved.trim())) {
      return saved.trim();
    }
  } catch {
    // Ignore storage access errors
  }

  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    const isLocalOrDev =
      origin.includes('localhost') ||
      origin.includes('127.0.0.1') ||
      origin.includes('capacitor://') ||
      origin.includes('ionic://') ||
      origin.includes('ais-dev-');
    if (/^https?:\/\//i.test(origin) && !isLocalOrDev) {
      return origin;
    }
  }

  return FALLBACK_PUBLIC_URL;
}

export const AppQrCard: React.FC<{ editable?: boolean }> = ({ editable = false }) => {
  const { showToast } = useNBDC();
  const [appUrl, setAppUrl] = useState<string>(getDefaultAppUrl);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [posterPreviewUrl, setPosterPreviewUrl] = useState('');

  const cleanUrl = /^https?:\/\//i.test(appUrl.trim())
    ? appUrl.trim()
    : FALLBACK_PUBLIC_URL;
  const isUnpublishedPreviewUrl = cleanUrl.includes('ais-pre-');

  useEffect(() => {
    QRCode.toDataURL(cleanUrl, {
      width: 520,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [cleanUrl]);

  const handleUrlChange = (next: string) => {
    setAppUrl(next);
    try {
      if (/^https?:\/\//i.test(next.trim())) {
        localStorage.setItem(STORAGE_KEY, next.trim());
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(cleanUrl);
      showToast('লিংক কপি হয়েছে', 'অ্যাপের হোমপেজ লিংক ক্লিপবোর্ডে কপি করা হয়েছে।');
    } catch {
      showToast('কপি করা যায়নি', 'অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  const handleShareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)',
          text: 'NBDC অ্যাপ খুলুন ও উপরের ইনস্টল বাটনে ক্লিক করে ইনস্টল করুন:',
          url: cleanUrl,
        });
        return;
      }
    } catch {
      // User dismissed or unsupported
    }
    void handleCopyLink();
  };

  const handleDownloadPoster = async () => {
    if (!qrDataUrl) return;
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1120;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // Soft backdrop
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 900, 1120);

    // Main card
    drawRoundRect(36, 36, 828, 1048, 36);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();

    // Top crimson gradient banner
    ctx.save();
    drawRoundRect(36, 36, 828, 250, 36);
    ctx.clip();
    const grad = ctx.createLinearGradient(36, 36, 864, 286);
    grad.addColorStop(0, '#7f1d1d');
    grad.addColorStop(0.55, '#b91c1c');
    grad.addColorStop(1, '#dc2626');
    ctx.fillStyle = grad;
    ctx.fillRect(36, 36, 828, 250);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(36, 276, 828, 10);
    ctx.restore();

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    // Logo
    try {
      const logoImg = await loadImg(NBDC_LOGO_PATH);
      ctx.save();
      ctx.beginPath();
      ctx.arc(450, 120, 56, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fde68a';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(450, 120, 49, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(logoImg, 401, 71, 98, 98);
      ctx.restore();
    } catch {
      // Skip logo if unavailable
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('নেছারাবাদ ব্লাড ডোনার ক্লাব', 450, 222);
    ctx.fillStyle = '#fecaca';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('NESARABAD BLOOD DONOR CLUB (NBDC)', 450, 256);

    // Instruction Heading
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('QR কোড স্ক্যান করে অ্যাপ ইনস্টল করুন', 450, 356);
    ctx.fillStyle = '#475569';
    ctx.font = '20px sans-serif';
    ctx.fillText('হোমপেজ ওপেন হলে উপরের ইনস্টল বাটনে ক্লিক করুন', 450, 394);

    // QR Code Frame
    drawRoundRect(190, 430, 520, 520, 28);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fecaca';
    ctx.stroke();

    try {
      const qrImg = await loadImg(qrDataUrl);
      ctx.drawImage(qrImg, 214, 454, 472, 472);
    } catch {
      // Ignore QR load error
    }

    // Footer text
    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান', 450, 1004);
    ctx.fillStyle = '#64748b';
    ctx.font = '16px monospace';
    ctx.fillText(cleanUrl.slice(0, 58), 450, 1044);

    const result = await saveCanvasAsPng(canvas, 'NBDC_App_QR_Code.png');
    if (result.ok) {
      if (result.method === 'gallery') {
        showToast(
          'ডাউনলোড সম্পন্ন!',
          `QR পোস্টার গ্যালারিতে সেভ হয়েছে (${result.savedPath || 'Pictures/NBDC'})।`
        );
      } else if (result.method === 'preview') {
        setPosterPreviewUrl(result.dataUrl);
        showToast('QR পোস্টার তৈরি হয়েছে', 'ছবির ওপর চেপে ধরে গ্যালারিতে সেভ করুন।');
      } else if (result.method === 'download') {
        showToast('ডাউনলোড শুরু হয়েছে', 'QR পোস্টার PNG হিসেবে সেভ হচ্ছে।');
      }
    } else {
      showToast('ত্রুটি', result.error || 'QR পোস্টার ডাউনলোড করা যায়নি।');
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
          <QrCode className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            অ্যাপের QR কোড (স্ক্যান করে ইনস্টল)
          </h3>
          <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
            এই QR কোডটি যেকোনো ফোনে স্ক্যান করলে সরাসরি NBDC অ্যাপের হোমপেজ খুলবে এবং উপরের <strong>ইনস্টল</strong> বাটনে ক্লিক করে অ্যাপটি ইনস্টল করা যাবে।
          </p>
        </div>
      </div>

      {editable && (
        <div className="space-y-1">
          <label className="block text-xs font-semibold text-slate-700">
            অ্যাপের পাবলিক হোমপেজ লিংক (QR কোডের লিংক)
          </label>
          <input
            type="url"
            value={appUrl}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm font-mono focus:border-red-600 focus:outline-none"
          />
          <p className="text-[11px] text-slate-500">
            ভবিষ্যতে নিজস্ব ডোমেইন যুক্ত করলে এখানে সেই লিংক বসালেই নতুন QR কোড তৈরি হয়ে যাবে।
          </p>
        </div>
      )}

      {isUnpublishedPreviewUrl && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 leading-relaxed">
          <strong>গুরুত্বপূর্ণ:</strong> QR কোডটি স্ক্যান করে <strong>404</strong> দেখালে বুঝবেন এই লিংকটি এখনো পাবলিশ করা হয়নি। AI Studio থেকে অ্যাপটি <strong>Publish</strong> করুন—তাহলেই এই লিংক ও QR কোড সাথে সাথে চালু হয়ে যাবে (অথবা উপরে আপনার নিজস্ব লাইভ লিংক বসান)।
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/50 via-white to-slate-50 p-5">
        <div className="rounded-2xl border-2 border-red-200 bg-white p-3 shadow-sm shrink-0">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="NBDC App Homepage QR Code"
              className="h-44 w-44 sm:h-48 sm:w-48 object-contain"
            />
          ) : (
            <div className="flex h-44 w-44 items-center justify-center text-xs text-slate-400">
              তৈরি হচ্ছে...
            </div>
          )}
        </div>

        <div className="flex-1 space-y-3 text-center sm:text-left min-w-0 w-full">
          <div>
            <p className="text-sm font-bold text-slate-900">
              নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)
            </p>
            <p className="mt-1 text-xs text-slate-600 break-all font-mono">
              {cleanUrl}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <button
              type="button"
              onClick={handleDownloadPoster}
              disabled={!qrDataUrl}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>QR পোস্টার ডাউনলোড (PNG)</span>
            </button>

            <button
              type="button"
              onClick={handleShareLink}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5 text-red-700" />
              <span>শেয়ার</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5 text-slate-600" />
              <span>লিংক কপি</span>
            </button>
          </div>
        </div>
      </div>

      {posterPreviewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-4 sm:p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                অ্যাপ QR পোস্টার (সেভ করতে চেপে ধরুন)
              </h4>
              <button
                type="button"
                onClick={() => setPosterPreviewUrl('')}
                className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={posterPreviewUrl}
              alt="NBDC App QR Poster"
              className="w-full rounded-xl border border-slate-200"
            />
            <p className="text-xs text-slate-600 text-center">
              ছবির ওপর আঙুল চেপে ধরে (Long Press) <strong>Save / Download image</strong> করুন।
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
