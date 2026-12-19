import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  HeartPulse,
  LogOut,
  Printer,
  QrCode,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import {
  getMyDonationUpdateRequests,
  submitDonationUpdateRequest,
  updateOwnDonorBasicProfile,
} from '../services/firebaseService';
import type { DonationUpdateRequest } from '../types/nbdc';
import {
  formatTelHref,
  getLocalTodayDateKey,
  getThreeMonthEligibility,
  NBDC_LOGO_PATH,
} from '../utils/nbdcHelpers';
import { AuthPage } from './AuthPage';

export const DonorProfilePage: React.FC = () => {
  const { user, donorProfile, donorLoading, refreshDonorProfile, logout, showToast } = useNBDC();
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [updateRequests, setUpdateRequests] = useState<DonationUpdateRequest[]>([]);
  const [donationDate, setDonationDate] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [submittingUpdate, setSubmittingUpdate] = useState(false);

  const [editingProfile, setEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!donorProfile) return;
    const verifyUrl = `${window.location.origin}/?verify=${encodeURIComponent(
      donorProfile.donorCode
    )}`;
    QRCode.toDataURL(verifyUrl, {
      width: 220,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [donorProfile]);

  useEffect(() => {
    if (!user?.uid) return;
    getMyDonationUpdateRequests(user.uid)
      .then(setUpdateRequests)
      .catch(() => setUpdateRequests([]));
  }, [user?.uid]);

  if (!user || !donorProfile) {
    if (donorLoading) {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          রক্তদাতার প্রোফাইল লোড হচ্ছে...
        </div>
      );
    }
    return <AuthPage />;
  }

  const eligibility = getThreeMonthEligibility(donorProfile.lastDonationDate);

  const handleSubmitHistoryUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donationDate || !location.trim()) return;
    setSubmittingUpdate(true);
    try {
      await submitDonationUpdateRequest({
        donorId: donorProfile.id,
        uid: user.uid,
        donorName: donorProfile.fullName,
        bloodGroup: donorProfile.bloodGroup,
        donationDate,
        location: location.trim(),
        notes: notes.trim(),
      });
      const latest = await getMyDonationUpdateRequests(user.uid);
      setUpdateRequests(latest);
      setDonationDate('');
      setLocation('');
      setNotes('');
      showToast(
        'অনুরোধ পাঠানো হয়েছে',
        'রক্তদানের তথ্য যাচাই ও অনুমোদনের জন্য অ্যাডমিনের কাছে পাঠানো হয়েছে।'
      );
    } catch {
      showToast('ত্রুটি', 'অনুরোধ জমা দেওয়া যায়নি।');
    } finally {
      setSubmittingUpdate(false);
    }
  };

  const handleDownloadIdCardPng = async () => {
    if (donorProfile.status !== 'APPROVED') return;
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 560;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 960, 560);

    // Header bar
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, 960, 128);

    // Border
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 956, 556);

    // Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('NESARABAD BLOOD DONOR CLUB (NBDC)', 135, 58);
    ctx.font = '20px sans-serif';
    ctx.fillStyle = '#fecaca';
    ctx.fillText('OFFICIAL VERIFIED DONOR ID CARD', 135, 94);

    // Load NBDC Logo
    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    try {
      const logoImg = await loadImg(NBDC_LOGO_PATH);
      ctx.save();
      ctx.beginPath();
      ctx.arc(72, 64, 42, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(logoImg, 30, 22, 84, 84);
      ctx.restore();
    } catch {
      // Skip logo draw if unavailable
    }

    // Body details
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(donorProfile.fullName, 48, 200);

    ctx.fillStyle = '#475569';
    ctx.font = '22px sans-serif';
    ctx.fillText(`Donor ID: ${donorProfile.donorCode}`, 48, 246);
    ctx.fillText(`Mobile: ${donorProfile.mobile}`, 48, 286);
    ctx.fillText(`Address: ${donorProfile.address.slice(0, 42)}`, 48, 326);
    ctx.fillText(
      `Total Donations: ${donorProfile.previousDonationsCount}`,
      48,
      366
    );
    ctx.fillText(`Status: APPROVED DONOR`, 48, 406);

    // Blood Group Badge
    ctx.fillStyle = '#fef2f2';
    ctx.fillRect(48, 440, 170, 74);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 440, 170, 74);
    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(donorProfile.bloodGroup, 102, 490);

    // QR Code
    if (qrDataUrl) {
      try {
        const qrImg = await loadImg(qrDataUrl);
        ctx.drawImage(qrImg, 690, 180, 210, 210);
        ctx.fillStyle = '#64748b';
        ctx.font = '16px sans-serif';
        ctx.fillText('Scan to Verify Donor ID', 705, 420);
      } catch {
        // Skip QR draw
      }
    }

    const link = document.createElement('a');
    link.download = `${donorProfile.donorCode}_ID_Card.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const statusMeta = {
    PENDING: {
      label: 'অনুমোদনের অপেক্ষায় (PENDING)',
      color: 'text-amber-800 bg-amber-50 border-amber-200',
    },
    APPROVED: {
      label: 'যাচাইকৃত ও অনুমোদিত (APPROVED)',
      color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    },
    REJECTED: {
      label: 'প্রত্যাখ্যাত (REJECTED)',
      color: 'text-red-800 bg-red-50 border-red-200',
    },
    SUSPENDED: {
      label: 'সাময়িক স্থগিত (SUSPENDED)',
      color: 'text-slate-800 bg-slate-100 border-slate-300',
    },
  }[donorProfile.status];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-700 text-2xl font-bold text-white shrink-0">
              {donorProfile.bloodGroup}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                {donorProfile.fullName}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                <span>আইডি: {donorProfile.donorCode}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={formatTelHref(donorProfile.mobile)}
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  {donorProfile.mobile}
                </a>
                <span aria-hidden="true">·</span>
                <span>মোট রক্তদান: {donorProfile.previousDonationsCount} বার</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setEditName(donorProfile.fullName);
                setEditAddress(donorProfile.address);
                setEditingProfile(!editingProfile);
              }}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>তথ্য এডিট</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>

        {editingProfile && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!editName.trim() || !editAddress.trim()) return;
              setSavingProfile(true);
              try {
                await updateOwnDonorBasicProfile(user.uid, editName, editAddress);
                await refreshDonorProfile();
                setEditingProfile(false);
                showToast('আপডেট হয়েছে', 'আপনার নাম ও ঠিকানা সংরক্ষিত হয়েছে।');
              } catch {
                showToast('ত্রুটি', 'তথ্য সংরক্ষণ করা যায়নি।');
              } finally {
                setSavingProfile(false);
              }
            }}
            className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                পূর্ণ নাম
              </label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                বর্তমান ঠিকানা
              </label>
              <input
                type="text"
                required
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-xl bg-red-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
              >
                {savingProfile ? 'সংরক্ষণ হচ্ছে...' : 'সেভ করুন'}
              </button>
            </div>
          </form>
        )}

        <div className={`mt-5 rounded-xl border p-4 text-sm font-semibold ${statusMeta.color}`}>
          অ্যাকাউন্ট অবস্থা: {statusMeta.label}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">ঠিকানা</p>
            <p className="mt-1 font-semibold text-slate-900">{donorProfile.address}</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">সর্বশেষ রক্তদানের তারিখ</p>
            <p className="mt-1 font-semibold text-slate-900 tabular-nums">
              {donorProfile.lastDonationDate || 'উল্লেখ করা হয়নি'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">৩ মাসের প্রশাসনিক ট্র্যাকিং</p>
            <p className="mt-1 font-semibold text-slate-900">{eligibility.labelBn}</p>
          </div>
        </div>
      </section>

      {/* Digital Donor ID Card (Approved Donors Only) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <QrCode className="h-5 w-5 text-red-700" />
              <span>ডিজিটাল রক্তদাতা পরিচয়পত্র (Digital ID Card)</span>
            </h2>
            <p className="text-sm text-slate-600">
              অনুমোদিত রক্তদাতাদের জন্য কিউআর কোডযুক্ত অফিশিয়াল ডিজিটাল আইডি কার্ড।
            </p>
          </div>

          {donorProfile.status === 'APPROVED' && (
            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleDownloadIdCardPng}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>ছবি (PNG) ডাউনলোড</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>PDF প্রিন্ট / সেভ</span>
              </button>
            </div>
          )}
        </div>

        {donorProfile.status !== 'APPROVED' ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3 text-sm text-amber-950">
            <Clock className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <p>
              আপনার নিবন্ধনটি অ্যাডমিন অনুমোদনের পরই ডিজিটাল রক্তদাতা আইডি কার্ড এবং কিউআর যাচাইকরণ সক্রিয় হবে।
            </p>
          </div>
        ) : (
          <div className="print-only-card mx-auto max-w-xl overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
            <div className="bg-red-700 px-6 py-4 text-white flex items-center gap-4">
              <img
                src={NBDC_LOGO_PATH}
                alt="NBDC Logo"
                className="h-14 w-14 rounded-full border-2 border-white object-cover shrink-0"
              />
              <div>
                <p className="text-xs font-medium text-red-100">
                  NESARABAD BLOOD DONOR CLUB (NBDC)
                </p>
                <h3 className="text-lg font-bold">নেছারাবাদ ব্লাড ডোনার ক্লাব</h3>
                <p className="text-xs text-red-100">স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান</p>
              </div>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold">
                  <UserCheck className="h-4 w-4" />
                  <span>যাচাইকৃত রক্তদাতা · VERIFIED DONOR</span>
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  {donorProfile.fullName}
                </h4>
                <p className="text-sm font-mono font-semibold text-slate-700">
                  ID: {donorProfile.donorCode}
                </p>
                <p className="text-sm text-slate-600">ঠিকানা: {donorProfile.address}</p>
                <div className="pt-2 flex items-center gap-4">
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-center">
                    <p className="text-[11px] text-red-700 font-semibold">রক্তের গ্রুপ</p>
                    <p className="text-xl font-bold text-red-800">
                      {donorProfile.bloodGroup}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-center">
                    <p className="text-[11px] text-slate-600 font-semibold">মোট রক্তদান</p>
                    <p className="text-xl font-bold text-slate-900 tabular-nums">
                      {donorProfile.previousDonationsCount}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center shrink-0">
                {qrDataUrl && (
                  <img
                    src={qrDataUrl}
                    alt="Donor QR Verification"
                    className="h-32 w-32 rounded-xl border border-slate-200 p-1.5"
                  />
                )}
                <span className="mt-1.5 text-[11px] text-slate-500">
                  আইডি যাচাইয়ে স্ক্যান করুন
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Request Donation History Update (Requires Admin Approval) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <HeartPulse className="h-6 w-6 text-red-700 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              রক্তদানের তথ্য আপডেটের অনুরোধ
            </h2>
            <p className="text-sm text-slate-600">
              নতুন রক্তদান করলে তারিখ ও স্থান জমা দিন। অ্যাডমিন যাচাইয়ের পর আপনার প্রোফাইল ও রক্তদানের সংখ্যা আপডেট হবে।
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmitHistoryUpdate}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              রক্তদানের তারিখ *
            </label>
            <input
              type="date"
              required
              max={getLocalTodayDateKey()}
              value={donationDate}
              onChange={(e) => setDonationDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              হাসপাতাল / স্থান *
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="হাসপাতাল বা ক্যাম্পেইনের নাম"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              মন্তব্য (ঐচ্ছিক)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="সংক্ষিপ্ত তথ্য"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={submittingUpdate}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer"
            >
              {submittingUpdate
                ? 'পাঠানো হচ্ছে...'
                : 'রক্তদানের তথ্য আপডেট অনুরোধ পাঠান'}
            </button>
          </div>
        </form>

        {updateRequests.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <h3 className="text-sm font-bold text-slate-800">আপনার পূর্ববর্তী অনুরোধসমূহ</h3>
            <div className="divide-y divide-slate-100">
              {updateRequests.map((req) => (
                <div
                  key={req.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {req.donationDate}
                    </span>
                    <span className="mx-2 text-slate-400">·</span>
                    <span className="text-slate-600">{req.location}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                    {req.status === 'APPROVED' ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    ) : req.status === 'REJECTED' ? (
                      <ShieldAlert className="h-4 w-4 text-red-700" />
                    ) : (
                      <Clock className="h-4 w-4 text-amber-600" />
                    )}
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
