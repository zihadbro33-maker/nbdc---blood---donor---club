import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  increment,
  onSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { httpsCallable } from 'firebase/functions';
import { getToken, onMessage } from 'firebase/messaging';
import {
  db,
  firebaseConfig,
  functions,
  storage,
  getMessagingInstance,
  OperationType,
  handleFirestoreError,
} from '../firebase/config';
import type {
  ActivityItem,
  AdminLog,
  AdminNotification,
  AdminPermission,
  AdminUser,
  AnnouncementItem,
  AppUpdateConfig,
  BloodRequest,
  BloodRequestStatus,
  CommitteeMember,
  DeviceInfo,
  DonationUpdateRequest,
  Donor,
  DonorIdCardPublic,
  DonorStatus,
  EmergencyContact,
  FaqItem,
  NotificationEntry,
  SliderItem,
  VisitorStat,
} from '../types/nbdc';
import {
  APP_UPDATE_DOC_ID,
  APP_VERSION_CODE,
  APP_VERSION_NAME,
  BLOOD_REQUEST_APPROVED_MESSAGE,
  DEFAULT_APK_DOWNLOAD_URL,
  generateDonorCode,
  getThreeMonthEligibility,
  normalizeBdMobile,
  safeExternalHttpUrl,
} from '../utils/nbdcHelpers';

const CACHE_PREFIX = 'nbdc_cache_v1_';
const CACHE_META_PREFIX = 'nbdc_cache_ts_v1_';

export function isQuotaError(err: unknown): boolean {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    code === 'resource-exhausted' ||
    /quota\s+limit\s+exceeded|resource[-_\s]?exhausted|429/i.test(msg)
  );
}

export function readCachedList<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function writeCachedList<T>(key: string, items: T[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(items));
    localStorage.setItem(`${CACHE_META_PREFIX}${key}`, String(Date.now()));
  } catch {
    // Ignore storage quota errors
  }
}

export function readCachedObject<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${key}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeCachedObject<T>(key: string, value: T | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (value === null) {
      localStorage.removeItem(`${CACHE_PREFIX}${key}`);
    } else {
      localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(value));
    }
    localStorage.setItem(`${CACHE_META_PREFIX}${key}`, String(Date.now()));
  } catch {
    // Ignore storage errors
  }
}

export function isCacheFresh(key: string, ttlMs: number): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const ts = Number(localStorage.getItem(`${CACHE_META_PREFIX}${key}`) || 0);
    return ts > 0 && Date.now() - ts < ttlMs;
  } catch {
    return false;
  }
}

export function invalidateCollectionCache(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(`${CACHE_META_PREFIX}${key}`);
    window.dispatchEvent(new CustomEvent('nbdc:collection-changed', { detail: key }));
  } catch {
    // Ignore storage errors
  }
}

export async function fetchCollectionSmart<T>(
  collectionName: string,
  orderField: string,
  orderDir: 'asc' | 'desc',
  maxItems: number,
  ttlMs: number,
  forceRefresh = false
): Promise<{ items: T[]; fromCache: boolean; quotaExceeded: boolean; permissionDenied: boolean }> {
  const cached = readCachedList<T>(collectionName);
  if (!forceRefresh && cached.length > 0 && isCacheFresh(collectionName, ttlMs)) {
    return { items: cached, fromCache: true, quotaExceeded: false, permissionDenied: false };
  }

  try {
    const q = query(
      collection(db, collectionName),
      orderBy(orderField, orderDir),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
    writeCachedList(collectionName, items);
    return { items, fromCache: false, quotaExceeded: false, permissionDenied: false };
  } catch (error) {
    const quotaExceeded = isQuotaError(error);
    const msg = error instanceof Error ? error.message : String(error || '');
    const permissionDenied = /permission[-_\s]?denied|Missing or insufficient permissions/i.test(msg);
    console.warn(`Firestore fetch (${collectionName}):`, msg);
    return {
      items: cached,
      fromCache: true,
      quotaExceeded,
      permissionDenied,
    };
  }
}

// Subscribe to public real-time collections (kept for backwards compatibility)
export function subscribeCollection<T>(
  collectionName: string,
  orderField: string,
  orderDir: 'asc' | 'desc',
  maxItems: number,
  onData: (items: T[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, collectionName),
    orderBy(orderField, orderDir),
    limit(maxItems)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
      writeCachedList(collectionName, items);
      onData(items);
    },
    (error) => {
      console.warn(`Firestore listener (${collectionName}):`, error.message);
      if (onError) onError(error);
    }
  );
}

// Unique Daily Visitor Counter (ignores refreshes)
export async function trackUniqueDailyVisitor(): Promise<void> {
  if (typeof window === 'undefined') return;
  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;

  const sessionKey = `nbdc_visit_recorded_${dateKey}`;
  if (sessionStorage.getItem(sessionKey)) return;

  let visitorId = localStorage.getItem('nbdc_visitor_id');
  if (!visitorId || !/^[a-zA-Z0-9_-]{8,64}$/.test(visitorId)) {
    visitorId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, '')
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem('nbdc_visitor_id', visitorId);
  }

  const visitKey = `${dateKey}_${visitorId}`;
  try {
    const visitRef = doc(db, 'visitor_logs', visitKey);
    const existing = await getDoc(visitRef);
    if (!existing.exists()) {
      await setDoc(visitRef, {
        date: dateKey,
        visitedAt: new Date().toISOString(),
      });
      await setDoc(
        doc(db, 'visitor_stats', dateKey),
        {
          date: dateKey,
          count: increment(1),
        },
        { merge: true }
      );
    }
    sessionStorage.setItem(sessionKey, '1');
  } catch {
    // Non-blocking if rules/network prevent visitor telemetry
  }
}

// Check Mobile Duplicate
export async function isMobileRegistered(mobile: string): Promise<boolean> {
  const normalized = normalizeBdMobile(mobile);
  try {
    const snap = await getDoc(doc(db, 'donor_phone_index', normalized));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `donor_phone_index/${normalized}`);
  }
}

