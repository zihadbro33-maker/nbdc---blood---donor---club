import type {
  ActivityCategory,
  CommitteeCategory,
  DeviceInfo,
  EmergencyCategory,
  FaqTopic,
} from '../types/nbdc';

export const AUTHORIZED_OWNER_EMAIL = 'nesarabadblooddonorclub2017@gmail.com';
export const NBDC_LOGO_PATH = '/assets/aistudio/FB_IMG_1792554958316_f5c1a41e.jpg';
export const DEVELOPER_PHOTO_PATH =
  '/assets/aistudio/1797780404783_83a4240b.jpg';

export const MANDATORY_CONSENT_TEXT =
  'আমি নিশ্চিত করছি যে, উপরের দেওয়া তথ্য আমার জানামতে সঠিক। আমি স্বেচ্ছায় এই ফর্মটি পূরণ করেছি এবং জরুরি রক্তের প্রয়োজনে নেছারাবাদ ব্লাড ডোনার ক্লাবের পক্ষ থেকে আমার দেওয়া মোবাইল নম্বরে যোগাযোগ করতে পারে।';

export const FB_GROUP_URL = 'https://www.facebook.com/share/g/1FGAdmvQPX/';
export const FB_PAGE_URL = 'https://www.facebook.com/share/1FnEY8yJ7Y/';
export const DEV_WHATSAPP_URL = 'https://wa.me/8801718287691';
export const DEV_FACEBOOK_URL = 'https://www.facebook.com/share/1GqwHX7yzT/';

export const APP_VERSION_CODE = 6;
export const APP_VERSION_NAME = '1.5';
export const APP_UPDATE_DOC_ID = 'app_update_config';
export const DEFAULT_APK_DOWNLOAD_URL =
  'https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk';
export const ADMIN_APPROVAL_CALLBACK_URL =
  'https://zihadbro33-maker.github.io/nbdc---blood---donor---club/approve.html';
export const PUBLIC_APP_URL = 'https://nesarabad-blood-donor-club.web.app';

export function getPublicAppBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const origin = window.location.origin;
    const isLocalOrPreview =
      origin.includes('localhost') ||
      origin.includes('127.0.0.1') ||
      origin.includes('capacitor://') ||
      origin.includes('ionic://') ||
      origin.includes('ais-dev-') ||
      origin.includes('ais-pre-');
    if (/^https?:\/\//i.test(origin) && !isLocalOrPreview) {
      return origin;
    }
  }
  return PUBLIC_APP_URL;
}

