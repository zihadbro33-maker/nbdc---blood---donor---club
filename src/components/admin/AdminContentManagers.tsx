import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Bell,
  BookOpen,
  CalendarDays,
  Edit3,
  Image as ImageIcon,
  Megaphone,
  PhoneCall,
  Plus,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useNBDC } from '../../context/NBDCContext';
import {
  adminAddDoc,
  adminDeleteDoc,
  adminUpdateDoc,
  deleteStorageFile,
  triggerBroadcastPushNotification,
  uploadImageToStorage,
} from '../../services/firebaseService';
import type {
  ActivityCategory,
  ActivityItem,
  CommitteeCategory,
  CommitteeMember,
  EmergencyCategory,
  EmergencyContact,
  FaqItem,
  FaqTopic,
  NotificationEntry,
} from '../../types/nbdc';
import {
  ACTIVITY_CATEGORY_LABELS,
  COMMITTEE_CATEGORY_LABELS,
  EMERGENCY_CATEGORY_LABELS,
  FAQ_TOPIC_LABELS,
  formatTelHref,
  normalizeCommitteeCategory,
} from '../../utils/nbdcHelpers';

export const AdminContentManagers: React.FC<{
  tab:
    | 'sliders'
    | 'committee'
    | 'activities'
    | 'emergency'
    | 'faqs'
    | 'notifications';
}> = ({ tab }) => {
  const {
    adminUser,
    sliders,
    committee,
    activities,
    emergencyContacts,
    faqs,
    announcements,
    notifications,
    showToast,
  } = useNBDC();

  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  // File input refs so selecting the same image again always fires onChange
  const sliderInputRef = useRef<HTMLInputElement | null>(null);
  const memberInputRef = useRef<HTMLInputElement | null>(null);
  const activityInputRef = useRef<HTMLInputElement | null>(null);
  const notifInputRef = useRef<HTMLInputElement | null>(null);

  // Slider form
  const [sliderTitle, setSliderTitle] = useState('');
  const [sliderCaption, setSliderCaption] = useState('');
  const [sliderFile, setSliderFile] = useState<File | null>(null);
  const [sliderPreview, setSliderPreview] = useState('');

  // Committee form + Edit
  const [editingMember, setEditingMember] = useState<CommitteeMember | null>(null);
  const [memberName, setMemberName] = useState('');
  const [memberPosition, setMemberPosition] = useState('');
  const [memberCat, setMemberCat] = useState<CommitteeCategory>('CURRENT');
  const [memberBlood, setMemberBlood] = useState('');
  const [memberContact, setMemberContact] = useState('');
  const [memberFile, setMemberFile] = useState<File | null>(null);
  const [memberPreview, setMemberPreview] = useState('');

  // Activity form + Edit
  const [editingActivity, setEditingActivity] = useState<ActivityItem | null>(null);
  const [actTitle, setActTitle] = useState('');
  const [actCat, setActCat] = useState<ActivityCategory>('BLOOD_DONATION_CAMPAIGN');
  const [actDate, setActDate] = useState('');
  const [actDesc, setActDesc] = useState('');
  const [actFiles, setActFiles] = useState<FileList | null>(null);

  // Emergency form + Edit
  const [editingEmergency, setEditingEmergency] = useState<EmergencyContact | null>(null);
  const [emCat, setEmCat] = useState<EmergencyCategory>('HOSPITALS');
  const [emName, setEmName] = useState('');
  const [emNumber, setEmNumber] = useState('');
  const [emAddress, setEmAddress] = useState('');

  // FAQ form + Edit
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [faqTopic, setFaqTopic] = useState<FaqTopic>('FAQ');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [faqNote, setFaqNote] = useState(
    'চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত'
  );

  // Announcement & Notification form
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifAudience, setNotifAudience] =
    useState<NotificationEntry['audience']>('ALL');
  const [notifCat, setNotifCat] =
    useState<NotificationEntry['category']>('ANNOUNCEMENT');
  const [notifFile, setNotifFile] = useState<File | null>(null);
  const [notifPreview, setNotifPreview] = useState('');

  useEffect(() => {
    setFormError('');
  }, [tab]);

  useEffect(() => {
    if (!sliderFile) {
      setSliderPreview('');
      return;
    }
    const url = URL.createObjectURL(sliderFile);
    setSliderPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [sliderFile]);

  useEffect(() => {
    if (!memberFile) {
      setMemberPreview('');
      return;
    }
    const url = URL.createObjectURL(memberFile);
    setMemberPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [memberFile]);

  useEffect(() => {
    if (!notifFile) {
      setNotifPreview('');
      return;
    }
    const url = URL.createObjectURL(notifFile);
    setNotifPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [notifFile]);

  if (!adminUser) return null;

  const logMeta = (action: string, details: string) => ({
    adminId: adminUser.uid,
    adminDisplayName: adminUser.displayName,
    action,
    details,
  });

  const handleAddSlider = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!sliderTitle.trim()) {
      setFormError('অনুগ্রহ করে স্লাইডের শিরোনাম লিখুন।');
      return;
    }
    if (!sliderFile) {
      setFormError('অনুগ্রহ করে প্রথমে একটি ব্যানার ছবি নির্বাচন করুন।');
      showToast('ছবি নির্বাচন করুন', 'স্লাইডারের জন্য একটি ছবি বাছাই করুন।');
      return;
    }
    setBusy(true);
    try {
      const uploaded = await uploadImageToStorage('sliders', sliderFile, 1);
      await adminAddDoc(
        'sliders',
        {
          title: sliderTitle.trim(),
          caption: sliderCaption.trim(),
          imageUrl: uploaded.url,
          storagePath: uploaded.path,
          order: sliders.length + 1,
          active: true,
          createdAt: new Date().toISOString(),
        },
        logMeta('SLIDER_UPLOAD', `নতুন স্লাইডার: ${sliderTitle.trim()}`)
      );
      setSliderTitle('');
      setSliderCaption('');
      setSliderFile(null);
      if (sliderInputRef.current) sliderInputRef.current.value = '';
      showToast('সফল', 'হোম স্লাইডার ছবি যুক্ত হয়েছে।');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'আপলোড ব্যর্থ হয়েছে।';
      setFormError(msg);
      showToast('আপলোড ত্রুটি', msg);
    } finally {
      setBusy(false);
    }
  };

  const resetCommitteeForm = () => {
    setEditingMember(null);
    setMemberName('');
    setMemberPosition('');
    setMemberCat('CURRENT');
    setMemberBlood('');
    setMemberContact('');
    setMemberFile(null);
    if (memberInputRef.current) memberInputRef.current.value = '';
  };

  const handleSaveCommittee = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!memberName.trim() || !memberPosition.trim()) {
      setFormError('সদস্যের নাম এবং পদবি অবশ্যই পূরণ করুন।');
      return;
    }
    setBusy(true);
    try {
      let photoUrl = editingMember?.photoUrl || '';
      if (memberFile) {
        const up = await uploadImageToStorage('committee', memberFile, 1);
        photoUrl = up.url;
      }
      const payload = {
        name: memberName.trim(),
        position: memberPosition.trim(),
        category: memberCat,
        photoUrl,
        bloodGroup: memberBlood.trim(),
        contact: memberContact.trim(),
        updatedAt: new Date().toISOString(),
      };
      if (editingMember) {
        await adminUpdateDoc(
          'committee_members',
          editingMember.id,
          payload,
          logMeta('COMMITTEE_EDIT', `${payload.name} (${payload.position})`)
        );
        showToast('আপডেট হয়েছে', 'কমিটি সদস্যের তথ্য আপডেট করা হয়েছে।');
      } else {
        await adminAddDoc(
          'committee_members',
          {
            ...payload,
            order: committee.length + 1,
            active: true,
          },
          logMeta('COMMITTEE_ADD', `${payload.name} (${payload.position})`)
        );
        showToast('সফল', 'কমিটি সদস্য যুক্ত করা হয়েছে।');
      }
      resetCommitteeForm();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'সংরক্ষণ ব্যর্থ হয়েছে।';
      setFormError(msg);
      showToast('ত্রুটি', msg);
    } finally {
      setBusy(false);
    }
  };

  const resetActivityForm = () => {
    setEditingActivity(null);
    setActTitle('');
    setActCat('BLOOD_DONATION_CAMPAIGN');
    setActDate('');
    setActDesc('');
    setActFiles(null);
    if (activityInputRef.current) activityInputRef.current.value = '';
  };

  const handleSaveActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!actTitle.trim() || !actDate || !actDesc.trim()) {
      setFormError('শিরোনাম, তারিখ এবং বিবরণ পূরণ করুন।');
      return;
    }
    setBusy(true);
    try {
      const uploadedUrls: string[] = [];
      if (actFiles && actFiles.length > 0) {
        const selectedList = Array.from(actFiles).slice(0, 6);
        const existingCount = editingActivity?.images?.length || 0;
        const budgetCount = Math.max(1, existingCount + selectedList.length);
        for (const file of selectedList) {
          const up = await uploadImageToStorage('activities', file, budgetCount);
          uploadedUrls.push(up.url);
        }
      }
      const now = new Date().toISOString();
      if (editingActivity) {
        const mergedImages = [...(editingActivity.images || []), ...uploadedUrls];
        await adminUpdateDoc(
          'activities',
          editingActivity.id,
          {
            title: actTitle.trim(),
            category: actCat,
            description: actDesc.trim(),
            date: actDate,
            images: mergedImages,
            updatedAt: now,
          },
          logMeta('ACTIVITY_EDIT', actTitle.trim())
        );
        showToast('আপডেট হয়েছে', 'কার্যক্রম আপডেট করা হয়েছে।');
      } else {
        await adminAddDoc(
          'activities',
          {
            title: actTitle.trim(),
            category: actCat,
            description: actDesc.trim(),
            date: actDate,
            images: uploadedUrls,
            createdAt: now,
            updatedAt: now,
          },
          logMeta('ACTIVITY_ADD', `${actTitle.trim()} (${uploadedUrls.length} ছবি)`)
        );
        showToast('সফল', 'কার্যক্রম ও গ্যালারি ছবি প্রকাশিত হয়েছে।');
      }
      resetActivityForm();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'আপলোড ব্যর্থ হয়েছে।';
      setFormError(msg);
      showToast('ত্রুটি', msg);
    } finally {
      setBusy(false);
    }
  };

  const resetEmergencyForm = () => {
    setEditingEmergency(null);
    setEmCat('HOSPITALS');
    setEmName('');
    setEmNumber('');
    setEmAddress('');
  };

  const handleSaveEmergency = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emName.trim() || !emNumber.trim() || !emAddress.trim()) return;
    setBusy(true);
    try {
      const payload = {
        category: emCat,
        organizationName: emName.trim(),
        contactNumber: emNumber.trim(),
        address: emAddress.trim(),
        verified: true,
        updatedAt: new Date().toISOString(),
      };
      if (editingEmergency) {
        await adminUpdateDoc(
          'emergency_contacts',
          editingEmergency.id,
          payload,
          logMeta('EMERGENCY_EDIT', `${payload.organizationName} (${payload.contactNumber})`)
        );
        showToast('আপডেট হয়েছে', 'জরুরি যোগাযোগ আপডেট করা হয়েছে।');
      } else {
        await adminAddDoc(
          'emergency_contacts',
          { ...payload, order: emergencyContacts.length + 1 },
          logMeta('EMERGENCY_ADD', `${payload.organizationName} (${payload.contactNumber})`)
        );
        showToast('সফল', 'যাচাইকৃত জরুরি যোগাযোগ যুক্ত হয়েছে।');
      }
      resetEmergencyForm();
    } catch (err) {
      showToast('ত্রুটি', err instanceof Error ? err.message : 'সংরক্ষণ ব্যর্থ');
    } finally {
      setBusy(false);
    }
  };

  const resetFaqForm = () => {
    setEditingFaq(null);
    setFaqTopic('FAQ');
    setFaqQuestion('');
    setFaqAnswer('');
    setFaqNote('চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত');
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim() || !faqAnswer.trim()) return;
    setBusy(true);
    try {
      const payload = {
        topic: faqTopic,
        question: faqQuestion.trim(),
        answer: faqAnswer.trim(),
        reviewedNote: faqNote.trim(),
      };
      if (editingFaq) {
        await adminUpdateDoc(
          'faqs',
          editingFaq.id,
          payload,
          logMeta('FAQ_EDIT', faqQuestion.trim())
        );
        showToast('আপডেট হয়েছে', 'প্রশ্নোত্তর/ব্লগ আপডেট করা হয়েছে।');
      } else {
        await adminAddDoc(
          'faqs',
          { ...payload, order: faqs.length + 1 },
          logMeta('FAQ_ADD', faqQuestion.trim())
        );
        showToast('সফল', 'নতুন প্রশ্নোত্তর/ব্লগ যুক্ত হয়েছে।');
      }
      resetFaqForm();
    } catch (err) {
      showToast('ত্রুটি', err instanceof Error ? err.message : 'সংরক্ষণ ব্যর্থ');
    } finally {
      setBusy(false);
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) return;
    setBusy(true);
    try {
      await adminAddDoc(
        'announcements',
        {
          title: annTitle.trim(),
          message: annMessage.trim(),
          priority: 'URGENT',
          active: true,
          createdAt: new Date().toISOString(),
        },
        logMeta('ANNOUNCEMENT_PUBLISH', annTitle.trim())
      );
      setAnnTitle('');
      setAnnMessage('');
      showToast('সফল', 'পাবলিক ঘোষণা প্রকাশিত হয়েছে।');
    } catch (err) {
      showToast('ত্রুটি', err instanceof Error ? err.message : 'ব্যর্থ');
    } finally {
      setBusy(false);
    }
  };

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!notifTitle.trim() || !notifMessage.trim()) return;
    setBusy(true);
    try {
      let imageUrl = '';
      if (notifFile) {
        const up = await uploadImageToStorage('notifications', notifFile, 1);
        imageUrl = up.url;
      }
      await adminAddDoc(
        'notifications',
        {
          title: notifTitle.trim(),
          message: notifMessage.trim(),
          imageUrl,
          audience: notifAudience,
          category: notifCat,
          sentBy: adminUser.uid,
          sentByName: adminUser.displayName,
          createdAt: new Date().toISOString(),
        },
        logMeta('NOTIFICATION_SENT', `${notifTitle.trim()} (${notifAudience})`)
      );
      const pushResult = await triggerBroadcastPushNotification({
        title: notifTitle.trim(),
        message: notifMessage.trim(),
        imageUrl,
        audience: notifAudience,
        category: notifCat,
      });
      setNotifTitle('');
      setNotifMessage('');
      setNotifFile(null);
      if (notifInputRef.current) notifInputRef.current.value = '';
      showToast(
        'সফল',
        pushResult.ok
          ? `নোটিফিকেশন সংরক্ষিত ও ${pushResult.sentCount ?? 0}টি ডিভাইসে FCM পুশ পাঠানো হয়েছে।`
          : 'নোটিফিকেশন সফলভাবে প্রকাশিত ও ইতিহাসে সংরক্ষিত হয়েছে।'
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'পাঠানো যায়নি';
      setFormError(msg);
      showToast('ত্রুটি', msg);
    } finally {
      setBusy(false);
    }
  };

  if (tab === 'sliders') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleAddSlider}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-red-700" />
            <span>নতুন হোম স্লাইডার ছবি আপলোড</span>
          </h3>
          {formError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
              <AlertCircle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={sliderTitle}
              onChange={(e) => setSliderTitle(e.target.value)}
              placeholder="স্লাইড শিরোনাম"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              value={sliderCaption}
              onChange={(e) => setSliderCaption(e.target.value)}
              placeholder="সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
              <label className="relative inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-700 cursor-pointer hover:bg-slate-50">
                <Upload className="h-4 w-4 text-red-700" />
                <span>
                  {sliderFile
                    ? sliderFile.name
                    : 'ব্যানার ছবি নির্বাচন করুন (JPG/PNG/WebP)'}
                </span>
                <input
                  ref={sliderInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    setFormError('');
                    setSliderFile(e.target.files?.[0] || null);
                  }}
                />
              </label>
              {sliderPreview && (
                <img
                  src={sliderPreview}
                  alt="Preview"
                  className="h-14 w-24 rounded-lg border border-slate-200 object-cover"
                />
              )}
            </div>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{busy ? 'আপলোড হচ্ছে...' : 'স্লাইডার যুক্ত করুন'}</span>
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sliders.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
            >
              <img src={s.imageUrl} alt={s.title} className="h-40 w-full object-cover" />
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{s.title}</p>
                  <p className="text-xs text-slate-500 truncate">{s.caption}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      adminUpdateDoc(
                        'sliders',
                        s.id,
                        { active: !s.active },
                        logMeta('SLIDER_TOGGLE', `${s.title} -> ${!s.active}`)
                      )
                    }
                    className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-700 cursor-pointer"
                  >
                    {s.active ? 'সক্রিয়' : 'বন্ধ'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteStorageFile(s.storagePath);
                      await adminDeleteDoc(
                        'sliders',
                        s.id,
                        logMeta('SLIDER_DELETE', s.title)
                      );
                    }}
                    className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'committee') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveCommittee}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Users className="h-5 w-5 text-red-700" />
              <span>
                {editingMember
                  ? `কমিটি সদস্য সম্পাদনা — ${editingMember.name}`
                  : 'কমিটি সদস্য যুক্ত করুন'}
              </span>
            </h3>
            {editingMember && (
              <button
                type="button"
                onClick={resetCommitteeForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>বাতিল</span>
              </button>
            )}
          </div>
          {formError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
              <AlertCircle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              placeholder="সদস্যের নাম"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={memberPosition}
              onChange={(e) => setMemberPosition(e.target.value)}
              placeholder="পদবি (যেমন: সভাপতি)"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <select
              value={memberCat}
              onChange={(e) => setMemberCat(e.target.value as CommitteeCategory)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              {(Object.keys(COMMITTEE_CATEGORY_LABELS) as CommitteeCategory[]).map(
                (cat) => (
                  <option key={cat} value={cat}>
                    {COMMITTEE_CATEGORY_LABELS[cat]}
                  </option>
                )
              )}
            </select>
            <input
              type="text"
              value={memberBlood}
              onChange={(e) => setMemberBlood(e.target.value)}
              placeholder="রক্তের গ্রুপ (ঐচ্ছিক)"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              value={memberContact}
              onChange={(e) => setMemberContact(e.target.value)}
              placeholder="যোগাযোগ নম্বর (ঐচ্ছিক)"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <div className="flex items-center gap-2">
              <label className="relative flex-1 inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs text-slate-700 cursor-pointer hover:bg-slate-50">
                <Upload className="h-4 w-4 text-red-700 shrink-0" />
                <span className="truncate">
                  {memberFile ? memberFile.name : 'প্রোফাইল ছবি (ঐচ্ছিক)'}
                </span>
                <input
                  ref={memberInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    setFormError('');
                    setMemberFile(e.target.files?.[0] || null);
                  }}
                />
              </label>
              {(memberPreview || editingMember?.photoUrl) && (
                <img
                  src={memberPreview || editingMember?.photoUrl}
                  alt="Member Preview"
                  className="h-10 w-10 rounded-full border border-slate-200 object-cover shrink-0"
                />
              )}
            </div>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>
              {busy
                ? 'সংরক্ষণ হচ্ছে...'
                : editingMember
                  ? 'পরিবর্তন সেভ করুন'
                  : 'সদস্য যুক্ত করুন'}
            </span>
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {committee.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs text-slate-500">
                  {COMMITTEE_CATEGORY_LABELS[normalizeCommitteeCategory(m.category)]}
                </p>
                <p className="text-sm font-bold text-slate-900 truncate">{m.name}</p>
                <p className="text-xs text-red-700 truncate">{m.position}</p>
                {m.contact && (
                  <a
                    href={formatTelHref(m.contact)}
                    className="mt-0.5 inline-block text-xs font-semibold text-emerald-700 hover:underline tabular-nums"
                  >
                    {m.contact}
                  </a>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingMember(m);
                    setMemberName(m.name);
                    setMemberPosition(m.position);
                    setMemberCat(normalizeCommitteeCategory(m.category));
                    setMemberBlood(m.bloodGroup || '');
                    setMemberContact(m.contact || '');
                  }}
                  className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                  title="সম্পাদনা"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    adminDeleteDoc(
                      'committee_members',
                      m.id,
                      logMeta('COMMITTEE_DELETE', m.name)
                    )
                  }
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'activities') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveActivity}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-red-700" />
              <span>
                {editingActivity
                  ? `কার্যক্রম সম্পাদনা — ${editingActivity.title}`
                  : 'নতুন কার্যক্রম ও গ্যালারি পোস্ট করুন'}
              </span>
            </h3>
            {editingActivity && (
              <button
                type="button"
                onClick={resetActivityForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>বাতিল</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={actTitle}
              onChange={(e) => setActTitle(e.target.value)}
              placeholder="কার্যক্রমের শিরোনাম"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <select
              value={actCat}
              onChange={(e) => setActCat(e.target.value as ActivityCategory)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              {(Object.keys(ACTIVITY_CATEGORY_LABELS) as ActivityCategory[]).map(
                (cat) => (
                  <option key={cat} value={cat}>
                    {ACTIVITY_CATEGORY_LABELS[cat]}
                  </option>
                )
              )}
            </select>
            <input
              type="date"
              required
              value={actDate}
              onChange={(e) => setActDate(e.target.value)}
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <textarea
              required
              rows={3}
              value={actDesc}
              onChange={(e) => setActDesc(e.target.value)}
              placeholder="কার্যক্রমের বিস্তারিত বিবরণ..."
              className="sm:col-span-3 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <label className="relative sm:col-span-3 inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-700 cursor-pointer hover:bg-slate-50">
              <Upload className="h-4 w-4 text-red-700" />
              <span>
                {actFiles && actFiles.length > 0
                  ? `${actFiles.length}টি নতুন ছবি নির্বাচিত`
                  : 'একাধিক ছবি নির্বাচন করুন (সর্বোচ্চ ৬টি একসাথে)'}
              </span>
              <input
                ref={activityInputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  setFormError('');
                  setActFiles(e.target.files);
                }}
              />
            </label>
          </div>
          {formError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
              <AlertCircle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>
              {busy
                ? 'আপলোড হচ্ছে...'
                : editingActivity
                  ? 'পরিবর্তন সেভ করুন'
                  : 'কার্যক্রম প্রকাশ করুন'}
            </span>
          </button>
        </form>

        <div className="space-y-3">
          {activities.map((a) => (
            <div
              key={a.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {ACTIVITY_CATEGORY_LABELS[a.category]} · {a.date} · {a.images?.length || 0} ছবি
                </p>
                <p className="text-sm font-bold text-slate-900">{a.title}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setEditingActivity(a);
                    setActTitle(a.title);
                    setActCat(a.category);
                    setActDate(a.date);
                    setActDesc(a.description);
                  }}
                  className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                  title="সম্পাদনা"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    adminDeleteDoc(
                      'activities',
                      a.id,
                      logMeta('ACTIVITY_DELETE', a.title)
                    )
                  }
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'emergency') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveEmergency}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <PhoneCall className="h-5 w-5 text-red-700" />
              <span>
                {editingEmergency
                  ? `জরুরি নম্বর সম্পাদনা — ${editingEmergency.organizationName}`
                  : 'যাচাইকৃত জরুরি যোগাযোগ যুক্ত করুন (নেছারাবাদ/স্বরূপকাঠি)'}
              </span>
            </h3>
            {editingEmergency && (
              <button
                type="button"
                onClick={resetEmergencyForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>বাতিল</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={emCat}
              onChange={(e) => setEmCat(e.target.value as EmergencyCategory)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              {(Object.keys(EMERGENCY_CATEGORY_LABELS) as EmergencyCategory[]).map(
                (cat) => (
                  <option key={cat} value={cat}>
                    {EMERGENCY_CATEGORY_LABELS[cat]}
                  </option>
                )
              )}
            </select>
            <input
              type="text"
              required
              value={emName}
              onChange={(e) => setEmName(e.target.value)}
              placeholder="প্রতিষ্ঠানের নাম"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={emNumber}
              onChange={(e) => setEmNumber(e.target.value)}
              placeholder="যাচাইকৃত ফোন নম্বর"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm tabular-nums"
            />
            <input
              type="text"
              required
              value={emAddress}
              onChange={(e) => setEmAddress(e.target.value)}
              placeholder="ঠিকানা"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>
              {busy
                ? 'যুক্ত হচ্ছে...'
                : editingEmergency
                  ? 'পরিবর্তন সেভ করুন'
                  : 'জরুরি নম্বর যুক্ত করুন'}
            </span>
          </button>
        </form>

        <div className="space-y-3">
          {emergencyContacts.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {EMERGENCY_CATEGORY_LABELS[c.category]} · {c.address}
                </p>
                <p className="text-sm font-bold text-slate-900">
                  {c.organizationName} — {c.contactNumber}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setEditingEmergency(c);
                    setEmCat(c.category);
                    setEmName(c.organizationName);
                    setEmNumber(c.contactNumber);
                    setEmAddress(c.address);
                  }}
                  className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    adminDeleteDoc(
                      'emergency_contacts',
                      c.id,
                      logMeta('EMERGENCY_DELETE', c.organizationName)
                    )
                  }
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'faqs') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveFaq}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-emerald-700" />
              <span>
                {editingFaq
                  ? 'প্রশ্নোত্তর / ব্লগ সম্পাদনা'
                  : 'রক্তদান বিষয়ক প্রশ্নোত্তর ও ব্লগ যুক্ত করুন'}
              </span>
            </h3>
            {editingFaq && (
              <button
                type="button"
                onClick={resetFaqForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>বাতিল</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={faqTopic}
              onChange={(e) => setFaqTopic(e.target.value as FaqTopic)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
            >
              {(Object.keys(FAQ_TOPIC_LABELS) as FaqTopic[]).map((t) => (
                <option key={t} value={t}>
                  {FAQ_TOPIC_LABELS[t]}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={faqNote}
              onChange={(e) => setFaqNote(e.target.value)}
              placeholder="স্বাস্থ্য পর্যালোচনা নোট"
              className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={faqQuestion}
              onChange={(e) => setFaqQuestion(e.target.value)}
              placeholder="প্রশ্ন বা শিরোনাম"
              className="sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <textarea
              required
              rows={4}
              value={faqAnswer}
              onChange={(e) => setFaqAnswer(e.target.value)}
              placeholder="বিস্তারিত উত্তর বা শিক্ষামূলক তথ্য..."
              className="sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{editingFaq ? 'আপডেট সেভ করুন' : 'প্রশ্নোত্তর যুক্ত করুন'}</span>
          </button>
        </form>

        <div className="space-y-3">
          {faqs.map((f) => (
            <div
              key={f.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-slate-500">{FAQ_TOPIC_LABELS[f.topic]}</p>
                <p className="text-sm font-bold text-slate-900">{f.question}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setEditingFaq(f);
                    setFaqTopic(f.topic);
                    setFaqQuestion(f.question);
                    setFaqAnswer(f.answer);
                    setFaqNote(f.reviewedNote || '');
                  }}
                  className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    adminDeleteDoc('faqs', f.id, logMeta('FAQ_DELETE', f.question))
                  }
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Urgent Announcement */}
      <form
        onSubmit={handleAddAnnouncement}
        className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
      >
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-amber-600" />
          <span>হোমপেজ জরুরি ঘোষণা প্রকাশ করুন</span>
        </h3>
        <input
          type="text"
          required
          value={annTitle}
          onChange={(e) => setAnnTitle(e.target.value)}
          placeholder="ঘোষণার শিরোনাম"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
        />
        <textarea
          required
          rows={2}
          value={annMessage}
          onChange={(e) => setAnnMessage(e.target.value)}
          placeholder="ঘোষণার বিস্তারিত..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-amber-600 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-700 cursor-pointer"
        >
          ঘোষণা প্রকাশ করুন
        </button>

        {announcements.length > 0 && (
          <div className="pt-3 border-t border-slate-100 space-y-2">
            {announcements.map((a) => (
              <div key={a.id} className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-800">{a.title}</span>
                <button
                  type="button"
                  onClick={() =>
                    adminDeleteDoc(
                      'announcements',
                      a.id,
                      logMeta('ANNOUNCEMENT_DELETE', a.title)
                    )
                  }
                  className="text-xs text-red-700 hover:underline cursor-pointer"
                >
                  মুছুন
                </button>
              </div>
            ))}
          </div>
        )}
      </form>

      {/* Push Notification Composer */}
      <form
        onSubmit={handleSendNotification}
        className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
      >
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Bell className="h-5 w-5 text-red-700" />
          <span>কাস্টম নোটিফিকেশন পাঠান (FCM & History)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={notifTitle}
            onChange={(e) => setNotifTitle(e.target.value)}
            placeholder="নোটিফিকেশন শিরোনাম"
            className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
          <select
            value={notifAudience}
            onChange={(e) =>
              setNotifAudience(e.target.value as NotificationEntry['audience'])
            }
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
          >
            <option value="ALL">সকল ব্যবহারকারী</option>
            <option value="APPROVED_DONORS">শুধু অনুমোদিত রক্তদাতা</option>
            <option value="ADMINS">শুধু অ্যাডমিনবৃন্দ</option>
          </select>
          <select
            value={notifCat}
            onChange={(e) =>
              setNotifCat(e.target.value as NotificationEntry['category'])
            }
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
          >
            <option value="ANNOUNCEMENT">গুরুত্বপূর্ণ ঘোষণা</option>
            <option value="BLOOD_REQUEST">নতুন রক্তের আবেদন</option>
            <option value="DONOR_APPROVAL">রক্তদাতা অনুমোদন</option>
            <option value="CAMPAIGN">রক্তদান ক্যাম্পেইন</option>
            <option value="EMERGENCY">জরুরি আপডেট</option>
          </select>
          <div className="flex items-center gap-2">
            <label className="relative flex-1 inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs text-slate-700 cursor-pointer hover:bg-slate-50">
              <Upload className="h-4 w-4 text-red-700 shrink-0" />
              <span className="truncate">
                {notifFile ? notifFile.name : 'ঐচ্ছিক ছবি যুক্ত করুন'}
              </span>
              <input
                ref={notifInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  setFormError('');
                  setNotifFile(e.target.files?.[0] || null);
                }}
              />
            </label>
            {notifPreview && (
              <img
                src={notifPreview}
                alt="Notification Preview"
                className="h-10 w-10 rounded-lg border border-slate-200 object-cover shrink-0"
              />
            )}
          </div>
          <textarea
            required
            rows={3}
            value={notifMessage}
            onChange={(e) => setNotifMessage(e.target.value)}
            placeholder="নোটিফিকেশন বার্তা..."
            className="sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer"
        >
          {busy ? 'পাঠানো হচ্ছে...' : 'এখনই পাঠান (Send Now)'}
        </button>

        {notifications.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <h4 className="text-sm font-bold text-slate-800">প্রেরিত নোটিফিকেশন ইতিহাস</h4>
            {notifications.map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{n.title}</span>
                  <span className="text-xs text-slate-500">
                    {n.sentByName} · {n.audience}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{n.message}</p>
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};
