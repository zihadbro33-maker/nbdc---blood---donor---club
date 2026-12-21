import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  auth,
  type ConnectionCheckResult,
} from '../firebase/config';
import {
  fetchAdminProfile,
  getDonorByUid,
  listenForegroundMessages,
  removeAdminDevice,
  subscribeAdminProfile,
  subscribeAppUpdateConfig,
  subscribeCollection,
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

  const [sliders, setSliders] = useState<SliderItem[]>([]);
  const [committee, setCommittee] = useState<CommitteeMember[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [appUpdateConfig, setAppUpdateConfig] = useState<AppUpdateConfig | null>(null);
  const [notifications, setNotifications] = useState<NotificationEntry[]>([]);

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

  // Real-time public content subscriptions
  useEffect(() => {
    const unsubs = [
      subscribeCollection<SliderItem>('sliders', 'order', 'asc', 20, setSliders),
      subscribeCollection<CommitteeMember>(
        'committee_members',
        'order',
        'asc',
        100,
        setCommittee
      ),
      subscribeCollection<ActivityItem>(
        'activities',
        'date',
        'desc',
        50,
        setActivities
      ),
      subscribeCollection<EmergencyContact>(
        'emergency_contacts',
        'order',
        'asc',
        100,
        setEmergencyContacts
      ),
      subscribeCollection<FaqItem>('faqs', 'order', 'asc', 50, setFaqs),
      subscribeCollection<AnnouncementItem>(
        'announcements',
        'createdAt',
        'desc',
        20,
        (items) => setAnnouncements(items.filter((a) => a.id !== APP_UPDATE_DOC_ID))
      ),
      subscribeAppUpdateConfig(setAppUpdateConfig),
      subscribeCollection<NotificationEntry>(
        'notifications',
        'createdAt',
        'desc',
        50,
        setNotifications
      ),
    ];

    return () => {
      unsubs.forEach((u) => u());
    };
  }, []);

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