export function safeExternalHttpUrl(raw?: string): string {
  if (!raw) return DEFAULT_APK_DOWNLOAD_URL;
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return DEFAULT_APK_DOWNLOAD_URL;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toEnglishDigits(raw: string): string {
  return raw.replace(/[০-৯]/g, (ch) => {
    const idx = BN_DIGITS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
}

export function getLocalTodayDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function normalizeBdMobile(raw: string): string {
  const digits = toEnglishDigits(raw).replace(/\D/g, '');
  if (digits.startsWith('880') && digits.length === 13) {
    return '0' + digits.slice(3);
  }
  if (digits.startsWith('88') && digits.length === 13) {
    return digits.slice(2);
  }
  return digits;
}

export function isValidBdMobile(raw: string): boolean {
  const normalized = normalizeBdMobile(raw);
  return /^01[3-9][0-9]{8}$/.test(normalized);
}

/**
 * Deterministic Firebase Auth email alias for mobile-number + password accounts.
 * Passwords are NEVER stored in Firestore — Firebase Auth hashes & manages them securely.
 */
export function mobileToAuthEmail(mobile: string): string {
  const normalized = normalizeBdMobile(mobile);
  return `donor_${normalized}@donor.nesarabad-blood-donor-club.local`;
}

export function generateDonorCode(seed?: string): string {
  const year = new Date().getFullYear();
  const rand = seed
    ? seed.replace(/[^a-zA-Z0-9]/g, '').slice(-5).toUpperCase()
    : Math.random().toString(36).substring(2, 7).toUpperCase();
  return `NBDC-${year}-${rand}`;
}

export function generateRequestCode(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `REQ-${num}`;
}

export function getThreeMonthEligibility(lastDonationDate?: string): {
  threeMonthsPassed: boolean;
  daysSinceLast: number | null;
  remainingDays: number;
  labelBn: string;
} {
  if (!lastDonationDate) {
    return {
      threeMonthsPassed: true,
      daysSinceLast: null,
      remainingDays: 0,
      labelBn: 'পূর্ববর্তী তারিখ নির্ধারিত নেই (চিকিৎসকের যাচাই সাপেক্ষে)',
    };
  }
  const dateParts = lastDonationDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const parsed = dateParts
    ? new Date(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3]))
    : new Date(lastDonationDate);
  if (Number.isNaN(parsed.getTime())) {
    return {
      threeMonthsPassed: false,
      daysSinceLast: null,
      remainingDays: 90,
      labelBn: 'অবৈধ তারিখ',
    };
  }
  const now = new Date();
  const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = todayLocal.getTime() - parsed.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const passed = days >= 90;
  return {
    threeMonthsPassed: passed,
    daysSinceLast: Math.max(0, days),
    remainingDays: passed ? 0 : Math.max(1, 90 - days),
    labelBn: passed
      ? `৩ মাস (৯০+ দিন) অতিক্রান্ত (${Math.max(0, days)} দিন আগে) — রক্তদানে প্রস্তুত`
      : `৩ মাস পূর্ণ হতে ${Math.max(1, 90 - days)} দিন বাকি (${Math.max(0, days)} দিন অতিক্রান্ত)`,
  };
}

export const BLOOD_REQUEST_APPROVED_MESSAGE =
  'আপনার রক্ত চাহিদার পোস্ট টি আমাদের এডমিন দ্বারা এপ্রুভ করা হয়েছে।\nবিঃদ্রঃ রক্ত ম্যানেজের ক্ষেত্রে আমরা শতভাগ নিশ্চয়তা দিতে পারি না। আমরা চেস্টা করছি আপনারও চেস্টা করুন। ধন্যবাদ।';

export function formatTelHref(phone: string): string {
  return `tel:${toEnglishDigits(phone).replace(/[^\d+]/g, '')}`;
}

export function getOrCreateAdminDeviceId(): string {
  if (typeof window === 'undefined') return 'server';
  const key = 'nbdc_admin_device_id';
  try {
    let existing = localStorage.getItem(key);
    if (existing && /^[a-zA-Z0-9_-]{8,80}$/.test(existing)) {
      return existing;
    }
    existing =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? `dev_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`
        : `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(key, existing);
    return existing;
  } catch {
    return `dev_${Date.now().toString(36)}`;
  }
}

function prettifyPhoneModel(rawModel: string, os: string): string {
  const clean = rawModel.replace(/\bBuild\b.*$/i, '').replace(/[;_]+/g, ' ').trim();
  if (!clean || clean.toUpperCase() === 'K') {
    if (os === 'Android') return 'Android ফোন';
    if (os === 'iOS') return 'Apple iPhone';
    if (os === 'Windows') return 'Windows কম্পিউটার';
    if (os === 'macOS') return 'Mac কম্পিউটার';
    return os || 'Unknown Device';
  }
  const upper = clean.toUpperCase();
  if (upper.startsWith('SM-') && !upper.includes('SAMSUNG')) return `Samsung ${clean}`;
  if (upper.startsWith('RMX') && !upper.includes('REALME')) return `Realme ${clean}`;
  if (upper.startsWith('CPH') && !upper.includes('OPPO')) return `OPPO ${clean}`;
  if (upper.startsWith('V2') && !upper.includes('VIVO')) return `vivo ${clean}`;
  if (/^(M20|M21|210|220|230|240)/.test(upper) && !upper.includes('REDMI') && !upper.includes('XIAOMI')) {
    return `Xiaomi/Redmi ${clean}`;
  }
  return clean;
}

function detectModelFromUserAgent(ua: string, os: string): string {
  if (/iPhone/i.test(ua)) return 'Apple iPhone';
  if (/iPad/i.test(ua)) return 'Apple iPad';
  const buildMatch = ua.match(/;\s*([^;)]+?)\s+Build\//i);
  if (buildMatch?.[1]) {
    return prettifyPhoneModel(buildMatch[1], os);
  }
  const androidMatch = ua.match(/Android\s+[\d.]+;\s*([^;)]+)/i);
  if (androidMatch?.[1] && !/wv|Mobile|en-US|en-GB/i.test(androidMatch[1])) {
    return prettifyPhoneModel(androidMatch[1], os);
  }
  return prettifyPhoneModel('', os);
}

export function collectClientDeviceInfo(): DeviceInfo {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown';
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const deviceType = /iPad|Tablet/i.test(ua)
    ? 'Tablet'
    : isMobile
      ? 'Mobile'
      : 'Desktop';

  let browser = 'Unknown Browser';
  if (ua.includes('Edg/')) browser = 'Microsoft Edge';
  else if (ua.includes('Chrome/')) browser = 'Google Chrome';
  else if (ua.includes('Firefox/')) browser = 'Mozilla Firefox';
  else if (ua.includes('Safari/') && !ua.includes('Chrome')) browser = 'Apple Safari';

  let os = 'Unknown OS';
  if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
  else if (ua.includes('Windows')) os = 'Windows';
  else if (ua.includes('Mac OS')) os = 'macOS';
  else if (ua.includes('Linux')) os = 'Linux';

  const model = detectModelFromUserAgent(ua, os);
  const screenSize =
    typeof window !== 'undefined' && window.screen
      ? `${window.screen.width}×${window.screen.height}`
      : '';
  const timezone =
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : 'Asia/Dhaka';
  const now = new Date().toISOString();

  return {
    deviceId: getOrCreateAdminDeviceId(),
    deviceType,
    model,
    browser,
    os,
    screenSize,
    loginTime: now,
    lastSeenTime: now,
    approximateSummary: `${model} · ${os} · ${browser} (${timezone})`,
  };
}

export async function collectClientDeviceInfoAsync(): Promise<DeviceInfo> {
  const base = collectClientDeviceInfo();
  try {
    const nav = navigator as Navigator & {
      userAgentData?: {
        getHighEntropyValues?: (
          hints: string[]
        ) => Promise<{ model?: string; platform?: string; platformVersion?: string }>;
      };
    };
    if (nav.userAgentData?.getHighEntropyValues) {
      const entropy = await nav.userAgentData.getHighEntropyValues([
        'model',
        'platform',
        'platformVersion',
      ]);
      const osLabel = entropy.platform
        ? `${entropy.platform}${entropy.platformVersion ? ` ${entropy.platformVersion.split('.')[0]}` : ''}`
        : base.os;
      const detectedModel = entropy.model
        ? prettifyPhoneModel(entropy.model, entropy.platform || base.os)
        : base.model || osLabel;
      const timezone =
        typeof Intl !== 'undefined'
          ? Intl.DateTimeFormat().resolvedOptions().timeZone
          : 'Asia/Dhaka';
      return {
        ...base,
        os: osLabel,
        model: detectedModel,
        approximateSummary: `${detectedModel} · ${osLabel} · ${base.browser} (${timezone})`,
      };
    }
  } catch {
    // Fallback to UA parsed info
  }
  return base;
}

export const COMMITTEE_CATEGORY_LABELS: Record<CommitteeCategory, string> = {
  CURRENT: 'বর্তমান কমিটি',
  PERMANENT: 'স্থায়ী কমিটি',
  ADVISORY: 'উপদেষ্টা মন্ডলী',
  FOUNDER: 'প্রতিষ্ঠাতা',
};

export function normalizeCommitteeCategory(raw?: string): CommitteeCategory {
  if (raw === 'FOUNDER') return 'FOUNDER';
  if (raw === 'ADVISORY') return 'ADVISORY';
  if (raw === 'PERMANENT') return 'PERMANENT';
  return 'CURRENT';
}

export const ACTIVITY_CATEGORY_LABELS: Record<ActivityCategory, string> = {
  FREE_BLOOD_GROUP_TESTING: 'বিনামূল্যে রক্তের গ্রুপ নির্ণয় ক্যাম্পেইন',
  BLOOD_DONATION_CAMPAIGN: 'স্বেচ্ছায় রক্তদান ক্যাম্পেইন',
  AWARENESS_RALLY: 'সচেতনতামূলক র‍্যালি',
  ANNUAL_TOUR: 'বার্ষিক আনন্দ ভ্রমণ',
  FLOOD_RELIEF: 'বন্যার্তদের মাঝে ত্রাণ বিতরণ',
  WINTER_CLOTHES: 'শীতবস্ত্র বিতরণ কর্মসূচি',
  HUMANITARIAN: 'মানবিক ও সামাজিক কার্যক্রম',
};

export const EMERGENCY_CATEGORY_LABELS: Record<EmergencyCategory, string> = {
  HOSPITALS: 'হাসপাতাল ও স্বাস্থ্যকেন্দ্র',
  AMBULANCE: 'অ্যাম্বুলেন্স সার্ভিস',
  FERRY: 'ফেরি ও নৌযান সেবা',
  COURIER: 'কুরিয়ার সার্ভিস',
  FIRE_SERVICE: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স',
};

export const FAQ_TOPIC_LABELS: Record<FaqTopic, string> = {
  ELIGIBILITY: 'কারা রক্তদান করতে পারবেন?',
  BENEFITS: 'রক্তদানের উপকারিতা',
  MYTHS: 'রক্তদান সম্পর্কে প্রচলিত ভুল ধারণা',
  SAFETY: 'নিরাপত্তা নির্দেশিকা',
  FAQ: 'সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর',
};

export function formatBloodRequestShareText(req: {
  requestCode: string;
  bloodGroup: string;
  patientProblem: string;
  hemoglobin?: string;
  bloodAmount: string;
  donationDate: string;
  donationTime?: string;
  donationLocation: string;
  contactNumber: string;
}): string {
  return [
    `🩸 জরুরি রক্তের প্রয়োজন (${req.requestCode})`,
    `রক্তের গ্রুপঃ ${req.bloodGroup}`,
    `রোগীর সমস্যাঃ ${req.patientProblem}`,
    `হিমোগ্লোবিনঃ ${req.hemoglobin || 'উল্লেখ নেই'}`,
    `রক্তের পরিমাণঃ ${req.bloodAmount}`,
    `রক্তদানের তারিখঃ ${req.donationDate}`,
    `রক্তদানের সময়ঃ ${req.donationTime || 'জরুরি/আলোচনা সাপেক্ষে'}`,
    `রক্তদানের স্থানঃ ${req.donationLocation}`,
    `যোগাযোগ নম্বরঃ ${req.contactNumber}`,
    '',
    '⚠️ রক্তদানের পূর্বে সকল ধরনের আর্থিক লেনদেন থেকে বিরত থাকুন।',
    '— নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)',
  ].join('\n');
}
