import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  auth,
  type ConnectionCheckResult,
} from '../firebase/config';
import {
  fetchAdminProfile,
  fetchAppUpdateConfigSmart,
  fetchCollectionSmart,
  getDonorByUid,
  listenForegroundMessages,
  readCachedList,
  readCachedObject,
  removeAdminDevice,
  subscribeAdminProfile,
  trackUniqueDailyVisitor,
  upsertOwnerAdminOnLogin,
} from '../services/firebaseService';
import type {
  ActivityItem,
  AdminUser,
  AnnouncementItem,
  AppUpdateConfig,
  CommitteeMember,
  Donor,
  EmergencyContact,
  FaqItem,
  NotificationEntry,
  PublicNavSection,
  SliderItem,
} from '../types/nbdc';
import {
  APP_UPDATE_DOC_ID,
  AUTHORIZED_OWNER_EMAIL,
  collectClientDeviceInfoAsync,
  getOrCreateAdminDeviceId,
} from '../utils/nbdcHelpers';

interface NBDCContextValue {
  authReady: boolean;
  user: User | null;
  refreshCurrentUser: () => Promise<void>;
  donorProfile: Donor | null;
  donorLoading: boolean;
  refreshDonorProfile: () => Promise<void>;
  adminUser: AdminUser | null;
  adminOtpToken: string | null;
  setAdminOtpToken: (token: string | null) => void;
  setAdminUser: React.Dispatch<React.SetStateAction<AdminUser | null>>;
  isAuthorizedAdmin: boolean;
  logout: () => Promise<void>;

  activeSection: PublicNavSection;
  setActiveSection: (section: PublicNavSection) => void;
  adminMode: boolean;
  setAdminMode: (val: boolean) => void;

  connectionStatus: ConnectionCheckResult | null;
  sliders: SliderItem[];
  committee: CommitteeMember[];
  activities: ActivityItem[];
  emergencyContacts: EmergencyContact[];
  faqs: FaqItem[];
  announcements: AnnouncementItem[];
  appUpdateConfig: AppUpdateConfig | null;
  notifications: NotificationEntry[];
  dataQuotaExceeded: boolean;
  refreshPublicData: () => Promise<void>;
  toastMessage: { title: string; body: string } | null;
  dismissToast: () => void;
  showToast: (title: string, body: string) => void;
}

const NBDCContext = createContext<NBDCContextValue | null>(null);