// Self-register Donor Profile
export async function createDonorProfile(params: {
  uid: string;
  fullName: string;
  mobile: string;
  bloodGroup: Donor['bloodGroup'];
  address: string;
  previousDonationsCount: number;
  lastDonationDate: string;
  consentAccepted: boolean;
  consentText: string;
}): Promise<Donor> {
  const normalized = normalizeBdMobile(params.mobile);
  const now = new Date().toISOString();
  const donorCode = generateDonorCode(params.uid);

  const donorPayload: Omit<Donor, 'id'> = {
    uid: params.uid,
    donorCode,
    fullName: params.fullName.trim(),
    mobile: normalized,
    bloodGroup: params.bloodGroup,
    address: params.address.trim(),
    previousDonationsCount: params.previousDonationsCount,
    lastDonationDate: params.lastDonationDate || '',
    status: 'APPROVED',
    approvedAt: now,
    consentAccepted: params.consentAccepted,
    consentText: params.consentText,
    registeredBy: 'SELF',
    createdAt: now,
    updatedAt: now,
  };

  try {
    await setDoc(doc(db, 'donors', params.uid), donorPayload);
    await setDoc(doc(db, 'donor_phone_index', normalized), {
      donorId: params.uid,
      uid: params.uid,
      createdAt: now,
    });
    await setDoc(doc(db, 'donor_id_cards', donorCode), {
      donorCode,
      donorId: params.uid,
      fullName: donorPayload.fullName,
      bloodGroup: donorPayload.bloodGroup,
      status: 'APPROVED',
      totalDonations: donorPayload.previousDonationsCount,
      updatedAt: now,
    });
    return { id: params.uid, ...donorPayload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `donors/${params.uid}`);
  }
}

// Get Current User's Donor Profile
export async function getDonorByUid(uid: string): Promise<Donor | null> {
  try {
    const snap = await getDoc(doc(db, 'donors', uid));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as Donor;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `donors/${uid}`);
  }
}

// Update Donor's Own Basic Name & Address (non-verified fields allowed by rules)
export async function updateOwnDonorBasicProfile(
  uid: string,
  fullName: string,
  address: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'donors', uid), {
      fullName: fullName.trim(),
      address: address.trim(),
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `donors/${uid}`);
  }
}

// Verify QR ID Card Publicly (no PII)
export async function verifyDonorIdCard(
  donorCode: string
): Promise<DonorIdCardPublic | null> {
  const clean = donorCode.trim().toUpperCase();
  if (!clean) return null;
  try {
    const snap = await getDoc(doc(db, 'donor_id_cards', clean));
    if (!snap.exists()) return null;
    return snap.data() as DonorIdCardPublic;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `donor_id_cards/${clean}`);
  }
}

// Submit Donation History Update Request
export async function submitDonationUpdateRequest(params: {
  donorId: string;
  uid: string;
  donorName: string;
  bloodGroup: Donor['bloodGroup'];
  donationDate: string;
  location: string;
  notes?: string;
}): Promise<void> {
  try {
    await addDoc(collection(db, 'donation_update_requests'), {
      ...params,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'donation_update_requests');
  }
}

export async function getMyDonationUpdateRequests(
  uid: string
): Promise<DonationUpdateRequest[]> {
  try {
    const q = query(
      collection(db, 'donation_update_requests'),
      where('uid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as DonationUpdateRequest);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'donation_update_requests');
  }
}

// Submit Blood Request
export async function submitBloodRequest(
  payload: Omit<BloodRequest, 'id' | 'status' | 'fbPublished' | 'createdAt' | 'updatedAt'>
): Promise<BloodRequest> {
  const now = new Date().toISOString();
  const data = {
    ...payload,
    status: 'PENDING' as BloodRequestStatus,
    fbPublished: false,
    createdAt: now,
    updatedAt: now,
  };
  try {
    const docRef = await addDoc(collection(db, 'blood_requests'), data);
    return { id: docRef.id, ...data };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'blood_requests');
  }
}

let cachedStorageAvailable: boolean | null = null;

async function isStorageBucketReady(): Promise<boolean> {
  if (cachedStorageAvailable !== null) return cachedStorageAvailable;
  if (!firebaseConfig.storageBucket) {
    cachedStorageAvailable = false;
    return false;
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const resp = await fetch(
      `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o`,
      { method: 'GET', signal: controller.signal }
    );
    clearTimeout(timer);
    // 404 means Storage hasn't been activated (e.g., Spark plan without Blaze)
    cachedStorageAvailable = resp.status !== 404;
  } catch {
    cachedStorageAvailable = false;
  }
  return cachedStorageAvailable;
}

function isImageFile(file: File): boolean {
  if (file.type && file.type.startsWith('image/')) return true;
  return /\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(file.name || '');
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('ছবিটি পড়া যায়নি।'));
    };
    reader.onerror = () => reject(new Error('ফাইল পড়তে সমস্যা হয়েছে।'));
    reader.readAsDataURL(file);
  });
}

async function loadImageFromFile(file: File): Promise<{ img: HTMLImageElement; cleanup: () => void }> {
  // Prefer object URL first, fall back to FileReader Data URL for Android Content URIs
  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('objectUrl failed'));
        el.src = objectUrl;
      });
      return { img, cleanup: () => URL.revokeObjectURL(objectUrl) };
    } catch {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    // Fall through to FileReader
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('ছবিটি পড়া যায়নি। অনুগ্রহ করে JPG বা PNG ছবি নির্বাচন করুন।'));
    el.src = rawDataUrl;
  });
  return { img, cleanup: () => undefined };
}

async function compressImageToDataUrl(
  file: File,
  maxDimension: number,
  maxBytes: number
): Promise<string> {
  if (!isImageFile(file)) {
    throw new Error('শুধুমাত্র ছবির ফাইল (JPG/PNG/WebP) আপলোড করা যাবে।');
  }
  const { img, cleanup } = await loadImageFromFile(file);
  try {
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;
    const scale = Math.min(1, maxDimension / Math.max(1, width, height));
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('ছবি প্রসেস করা সম্ভব হয়নি।');

    for (let pass = 0; pass < 6; pass++) {
      canvas.width = width;
      canvas.height = height;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      for (const quality of [0.82, 0.7, 0.58, 0.45, 0.34, 0.25]) {
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        if (dataUrl.length <= maxBytes) {
          return dataUrl;
        }
      }
      width = Math.max(140, Math.round(width * 0.72));
      height = Math.max(140, Math.round(height * 0.72));
    }

    const finalUrl = canvas.toDataURL('image/jpeg', 0.24);
    if (finalUrl.length > 650_000) {
      throw new Error('ছবিটি অনেক বড়। অনুগ্রহ করে ছোট আকারের ছবি নির্বাচন করুন।');
    }
    return finalUrl;
  } finally {
    cleanup();
  }
}

