import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { useNBDC } from '../context/NBDCContext';
import { submitBloodRequest } from '../services/firebaseService';
import { BLOOD_GROUPS, type BloodGroup } from '../types/nbdc';
import { generateRequestCode, isValidBdMobile } from '../utils/nbdcHelpers';

export const FindBloodPage: React.FC = () => {
  const { user, setActiveSection } = useNBDC();

  const [patientProblem, setPatientProblem] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | ''>('');
  const [hemoglobin, setHemoglobin] = useState('');
  const [bloodAmount, setBloodAmount] = useState('');
  const [donationDate, setDonationDate] = useState('');
  const [donationTime, setDonationTime] = useState('');
  const [donationLocation, setDonationLocation] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!bloodGroup) {
      setErrorMsg('অনুগ্রহ করে প্রয়োজনীয় রক্তের গ্রুপ নির্বাচন করুন।');
      return;
    }
    if (!isValidBdMobile(contactNumber)) {
      setErrorMsg('সঠিক ১১ ডিজিটের যোগাযোগ নম্বর দিন (যেমন: 017XXXXXXXX)।');
      return;
    }

    setSubmitting(true);
    try {
      const requestCode = generateRequestCode();
      await submitBloodRequest({
        requestCode,
        patientProblem: patientProblem.trim(),
        bloodGroup,
        hemoglobin: hemoglobin.trim(),
        bloodAmount: bloodAmount.trim(),
        donationDate,
        donationTime: donationTime.trim(),
        donationLocation: donationLocation.trim(),
        contactNumber: contactNumber.trim(),
        requesterUid: user?.uid || 'public',
      });
      setSubmittedCode(requestCode);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? `আবেদন জমা দিতে সমস্যা হয়েছে: ${err.message}`
          : 'আবেদন জমা দেওয়া সম্ভব হয়নি।'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleOkConfirm = () => {
    setSubmittedCode(null);
    setPatientProblem('');
    setBloodGroup('');
    setHemoglobin('');
    setBloodAmount('');
    setDonationDate('');
    setDonationTime('');
    setDonationLocation('');
    setContactNumber('');
    setActiveSection('home');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0">
            <Droplets className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              রক্তের চাহিদা ফর্ম (রক্ত খুঁজুন)
            </h1>
            <p className="text-sm text-slate-600">
              রোগীর সঠিক তথ্য দিয়ে ফর্মটি পূরণ করুন — NBDC প্রতিনিধি দ্রুত যোগাযোগ করবেন।
            </p>
          </div>
        </div>
      </div>

      {/* Anti-Financial Transaction Warning */}
      <div
        role="alert"
        className="rounded-2xl border border-red-300 bg-red-50 p-4 sm:p-5 flex items-start gap-3"
      >
        <ShieldAlert className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
        <p className="text-sm font-semibold text-red-900 leading-relaxed">
          রক্তদানের পূর্বে সকল ধরনের আর্থিক লেনদেন থেকে বিরত থাকুন। প্রকৃত রক্তদাতা কখনো টাকার বিনিময়ে রক্তদান করে না।
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 flex items-start gap-2.5">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Request Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              রোগীর সমস্যাঃ *
            </label>
            <input
              type="text"
              required
              value={patientProblem}
              onChange={(e) => setPatientProblem(e.target.value)}
              placeholder="যেমন: অপারেশন, সিজারিয়ান ডেলিভারি, থ্যালাসেমিয়া ইত্যাদি"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              রক্তের গ্রুপঃ *
            </label>
            <select
              required
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            >
              <option value="">নির্বাচন করুন</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              হিমোগ্লোবিনঃ
            </label>
            <input
              type="text"
              value={hemoglobin}
              onChange={(e) => setHemoglobin(e.target.value)}
              placeholder="যেমন: ৭.৫ g/dL (যদি জানা থাকে)"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              রক্তের পরিমাণঃ *
            </label>
            <input
              type="text"
              required
              value={bloodAmount}
              onChange={(e) => setBloodAmount(e.target.value)}
              placeholder="যেমন: ১ ব্যাগ / ২ ব্যাগ"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              রক্তদানের তারিখঃ *
            </label>
            <input
              type="date"
              required
              value={donationDate}
              onChange={(e) => setDonationDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              রক্তদানের সময়ঃ *
            </label>
            <input
              type="text"
              required
              value={donationTime}
              onChange={(e) => setDonationTime(e.target.value)}
              placeholder="যেমন: সকাল ১০টা / জরুরি আজই"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              যোগাযোগ নম্বরঃ *
            </label>
            <input
              type="tel"
              required
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-slate-800 mb-1.5">
              রক্তদানের স্থানঃ *
            </label>
            <input
              type="text"
              required
              value={donationLocation}
              onChange={(e) => setDonationLocation(e.target.value)}
              placeholder="হাসপাতাল / ক্লিনিকের নাম ও পূর্ণ ঠিকানা"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? 'আবেদন পাঠানো হচ্ছে...' : 'রক্তের আবেদন জমা দিন'}</span>
        </button>
      </form>

      {/* Submission Confirmation Modal */}
      {submittedCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-3 text-xs font-mono font-semibold text-slate-500">
              আবেদন আইডি: {submittedCode}
            </p>
            <h2 className="mt-2 text-lg font-bold text-slate-900">
              আবেদন সফলভাবে ফরোয়ার্ড হয়েছে
            </h2>
            <p className="mt-3 text-sm text-slate-700 leading-relaxed">
              ডোনারদের ব্যক্তিগত নিরাপত্তার স্বার্থে ডোনার লিস্টটি হাইড করা। আপনার রক্তের চাহিদার ফর্মটি নেছারাবাদ ব্লাড ডোনার ক্লাবের প্রতিনিধির কাছে ফরোয়ার্ড করা হয়েছে। দয়া করে অপেক্ষা করুন। ধন্যবাদ।
            </p>
            <button
              type="button"
              onClick={handleOkConfirm}
              className="mt-6 w-full min-h-[44px] rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