export const NBDCProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [donorProfile, setDonorProfile] = useState<Donor | null>(null);
  const [donorLoading, setDonorLoading] = useState(false);

  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [adminOtpToken, setAdminOtpToken] = useState<string | null>(null);

  const [activeSection, setActiveSection] = useState<PublicNavSection>('home');
  const [adminMode, setAdminMode] = useState(false);

  const [connectionStatus] =
    useState<ConnectionCheckResult | null>(null);

  const [sliders, setSliders] = useState<SliderItem[]>(() =>
    readCachedList<SliderItem>('sliders')
  );
  const [committee, setCommittee] = useState<CommitteeMember[]>(() =>
    readCachedList<CommitteeMember>('committee_members')
  );
  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    readCachedList<ActivityItem>('activities')
  );
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(
    () => readCachedList<EmergencyContact>('emergency_contacts')
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(() =>
    readCachedList<FaqItem>('faqs')
  );
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() =>
    readCachedList<AnnouncementItem>('announcements').filter(
      (a) => a.id !== APP_UPDATE_DOC_ID
    )
  );
  const [appUpdateConfig, setAppUpdateConfig] = useState<AppUpdateConfig | null>(
    () => readCachedObject<AppUpdateConfig>(APP_UPDATE_DOC_ID)
  );
  const [notifications, setNotifications] = useState<NotificationEntry[]>(() =>
    readCachedList<NotificationEntry>('notifications')
  );
  const [dataQuotaExceeded, setDataQuotaExceeded] = useState(false);

  const [toastMessage, setToastMessage] = useState<{
    title: string;
    body: string;
  } | null>(null);

  const showToast = (title: string, body: string) => {
    setToastMessage({ title, body });
  };

  const dismissToast = () => setToastMessage(null);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 6000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    let unsubFcm = () => {};
    let cancelled = false;

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      trackUniqueDailyVisitor();
      listenForegroundMessages((title, body) => {
        showToast(title, body);
      }).then((unsub) => {
        if (cancelled) {
          unsub();
        } else {
          unsubFcm = unsub;
        }
      });
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      unsubFcm();
    };
  }, []);

  const HOME_TTL_MS = 15 * 60 * 1000;
  const STATIC_TTL_MS = 2 * 60 * 60 * 1000;

  const loadHomeData = async (force = false) => {
    const [sliderRes, annRes, notifRes, updateRes] = await Promise.all([
      fetchCollectionSmart<SliderItem>('sliders', 'order', 'asc', 20, HOME_TTL_MS, force),
      fetchCollectionSmart<AnnouncementItem>('announcements', 'createdAt', 'desc', 20, HOME_TTL_MS, force),
      fetchCollectionSmart<NotificationEntry>('notifications', 'createdAt', 'desc', 50, HOME_TTL_MS, force),
      fetchAppUpdateConfigSmart(30 * 60 * 1000, force),
    ]);

    setSliders(sliderRes.items);
    setAnnouncements(annRes.items.filter((a) => a.id !== APP_UPDATE_DOC_ID));
    setNotifications(notifRes.items);
    setAppUpdateConfig(updateRes.config);
    setDataQuotaExceeded(
      sliderRes.quotaExceeded ||
        annRes.quotaExceeded ||
        notifRes.quotaExceeded ||
        updateRes.quotaExceeded
    );
  };

  const loadSectionData = async (section: PublicNavSection | 'admin', force = false) => {
    if (section === 'committee' || section === 'admin') {
      const res = await fetchCollectionSmart<CommitteeMember>(
        'committee_members',
        'order',
        'asc',
        100,
        STATIC_TTL_MS,
        force
      );
      setCommittee(res.items);
      if (res.quotaExceeded) setDataQuotaExceeded(true);
    }
    if (section === 'activities' || section === 'gallery' || section === 'admin') {
      const res = await fetchCollectionSmart<ActivityItem>(
        'activities',
        'date',
        'desc',
        50,
        STATIC_TTL_MS,
        force
      );
      setActivities(res.items);
      if (res.quotaExceeded) setDataQuotaExceeded(true);
    }
    if (section === 'emergency' || section === 'admin') {
      const res = await fetchCollectionSmart<EmergencyContact>(
        'emergency_contacts',
        'order',
        'asc',
        100,
        STATIC_TTL_MS,
        force
      );
      setEmergencyContacts(res.items);
      if (res.quotaExceeded) setDataQuotaExceeded(true);
    }
    if (section === 'faq' || section === 'admin') {
      const res = await fetchCollectionSmart<FaqItem>(
        'faqs',
        'order',
        'asc',
        50,
        STATIC_TTL_MS,
        force
      );
      setFaqs(res.items);
      if (res.quotaExceeded) setDataQuotaExceeded(true);
    }
  };

  const refreshPublicData = async () => {
    await Promise.all([loadHomeData(true), loadSectionData('admin', true)]);
  };

  // Load only Home-visible public data on boot (TTL cached to protect free daily quota)
  useEffect(() => {
    void loadHomeData(false);
  }, []);

  // Refresh only the single collection modified by an admin action
  useEffect(() => {
    const onChanged = (e: Event) => {
      const col = (e as CustomEvent<string>).detail;
      if (col === 'sliders' || col === 'announcements' || col === 'notifications') {
        void loadHomeData(true);
      } else if (col === 'committee_members') {
        void loadSectionData('committee', true);
      } else if (col === 'activities') {
        void loadSectionData('activities', true);
      } else if (col === 'emergency_contacts') {
        void loadSectionData('emergency', true);
      } else if (col === 'faqs') {
        void loadSectionData('faq', true);
      }
    };
    window.addEventListener('nbdc:collection-changed', onChanged);
    return () => window.removeEventListener('nbdc:collection-changed', onChanged);
  }, []);
  useEffect(() => {
    if (adminMode) {
      void loadSectionData('admin', false);
      return;
    }
    if (
      activeSection === 'committee' ||
      activeSection === 'activities' ||
      activeSection === 'gallery' ||
      activeSection === 'emergency' ||
      activeSection === 'faq'
    ) {
      void loadSectionData(activeSection, false);
    }
  }, [activeSection, adminMode]);

  const refreshDonorProfile = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      setDonorProfile(null);
      return;
    }
    setDonorLoading(true);
    try {
      const profile = await getDonorByUid(uid);
      setDonorProfile(profile);
    } catch {
      setDonorProfile(null);
    } finally {
      setDonorLoading(false);
    }
  };

  const syncFirebaseUserSession = (firebaseUser: User | null) => {
    setUser(firebaseUser);
    setAuthReady(true);

    if (!firebaseUser) {
      setDonorProfile(null);
      setDonorLoading(false);
      setAdminUser(null);
      setAdminOtpToken(null);
      setAdminMode(false);
      return;
    }

    // Fetch donor profile in the background without blocking initial UI render
    setDonorLoading(true);
    getDonorByUid(firebaseUser.uid)
      .then((donor) => setDonorProfile(donor))
      .catch(() => setDonorProfile(null))
      .finally(() => setDonorLoading(false));

    if (firebaseUser.email && firebaseUser.emailVerified) {
      const isOwner =
        firebaseUser.email.toLowerCase() === AUTHORIZED_OWNER_EMAIL;
      if (isOwner) {
        const ownerFallback: AdminUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: 'মূল অ্যাডমিন (Owner)',
          role: 'OWNER',
          permissions: [
            'donors',
            'requests',
            'committee',
            'activities',
            'gallery',
            'emergency',
            'notifications',
            'analytics',
            'logs',
          ],
          active: true,
          devices: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setAdminUser((prev) => prev || ownerFallback);
        setAdminMode(true);

        collectClientDeviceInfoAsync()
          .then((detectedDevice) =>
            upsertOwnerAdminOnLogin({
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              deviceInfo: detectedDevice,
            })
          )
          .then((savedOwner) => setAdminUser(savedOwner))
          .catch(() => {
            // Keep ownerFallback active if network is slow/offline
          });
      } else {
        fetchAdminProfile(firebaseUser.uid)
          .then((admin) => {
            if (admin && admin.active) {
              setAdminUser(admin);
              setAdminMode(true);
            } else {
              setAdminUser(null);
            }
          })
          .catch(() => setAdminUser(null));
      }
    } else {
      setAdminUser(null);
    }
  };

  const refreshCurrentUser = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    syncFirebaseUserSession(auth.currentUser);
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      void syncFirebaseUserSession(firebaseUser);
    });
    return unsub;
  }, []);

  // Keep admin devices list synced in real time across all open phones
  useEffect(() => {
    const adminUid = user?.uid;
    const isAdminEmail =
      Boolean(user?.emailVerified) &&
      user?.email?.toLowerCase() === AUTHORIZED_OWNER_EMAIL;
    if (!adminUid || (!isAdminEmail && !adminUser)) return;
    return subscribeAdminProfile(adminUid, (fresh) => {
      if (fresh) {
        setAdminUser(fresh);
      }
    });
  }, [user?.uid, user?.email, user?.emailVerified]);

  const logout = async () => {
    const currentUser = auth.currentUser;
    if (
      currentUser &&
      (currentUser.email?.toLowerCase() === AUTHORIZED_OWNER_EMAIL || adminUser)
    ) {
      await removeAdminDevice(currentUser.uid, getOrCreateAdminDeviceId()).catch(
        () => undefined
      );
    }
    await signOut(auth);
    setDonorProfile(null);
    setAdminUser(null);
    setAdminOtpToken(null);
    setAdminMode(false);
  };

  const isAuthorizedAdmin = Boolean(
    user &&
      user.emailVerified &&
      ((user.email?.toLowerCase() === AUTHORIZED_OWNER_EMAIL) ||
        (adminUser && adminUser.active))
  );

  return (
    <NBDCContext.Provider
      value={{
        authReady,
        user,
        refreshCurrentUser,
        donorProfile,
        donorLoading,
        refreshDonorProfile,
        adminUser,
        adminOtpToken,
        setAdminOtpToken,
        setAdminUser,
        isAuthorizedAdmin,
        logout,
        activeSection,
        setActiveSection,
        adminMode,
        setAdminMode,
        connectionStatus,
        sliders,
        committee,
        activities,
        emergencyContacts,
        faqs,
        announcements,
        appUpdateConfig,
        notifications,
        dataQuotaExceeded,
        refreshPublicData,
        toastMessage,
        dismissToast,
        showToast,
      }}
    >
      {children}
    </NBDCContext.Provider>
  );
};

export function useNBDC(): NBDCContextValue {
  const ctx = useContext(NBDCContext);
  if (!ctx) {
    throw new Error('useNBDC must be used inside NBDCProvider');
  }
  return ctx;
}