// Firebase Storage Image Upload (with automatic free-tier Firestore-safe compression fallback)
export async function uploadImageToStorage(
  folder: 'sliders' | 'committee' | 'activities' | 'notifications',
  file: File,
  expectedCount = 1
): Promise<{ url: string; path: string }> {
  const storageReady = await isStorageBucketReady();

  if (storageReady) {
    try {
      storage.maxUploadRetryTime = 3500;
      const safeName = (file.name || 'image.jpg').replace(/[^a-zA-Z0-9._-]/g, '_');
      const storagePath = `${folder}/${Date.now()}_${safeName}`;
      const storageRef = ref(storage, storagePath);
      const uploadTask = uploadBytes(storageRef, file, {
        contentType: file.type || 'image/jpeg',
      });
      const timeoutTask = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Storage upload timeout')), 6000)
      );
      await Promise.race([uploadTask, timeoutTask]);
      const url = await getDownloadURL(storageRef);
      return { url, path: storagePath };
    } catch {
      cachedStorageAvailable = false;
    }
  }

  const countSafe = Math.max(1, expectedCount);
  const maxDim =
    folder === 'sliders'
      ? 1080
      : folder === 'activities'
        ? countSafe > 3
          ? 640
          : 820
        : 640;
  const maxBytes =
    folder === 'activities'
      ? Math.min(180_000, Math.floor(620_000 / countSafe))
      : folder === 'sliders'
        ? 380_000
        : 220_000;
  const dataUrl = await compressImageToDataUrl(file, maxDim, maxBytes);
  return { url: dataUrl, path: '' };
}

export async function deleteStorageFile(storagePath?: string): Promise<void> {
  if (!storagePath) return;
  try {
    await deleteObject(ref(storage, storagePath));
  } catch {
    // Ignore missing object
  }
}

// FCM Token Registration
export async function registerFcmToken(uid?: string): Promise<string | null> {
  const messaging = await getMessagingInstance();
  if (!messaging || typeof Notification === 'undefined') return null;

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return null;

  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;
  if (!vapidKey) return null;

  const swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
  const token = await getToken(messaging, {
    vapidKey,
    serviceWorkerRegistration: swReg,
  });
  if (!token) return null;

  const tokenId = token.slice(0, 48).replace(/[^a-zA-Z0-9_-]/g, '_');
  await setDoc(
    doc(db, 'fcm_tokens', tokenId),
    {
      token,
      uid: uid || 'guest',
      platform: navigator.platform || 'web',
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
  return token;
}

export async function listenForegroundMessages(
  onReceive: (title: string, body: string) => void
): Promise<() => void> {
  const messaging = await getMessagingInstance();
  if (!messaging) return () => {};
  return onMessage(messaging, (payload) => {
    const title = payload.notification?.title || 'NBDC বার্তা';
    const body = payload.notification?.body || '';
    onReceive(title, body);
  });
}

export async function triggerBroadcastPushNotification(payload: {
  title: string;
  message: string;
  imageUrl?: string;
  audience: NotificationEntry['audience'];
  category: NotificationEntry['category'];
}): Promise<{ ok: boolean; sentCount?: number }> {
  try {
    const fn = httpsCallable<typeof payload, { ok: boolean; sentCount: number }>(
      functions,
      'sendAdminBroadcastNotification'
    );
    const res = await fn(payload);
    return res.data;
  } catch {
    return { ok: false };
  }
}

// ---------------- ADMIN OPERATIONS ----------------

export async function fetchAdminProfile(uid: string): Promise<AdminUser | null> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    if (!snap.exists()) return null;
    return snap.data() as AdminUser;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `admins/${uid}`);
  }
}

function mergeDeviceIntoList(
  existingDevices: DeviceInfo[] | undefined,
  incoming: DeviceInfo
): DeviceInfo[] {
  const rawList = Array.isArray(existingDevices) ? [...existingDevices] : [];
  // Strictly deduplicate by deviceId so an active session never appears twice
  const seen = new Set<string>();
  const list: DeviceInfo[] = [];
  for (const d of rawList) {
    const id = d.deviceId || 'default';
    if (!seen.has(id)) {
      seen.add(id);
      list.push(d);
    }
  }

  const targetId = incoming.deviceId || 'default';
  const idx = list.findIndex((d) => (d.deviceId || 'default') === targetId);
  const now = incoming.loginTime || new Date().toISOString();

  if (idx >= 0) {
    const prev = list[idx];
    list[idx] = {
      ...prev,
      ...incoming,
      deviceId: targetId,
      customName: prev.customName || incoming.customName || '',
      firstLoginTime: prev.firstLoginTime || prev.loginTime || now,
      lastSeenTime: now,
      approved: true,
    };
  } else {
    // Device approval gate disabled per owner request
    list.unshift({
      ...incoming,
      deviceId: targetId,
      customName: incoming.customName || '',
      firstLoginTime: now,
      lastSeenTime: now,
      approved: true,
    });
  }
  return list
    .sort((a, b) => {
      const aPending = a.approved === false ? 1 : 0;
      const bPending = b.approved === false ? 1 : 0;
      if (aPending !== bPending) return bPending - aPending;
      return (b.lastSeenTime || b.loginTime || '').localeCompare(
        a.lastSeenTime || a.loginTime || ''
      );
    })
    .slice(0, 30);
}

export function subscribeAdminProfile(
  uid: string,
  onData: (admin: AdminUser | null) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'admins', uid),
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      onData(snap.data() as AdminUser);
    },
    (error) => {
      console.warn('Admin profile listener:', error.message);
    }
  );
}

export async function approveAdminDevice(
  uid: string,
  deviceId: string
): Promise<DeviceInfo[]> {
  const refDoc = doc(db, 'admins', uid);
  const snap = await getDoc(refDoc);
  if (!snap.exists()) return [];
  const data = snap.data() as AdminUser;
  const list = Array.isArray(data.devices) ? [...data.devices] : [];
  const updated = list.map((d) =>
    d.deviceId === deviceId ? { ...d, approved: true } : d
  );
  await updateDoc(refDoc, {
    devices: updated,
    updatedAt: new Date().toISOString(),
  });
  return updated;
}

export async function upsertOwnerAdminOnLogin(params: {
  uid: string;
  email: string;
  deviceInfo: DeviceInfo;
}): Promise<AdminUser> {
  const now = new Date().toISOString();
  const refDoc = doc(db, 'admins', params.uid);
  const existing = await getDoc(refDoc);
  const allPerms: AdminPermission[] = [
    'donors',
    'requests',
    'committee',
    'activities',
    'gallery',
    'emergency',
    'notifications',
    'analytics',
    'logs',
  ];
  if (existing.exists()) {
    const current = existing.data() as AdminUser;
    const mergedDevices = mergeDeviceIntoList(current.devices, params.deviceInfo);
    await updateDoc(refDoc, {
      role: 'OWNER',
      permissions: allPerms,
      active: true,
      lastDeviceInfo: params.deviceInfo,
      devices: mergedDevices,
      updatedAt: now,
    });
    return {
      ...current,
      role: 'OWNER',
      permissions: allPerms,
      active: true,
      lastDeviceInfo: params.deviceInfo,
      devices: mergedDevices,
      updatedAt: now,
    };
  }
  const initialDevices = mergeDeviceIntoList([], params.deviceInfo);
  const newAdmin: AdminUser = {
    uid: params.uid,
    email: params.email,
    displayName: 'মূল অ্যাডমিন (Owner)',
    role: 'OWNER',
    permissions: allPerms,
    active: true,
    lastDeviceInfo: params.deviceInfo,
    devices: initialDevices,
    createdAt: now,
    updatedAt: now,
  };
  await setDoc(refDoc, newAdmin);
  return newAdmin;
}

export async function renameAdminDevice(
  uid: string,
  deviceId: string,
  customName: string
): Promise<DeviceInfo[]> {
  const refDoc = doc(db, 'admins', uid);
  const snap = await getDoc(refDoc);
  if (!snap.exists()) return [];
  const data = snap.data() as AdminUser;
  const list = Array.isArray(data.devices) ? [...data.devices] : [];
  const updated = list.map((d) =>
    d.deviceId === deviceId ? { ...d, customName: customName.trim() } : d
  );
  await updateDoc(refDoc, {
    devices: updated,
    updatedAt: new Date().toISOString(),
  });
  return updated;
}

export async function removeAdminDevice(
  uid: string,
  deviceId: string
): Promise<DeviceInfo[]> {
  const refDoc = doc(db, 'admins', uid);
  const snap = await getDoc(refDoc);
  if (!snap.exists()) return [];
  const data = snap.data() as AdminUser;
  const list = Array.isArray(data.devices) ? [...data.devices] : [];
  const updated = list.filter((d) => d.deviceId !== deviceId);
  await updateDoc(refDoc, {
    devices: updated,
    updatedAt: new Date().toISOString(),
  });
  return updated;
}

export async function updateAdminDisplayName(
  uid: string,
  displayName: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'admins', uid), {
      displayName: displayName.trim(),
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `admins/${uid}`);
  }
}

export async function recordAdminDeviceLogin(
  uid: string,
  deviceInfo: DeviceInfo
): Promise<void> {
  try {
    const refDoc = doc(db, 'admins', uid);
    const snap = await getDoc(refDoc);
    const existingDevices = snap.exists()
      ? ((snap.data() as AdminUser).devices ?? [])
      : [];
    const mergedDevices = mergeDeviceIntoList(existingDevices, deviceInfo);
    await updateDoc(refDoc, {
      lastDeviceInfo: deviceInfo,
      devices: mergedDevices,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    // Non-blocking
  }
}

export async function writeAdminLog(params: {
  adminId: string;
  adminDisplayName: string;
  action: string;
  targetId: string;
  details: string;
  deviceInfo?: string;
}): Promise<void> {
  try {
    await addDoc(collection(db, 'admin_logs'), {
      ...params,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'admin_logs');
  }
}

export async function fetchAllDonorsAdmin(): Promise<Donor[]> {
  try {
    const q = query(
      collection(db, 'donors'),
      orderBy('createdAt', 'desc'),
      limit(500)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Donor);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'donors');
  }
}

export async function adminCreateDonor(params: {
  fullName: string;
  bloodGroup: Donor['bloodGroup'];
  mobile: string;
  address: string;
  dateOfBirth: string;
  lastDonationDate: string;
  previousDonationsCount: number;
  adminUid: string;
  adminName: string;
}): Promise<Donor> {
  const normalized = normalizeBdMobile(params.mobile);
  const exists = await isMobileRegistered(normalized);
  if (exists) {
    throw new Error('এই মোবাইল নম্বর দিয়ে ইতোমধ্যে একজন রক্তদাতা নিবন্ধিত আছেন।');
  }

  const now = new Date().toISOString();
  const id = `manual_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const donorCode = generateDonorCode(id);
  const payload: Omit<Donor, 'id'> = {
    uid: id,
    donorCode,
    fullName: params.fullName.trim(),
    mobile: normalized,
    bloodGroup: params.bloodGroup,
    address: params.address.trim(),
    dateOfBirth: params.dateOfBirth,
    previousDonationsCount: params.previousDonationsCount,
    lastDonationDate: params.lastDonationDate || '',
    status: 'APPROVED',
    consentAccepted: true,
    consentText: 'অ্যাডমিন কর্তৃক সরাসরি নিবন্ধিত ও যাচাইকৃত।',
    registeredBy: 'ADMIN',
    createdAt: now,
    updatedAt: now,
    approvedBy: params.adminUid,
    approvedAt: now,
  };

  try {
    await setDoc(doc(db, 'donors', id), payload);
    await setDoc(doc(db, 'donor_phone_index', normalized), {
      donorId: id,
      uid: id,
      createdAt: now,
    });
    await setDoc(doc(db, 'donor_id_cards', donorCode), {
      donorCode,
      donorId: id,
      fullName: payload.fullName,
      bloodGroup: payload.bloodGroup,
      status: 'APPROVED',
      totalDonations: payload.previousDonationsCount,
      updatedAt: now,
    });
    await writeAdminLog({
      adminId: params.adminUid,
      adminDisplayName: params.adminName,
      action: 'MANUAL_DONOR_REGISTER',
      targetId: id,
      details: `${payload.fullName} (${payload.bloodGroup}) - ম্যানুয়াল নিবন্ধন`,
    });
    return { id, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `donors/${id}`);
  }
}

export async function adminUpdateDonorStatus(params: {
  donor: Donor;
  status: DonorStatus;
  adminUid: string;
  adminName: string;
}): Promise<void> {
  const now = new Date().toISOString();
  try {
    await updateDoc(doc(db, 'donors', params.donor.id), {
      status: params.status,
      updatedAt: now,
      ...(params.status === 'APPROVED'
        ? { approvedBy: params.adminUid, approvedAt: now }
        : {}),
    });
    await setDoc(
      doc(db, 'donor_id_cards', params.donor.donorCode),
      {
        donorCode: params.donor.donorCode,
        donorId: params.donor.id,
        fullName: params.donor.fullName,
        bloodGroup: params.donor.bloodGroup,
        status: params.status,
        totalDonations: params.donor.previousDonationsCount,
        updatedAt: now,
      },
      { merge: true }
    );
    await writeAdminLog({
      adminId: params.adminUid,
      adminDisplayName: params.adminName,
      action: `DONOR_STATUS_${params.status}`,
      targetId: params.donor.id,
      details: `${params.donor.fullName} (${params.donor.donorCode}) -> ${params.status}`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `donors/${params.donor.id}`);
  }
}

export async function adminUpdateDonorDetails(params: {
  donor: Donor;
  updates: Partial<
    Pick<
      Donor,
      | 'fullName'
      | 'bloodGroup'
      | 'address'
      | 'lastDonationDate'
      | 'previousDonationsCount'
      | 'dateOfBirth'
    >
  >;
  adminUid: string;
  adminName: string;
  actionLabel: string;
}): Promise<void> {
  const now = new Date().toISOString();
  try {
    await updateDoc(doc(db, 'donors', params.donor.id), {
      ...params.updates,
      updatedAt: now,
    });
    if (params.donor.status === 'APPROVED') {
      await setDoc(
        doc(db, 'donor_id_cards', params.donor.donorCode),
        {
          donorCode: params.donor.donorCode,
          donorId: params.donor.id,
          fullName: params.updates.fullName ?? params.donor.fullName,
          bloodGroup: params.updates.bloodGroup ?? params.donor.bloodGroup,
          status: params.donor.status,
          totalDonations:
            params.updates.previousDonationsCount ??
            params.donor.previousDonationsCount,
          updatedAt: now,
        },
        { merge: true }
      );
    }
    await writeAdminLog({
      adminId: params.adminUid,
      adminDisplayName: params.adminName,
      action: params.actionLabel,
      targetId: params.donor.id,
      details: `${params.donor.fullName} — আপডেট: ${Object.keys(params.updates).join(', ')}`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `donors/${params.donor.id}`);
  }
}

export async function fetchPendingDonationUpdates(): Promise<DonationUpdateRequest[]> {
  try {
    const q = query(
      collection(db, 'donation_update_requests'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as DonationUpdateRequest);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'donation_update_requests');
  }
}

export async function adminModerateDonationUpdate(params: {
  request: DonationUpdateRequest;
  decision: 'APPROVED' | 'REJECTED';
  adminUid: string;
  adminName: string;
}): Promise<void> {
  const now = new Date().toISOString();
  await updateDoc(doc(db, 'donation_update_requests', params.request.id), {
    status: params.decision,
    reviewedBy: params.adminUid,
    updatedAt: now,
  });

  if (params.decision === 'APPROVED') {
    const donorSnap = await getDoc(doc(db, 'donors', params.request.donorId));
    if (donorSnap.exists()) {
      const donor = { id: donorSnap.id, ...donorSnap.data() } as Donor;
      const newCount = (donor.previousDonationsCount || 0) + 1;
      await updateDoc(doc(db, 'donors', donor.id), {
        previousDonationsCount: newCount,
        lastDonationDate: params.request.donationDate,
        updatedAt: now,
      });
      await setDoc(
        doc(db, 'donor_id_cards', donor.donorCode),
        {
          totalDonations: newCount,
          updatedAt: now,
        },
        { merge: true }
      );
    }
  }

  await writeAdminLog({
    adminId: params.adminUid,
    adminDisplayName: params.adminName,
    action: `DONATION_HISTORY_${params.decision}`,
    targetId: params.request.id,
    details: `${params.request.donorName} (${params.request.donationDate}) -> ${params.decision}`,
  });
}

export async function fetchAllBloodRequestsAdmin(): Promise<BloodRequest[]> {
  try {
    const q = query(
      collection(db, 'blood_requests'),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as BloodRequest);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'blood_requests');
  }
}

export async function adminUpdateBloodRequest(params: {
  requestId: string;
  requestCode: string;
  updates: Partial<BloodRequest>;
  adminUid: string;
  adminName: string;
  action: string;
}): Promise<void> {
  try {
    await updateDoc(doc(db, 'blood_requests', params.requestId), {
      ...params.updates,
      updatedAt: new Date().toISOString(),
    });
    await writeAdminLog({
      adminId: params.adminUid,
      adminDisplayName: params.adminName,
      action: params.action,
      targetId: params.requestId,
      details: `${params.requestCode} — ${JSON.stringify(params.updates)}`,
    }).catch(() => undefined);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `blood_requests/${params.requestId}`);
  }
}

export async function notifyBloodRequestApproved(params: {
  request: BloodRequest;
  adminUid: string;
  adminName: string;
}): Promise<void> {
  const notifDocId = `req_appr_${params.request.id}`.replace(/[^a-zA-Z0-9_-]/g, '_');
  try {
    await setDoc(doc(db, 'notifications', notifDocId), {
      title: `রক্তের আবেদন অনুমোদিত হয়েছে (${params.request.bloodGroup} · ${params.request.requestCode})`,
      message: BLOOD_REQUEST_APPROVED_MESSAGE,
      audience: params.request.requesterUid && params.request.requesterUid !== 'public'
        ? 'USER'
        : 'ALL',
      targetUid: params.request.requesterUid || '',
      requestId: params.request.id,
      requestCode: params.request.requestCode,
      category: 'BLOOD_REQUEST',
      sentBy: params.adminUid,
      sentByName: params.adminName,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('Could not write approval notification:', err);
  }
}

export async function fetchAdminsList(): Promise<AdminUser[]> {
  try {
    const q = query(collection(db, 'admins'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AdminUser);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function ownerSaveSubAdmin(params: {
  uid: string;
  email: string;
  displayName: string;
  permissions: AdminPermission[];
  active: boolean;
  ownerUid: string;
  ownerName: string;
}): Promise<void> {
  const now = new Date().toISOString();
  await setDoc(
    doc(db, 'admins', params.uid),
    {
      uid: params.uid,
      email: params.email.trim().toLowerCase(),
      displayName: params.displayName.trim(),
      role: 'SUB_ADMIN',
      permissions: params.permissions,
      active: params.active,
      createdAt: now,
      updatedAt: now,
    },
    { merge: true }
  );
  await writeAdminLog({
    adminId: params.ownerUid,
    adminDisplayName: params.ownerName,
    action: 'ADMIN_ADD_OR_UPDATE',
    targetId: params.uid,
    details: `${params.email} (${params.displayName}) — পারমিশন: ${params.permissions.join(', ')}`,
  });
}

export async function ownerRevokeAdmin(params: {
  targetAdmin: AdminUser;
  ownerUid: string;
  ownerName: string;
}): Promise<void> {
  if (params.targetAdmin.role === 'OWNER') {
    throw new Error('মূল অ্যাডমিন (Owner)-কে অপসারণ করা যাবে না।');
  }
  await deleteDoc(doc(db, 'admins', params.targetAdmin.uid));
  await writeAdminLog({
    adminId: params.ownerUid,
    adminDisplayName: params.ownerName,
    action: 'ADMIN_REMOVED',
    targetId: params.targetAdmin.uid,
    details: `${params.targetAdmin.displayName} (${params.targetAdmin.email}) অ্যাডমিন ক্ষমতা প্রত্যাহার`,
  });
}

export async function fetchAdminLogs(): Promise<AdminLog[]> {
  try {
    const q = query(
      collection(db, 'admin_logs'),
      orderBy('timestamp', 'desc'),
      limit(150)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AdminLog);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admin_logs');
  }
}

export async function fetchVisitorStats(): Promise<VisitorStat[]> {
  try {
    const q = query(
      collection(db, 'visitor_stats'),
      orderBy('date', 'desc'),
      limit(90)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as VisitorStat);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'visitor_stats');
  }
}

// Generic Admin CRUD helpers for Sliders, Committee, Activities, Emergency, FAQs, Announcements, Notifications
export async function adminAddDoc(
  colName: string,
  data: Record<string, unknown>,
  logMeta: { adminId: string; adminDisplayName: string; action: string; details: string }
): Promise<string> {
  const refDoc = await addDoc(collection(db, colName), data);
  invalidateCollectionCache(colName);
  await writeAdminLog({
    adminId: logMeta.adminId,
    adminDisplayName: logMeta.adminDisplayName,
    action: logMeta.action,
    targetId: refDoc.id,
    details: logMeta.details,
  }).catch(() => undefined);
  return refDoc.id;
}

export async function adminUpdateDoc(
  colName: string,
  docId: string,
  data: Record<string, unknown>,
  logMeta: { adminId: string; adminDisplayName: string; action: string; details: string }
): Promise<void> {
  await updateDoc(doc(db, colName, docId), data);
  invalidateCollectionCache(colName);
  await writeAdminLog({
    adminId: logMeta.adminId,
    adminDisplayName: logMeta.adminDisplayName,
    action: logMeta.action,
    targetId: docId,
    details: logMeta.details,
  }).catch(() => undefined);
}

export async function adminDeleteDoc(
  colName: string,
  docId: string,
  logMeta: { adminId: string; adminDisplayName: string; action: string; details: string }
): Promise<void> {
  await deleteDoc(doc(db, colName, docId));
  invalidateCollectionCache(colName);
  await writeAdminLog({
    adminId: logMeta.adminId,
    adminDisplayName: logMeta.adminDisplayName,
    action: logMeta.action,
    targetId: docId,
    details: logMeta.details,
  }).catch(() => undefined);
}

// Fetch Private Admin Notifications (3-Month Donor Eligibility Alerts)
export async function fetchAdminNotifications(): Promise<AdminNotification[]> {
  try {
    const q = query(
      collection(db, 'admin_notifications'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as AdminNotification);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admin_notifications');
  }
}

export async function markAdminNotificationRead(alertId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'admin_notifications', alertId), { read: true });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `admin_notifications/${alertId}`
    );
  }
}

// Automatically detect APPROVED donors whose 3-month (90 days) gap completed & alert admins once per cycle
export async function checkAndNotifyThreeMonthEligibleDonors(params: {
  donors: Donor[];
  adminUid: string;
  adminName: string;
}): Promise<Donor[]> {
  const newlyEligible: Donor[] = [];
  for (const d of params.donors) {
    if (d.status !== 'APPROVED') continue;
    if (!d.lastDonationDate) continue;
    if (d.eligibilityNotifiedForDate === d.lastDonationDate) continue;

    const elig = getThreeMonthEligibility(d.lastDonationDate);
    if (elig.threeMonthsPassed) {
      newlyEligible.push(d);
    }
  }

  if (newlyEligible.length === 0) return [];

  const nowIso = new Date().toISOString();
  for (const donor of newlyEligible.slice(0, 20)) {
    const alertId = `${donor.id}_${donor.lastDonationDate}`.replace(
      /[^a-zA-Z0-9_-]/g,
      '_'
    );
    await setDoc(
      doc(db, 'admin_notifications', alertId),
      {
        type: 'THREE_MONTH_ELIGIBLE',
        donorId: donor.id,
        donorCode: donor.donorCode,
        donorName: donor.fullName,
        bloodGroup: donor.bloodGroup,
        mobile: donor.mobile,
        lastDonationDate: donor.lastDonationDate,
        title: `৩ মাস পূর্ণ: ${donor.fullName} (${donor.bloodGroup})`,
        message: `${donor.fullName} (${donor.bloodGroup}, মোবাইল: ${donor.mobile})-এর সর্বশেষ রক্তদানের (${donor.lastDonationDate}) ৩ মাস পূর্ণ হয়েছে এবং তিনি পুনরায় রক্তদানের জন্য প্রস্তুত।`,
        read: false,
        createdAt: nowIso,
      },
      { merge: true }
    );
    await updateDoc(doc(db, 'donors', donor.id), {
      eligibilityNotifiedForDate: donor.lastDonationDate,
    });
  }

  const preview = newlyEligible
    .slice(0, 3)
    .map((x) => `${x.fullName} (${x.bloodGroup})`)
    .join(', ');

  await triggerBroadcastPushNotification({
    title: `${newlyEligible.length} জন রক্তদাতার ৩ মাস পূর্ণ হয়েছে`,
    message: `${preview} — পুনরায় রক্তদানের জন্য প্রস্তুত।`,
    audience: 'ADMINS',
    category: 'ELIGIBILITY_READY',
  });

  await writeAdminLog({
    adminId: params.adminUid,
    adminDisplayName: params.adminName,
    action: 'THREE_MONTH_ELIGIBILITY_ALERT',
    targetId: newlyEligible[0].id,
    details: `${newlyEligible.length} জন রক্তদাতার ৩ মাস পূর্ণ হওয়ার এলার্ট তৈরি (${preview})`,
  });

  return newlyEligible;
}

// One-Click Official NBDC Initial Content Bootstrap (Founder + Verified Bengali FAQs)
export async function bootstrapOfficialNbdcContent(params: {
  adminUid: string;
  adminName: string;
}): Promise<{ addedCommittee: boolean; addedFaqs: boolean }> {
  const now = new Date().toISOString();
  let addedCommittee = false;
  let addedFaqs = false;

  const commSnap = await getDocs(query(collection(db, 'committee_members'), limit(1)));
  if (commSnap.empty) {
    await setDoc(doc(db, 'committee_members', 'founder_fazle_rabbi_navel'), {
      name: 'ফজলে রাব্বি নাভেল (Fazle Rabbi Navel)',
      position: 'প্রতিষ্ঠাতা (Founder)',
      category: 'FOUNDER',
      photoUrl: '',
      bloodGroup: '',
      contact: '',
      order: 1,
      active: true,
      updatedAt: now,
    });
    addedCommittee = true;
  }

  const faqSnap = await getDocs(query(collection(db, 'faqs'), limit(1)));
  if (faqSnap.empty) {
    const defaults: Array<Omit<FaqItem, 'id'>> = [
      {
        topic: 'ELIGIBILITY',
        question: 'কে কে রক্তদান করতে পারবেন?',
        answer:
          '১৮ থেকে ৬০ বছর বয়সী যেকোনো সুস্থ মানুষ, যাঁর ওজন কমপক্ষে ৫০ কেজি এবং হিমোগ্লোবিন স্বাভাবিক মাত্রায় রয়েছে, তিনি প্রতি ৩ মাস (৯০ দিন) পরপর নিরাপদে রক্তদান করতে পারবেন।',
        reviewedNote: 'চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত',
        order: 1,
      },
      {
        topic: 'BENEFITS',
        question: 'নিয়মিত রক্তদানের স্বাস্থ্য উপকারিতা কী?',
        answer:
          'রক্তদান করলে শরীরের অস্থিমজ্জা নতুন রক্তকণিকা তৈরিতে উদ্দীপ্ত হয়, অতিরিক্ত আয়রন জমা হওয়ার ঝুঁকি কমে এবং রক্তদানের পূর্বে বিনামূল্যে রক্তচাপ ও প্রাথমিক স্বাস্থ্য পরীক্ষা সম্পন্ন হয়।',
        reviewedNote: 'চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত',
        order: 2,
      },
      {
        topic: 'MYTHS',
        question: 'রক্তদান করলে কি শরীর দুর্বল হয়ে যায়?',
        answer:
          'না। একজন সুস্থ মানুষের শরীরে প্রায় ৫–৬ লিটার রক্ত থাকে এবং প্রতিবার মাত্র ৩৫০–৪৫০ মি.লি. রক্ত সংগ্রহ করা হয়। ২৪–৪৮ ঘণ্টার মধ্যেই শরীরের তরল অংশ এবং কয়েক সপ্তাহের মধ্যে রক্তকণিকা সম্পূর্ণ স্বাভাবিক হয়ে যায়।',
        reviewedNote: 'চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত',
        order: 3,
      },
      {
        topic: 'SAFETY',
        question: 'রক্তদানের আগে ও পরে কী কী সতর্কতা অবলম্বন করবেন?',
        answer:
          'রক্তদানের আগে পর্যাপ্ত পানি পান ও হালকা পুষ্টিকর খাবার গ্রহণ করুন। সম্পূর্ণ জীবাণুমুক্ত ও নতুন ডিসপোজেবল সিরিঞ্জ ব্যবহার নিশ্চিত করুন এবং রক্তদানের পর অন্তত ১৫–২০ মিনিট বিশ্রাম নিন।',
        reviewedNote: 'চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত',
        order: 4,
      },
      {
        topic: 'FAQ',
        question: 'নেছারাবাদ ব্লাড ডোনার ক্লাব কি রক্তের বিনিময়ে কোনো টাকা নেয়?',
        answer:
          'কখনোই না। নেছারাবাদ ব্লাড ডোনার ক্লাব একটি সম্পূর্ণ অরাজনৈতিক, অলাভজনক ও স্বেচ্ছাসেবী সংগঠন। রক্ত ম্যানেজ করে দেওয়ার জন্য এক পয়সাও নেওয়া হয় না। কেউ অগ্রিম টাকা চাইলে বুঝবেন সে প্রতারক।',
        reviewedNote: 'NBDC অফিশিয়াল নীতিমালা',
        order: 5,
      },
    ];
    for (let i = 0; i < defaults.length; i += 1) {
      await setDoc(doc(db, 'faqs', `nbdc_faq_${i + 1}`), defaults[i]);
    }
    addedFaqs = true;
  }

  if (addedCommittee || addedFaqs) {
    await writeAdminLog({
      adminId: params.adminUid,
      adminDisplayName: params.adminName,
      action: 'BOOTSTRAP_OFFICIAL_CONTENT',
      targetId: 'system',
      details: `অফিশিয়াল প্রাথমিক তথ্য সংযুক্ত (কমিটি: ${addedCommittee}, প্রশ্নোত্তর: ${addedFaqs})`,
    });
  }

  return { addedCommittee, addedFaqs };
}

export async function fetchAppUpdateConfigSmart(
  ttlMs = 30 * 60 * 1000,
  forceRefresh = false
): Promise<{ config: AppUpdateConfig | null; quotaExceeded: boolean }> {
  const cached = readCachedObject<AppUpdateConfig>(APP_UPDATE_DOC_ID);
  if (!forceRefresh && isCacheFresh(APP_UPDATE_DOC_ID, ttlMs)) {
    return { config: cached, quotaExceeded: false };
  }
  try {
    const snap = await getDoc(doc(db, 'announcements', APP_UPDATE_DOC_ID));
    if (!snap.exists()) {
      writeCachedObject(APP_UPDATE_DOC_ID, null);
      return { config: null, quotaExceeded: false };
    }
    const data = snap.data() as Partial<AppUpdateConfig>;
    const latestVersionCode = Number(data.latestVersionCode ?? APP_VERSION_CODE);
    const parsed: AppUpdateConfig = {
      latestVersionCode: Number.isFinite(latestVersionCode)
        ? latestVersionCode
        : APP_VERSION_CODE,
      latestVersionName: String(data.latestVersionName || APP_VERSION_NAME),
      apkUrl: safeExternalHttpUrl(data.apkUrl || DEFAULT_APK_DOWNLOAD_URL),
      forceUpdate: Boolean(data.forceUpdate),
      title: String(data.title || 'অ্যাপ আপডেট করুন'),
      message: String(
        data.message ||
          'নতুন ফিচার ও উন্নয়ন পেতে এখনই অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপ ব্যবহার করা যাবে না।'
      ),
      updatedAt: String(data.updatedAt || ''),
    };
    writeCachedObject(APP_UPDATE_DOC_ID, parsed);
    return { config: parsed, quotaExceeded: false };
  } catch (error) {
    console.warn('App update config fetch:', error instanceof Error ? error.message : String(error));
    return { config: cached, quotaExceeded: isQuotaError(error) };
  }
}

// Real-time App Force Update Config (stored in announcements/app_update_config with active: false)
export function subscribeAppUpdateConfig(
  onData: (config: AppUpdateConfig | null) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'announcements', APP_UPDATE_DOC_ID),
    (snap) => {
      if (!snap.exists()) {
        writeCachedObject(APP_UPDATE_DOC_ID, null);
        onData(null);
        return;
      }
      const data = snap.data() as Partial<AppUpdateConfig>;
      const latestVersionCode = Number(data.latestVersionCode ?? APP_VERSION_CODE);
      const parsed: AppUpdateConfig = {
        latestVersionCode: Number.isFinite(latestVersionCode)
          ? latestVersionCode
          : APP_VERSION_CODE,
        latestVersionName: String(data.latestVersionName || APP_VERSION_NAME),
        apkUrl: safeExternalHttpUrl(data.apkUrl || DEFAULT_APK_DOWNLOAD_URL),
        forceUpdate: Boolean(data.forceUpdate),
        title: String(data.title || 'অ্যাপ আপডেট করুন'),
        message: String(
          data.message ||
            'নতুন ফিচার ও উন্নয়ন পেতে এখনই অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপ ব্যবহার করা যাবে না।'
        ),
        updatedAt: String(data.updatedAt || ''),
      };
      writeCachedObject(APP_UPDATE_DOC_ID, parsed);
      onData(parsed);
    },
    (error) => {
      console.warn('App update config listener:', error.message);
      onData(readCachedObject<AppUpdateConfig>(APP_UPDATE_DOC_ID));
    }
  );
}

export async function saveAppUpdateConfig(
  config: Omit<AppUpdateConfig, 'updatedAt'>,
  logMeta?: { adminId: string; adminName: string }
): Promise<AppUpdateConfig> {
  const now = new Date().toISOString();
  const payload: AppUpdateConfig = {
    latestVersionCode: Math.max(1, Math.round(Number(config.latestVersionCode) || APP_VERSION_CODE)),
    latestVersionName: (config.latestVersionName || APP_VERSION_NAME).trim(),
    apkUrl: safeExternalHttpUrl(config.apkUrl),
    forceUpdate: Boolean(config.forceUpdate),
    title: (config.title || 'অ্যাপ আপডেট করুন').trim(),
    message: (config.message || '').trim(),
    updatedAt: now,
  };

  try {
    await setDoc(doc(db, 'announcements', APP_UPDATE_DOC_ID), {
      ...payload,
      priority: 'URGENT',
      active: false,
      kind: 'APP_UPDATE_CONFIG',
      createdAt: now,
    });
    writeCachedObject(APP_UPDATE_DOC_ID, payload);
    invalidateCollectionCache('announcements');
    if (logMeta) {
      await writeAdminLog({
        adminId: logMeta.adminId,
        adminDisplayName: logMeta.adminName,
        action: 'APP_UPDATE_CONFIG_SAVE',
        targetId: APP_UPDATE_DOC_ID,
        details: `ভার্সন v${payload.latestVersionName} (Code: ${payload.latestVersionCode}), ফোর্স আপডেট: ${payload.forceUpdate ? 'চালু' : 'বন্ধ'}`,
      }).catch(() => undefined);
    }
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `announcements/${APP_UPDATE_DOC_ID}`);
  }
}

export type {
  ActivityItem,
  AdminNotification,
  AnnouncementItem,
  AppUpdateConfig,
  CommitteeMember,
  EmergencyContact,
  FaqItem,
  NotificationEntry,
  SliderItem,
};
