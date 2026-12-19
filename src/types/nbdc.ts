export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export const BLOOD_GROUPS: BloodGroup[] = [
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
];

export type DonorStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';

export interface Donor {
  id: string;
  uid: string;
  donorCode: string;
  fullName: string;
  mobile: string;
  bloodGroup: BloodGroup;
  address: string;
  dateOfBirth?: string;
  previousDonationsCount: number;
  lastDonationDate: string;
  status: DonorStatus;
  consentAccepted: boolean;
  consentText: string;
  registeredBy: 'SELF' | 'ADMIN';
  createdAt: string;
  updatedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  eligibilityNotifiedForDate?: string;
}

export interface DonorIdCardPublic {
  donorCode: string;
  donorId: string;
  fullName: string;
  bloodGroup: BloodGroup;
  status: DonorStatus;
  totalDonations: number;
  updatedAt: string;
}

export interface DonationUpdateRequest {
  id: string;
  donorId: string;
  uid: string;
  donorName: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  location: string;
  notes?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewedBy?: string;
  createdAt: string;
  updatedAt?: string;
}

export type BloodRequestStatus = 'PENDING' | 'APPROVED' | 'FULFILLED' | 'REJECTED';

export interface BloodRequest {
  id: string;
  requestCode: string;
  patientProblem: string;
  bloodGroup: BloodGroup;
  hemoglobin: string;
  bloodAmount: string;
  donationDate: string;
  donationTime: string;
  donationLocation: string;
  contactNumber: string;
  status: BloodRequestStatus;
  requesterUid: string;
  fbPublished: boolean;
  fbPostId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SliderItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  storagePath?: string;
  order: number;
  active: boolean;
  createdAt: string;
}

export type CommitteeCategory =
  | 'CURRENT'
  | 'PERMANENT'
  | 'ADVISORY'
  | 'FOUNDER';

export interface CommitteeMember {
  id: string;
  name: string;
  position: string;
  category: CommitteeCategory | string;
  photoUrl: string;
  bloodGroup?: string;
  contact?: string;
  order: number;
  active: boolean;
  updatedAt: string;
}

export type ActivityCategory =
  | 'FREE_BLOOD_GROUP_TESTING'
  | 'BLOOD_DONATION_CAMPAIGN'
  | 'AWARENESS_RALLY'
  | 'ANNUAL_TOUR'
  | 'FLOOD_RELIEF'
  | 'WINTER_CLOTHES'
  | 'HUMANITARIAN';

export interface ActivityItem {
  id: string;
  title: string;
  category: ActivityCategory;
  description: string;
  date: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export type EmergencyCategory =
  | 'HOSPITALS'
  | 'AMBULANCE'
  | 'FERRY'
  | 'COURIER'
  | 'FIRE_SERVICE';

export interface EmergencyContact {
  id: string;
  category: EmergencyCategory;
  organizationName: string;
  contactNumber: string;
  address: string;
  verified: boolean;
  order: number;
  updatedAt: string;
}

export type FaqTopic = 'ELIGIBILITY' | 'BENEFITS' | 'MYTHS' | 'SAFETY' | 'FAQ';

export interface FaqItem {
  id: string;
  topic: FaqTopic;
  question: string;
  answer: string;
  reviewedNote?: string;
  order: number;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  message: string;
  priority: 'NORMAL' | 'URGENT';
  active: boolean;
  createdAt: string;
}

export interface AppUpdateConfig {
  latestVersionCode: number;
  latestVersionName: string;
  apkUrl: string;
  forceUpdate: boolean;
  title: string;
  message: string;
  updatedAt: string;
}

export type AdminPermission =
  | 'donors'
  | 'requests'
  | 'committee'
  | 'activities'
  | 'gallery'
  | 'emergency'
  | 'notifications'
  | 'analytics'
  | 'logs';

export const ALL_ADMIN_PERMISSIONS: { key: AdminPermission; labelBn: string }[] = [
  { key: 'donors', labelBn: 'রক্তদাতা ব্যবস্থাপনা' },
  { key: 'requests', labelBn: 'রক্তের আবেদন ও মডারেশন' },
  { key: 'committee', labelBn: 'কমিটি ব্যবস্থাপনা' },
  { key: 'activities', labelBn: 'কার্যক্রম ও ব্লগ' },
  { key: 'gallery', labelBn: 'স্লাইডার ও গ্যালারি' },
  { key: 'emergency', labelBn: 'জরুরি ডিরেক্টরি' },
  { key: 'notifications', labelBn: 'পুশ নোটিফিকেশন' },
  { key: 'analytics', labelBn: 'অ্যানালিটিক্স' },
  { key: 'logs', labelBn: 'অ্যাডমিন অ্যাক্টিভিটি লগ' },
];

export interface DeviceInfo {
  deviceId?: string;
  deviceType: string;
  model?: string;
  customName?: string;
  browser: string;
  os: string;
  screenSize?: string;
  loginTime: string;
  firstLoginTime?: string;
  lastSeenTime?: string;
  approved?: boolean;
  approximateSummary: string;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'OWNER' | 'SUB_ADMIN';
  permissions: AdminPermission[];
  active: boolean;
  lastDeviceInfo?: DeviceInfo;
  devices?: DeviceInfo[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminLog {
  id: string;
  adminId: string;
  adminDisplayName: string;
  action: string;
  targetId: string;
  details: string;
  deviceInfo?: string;
  timestamp: string;
}

export interface NotificationEntry {
  id: string;
  title: string;
  message: string;
  imageUrl?: string;
  audience: 'ALL' | 'APPROVED_DONORS' | 'ADMINS' | 'USER';
  targetUid?: string;
  requestId?: string;
  requestCode?: string;
  category:
    | 'BLOOD_REQUEST'
    | 'DONOR_APPROVAL'
    | 'ELIGIBILITY_READY'
    | 'ANNOUNCEMENT'
    | 'CAMPAIGN'
    | 'EMERGENCY';
  sentBy: string;
  sentByName: string;
  createdAt: string;
}

export interface AdminNotification {
  id: string;
  type: 'THREE_MONTH_ELIGIBLE';
  donorId: string;
  donorCode: string;
  donorName: string;
  bloodGroup: BloodGroup;
  mobile: string;
  lastDonationDate: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface VisitorStat {
  date: string;
  count: number;
}

export type PublicNavSection =
  | 'home'
  | 'find-blood'
  | 'become-donor'
  | 'committee'
  | 'activities'
  | 'gallery'
  | 'emergency'
  | 'faq'
  | 'about'
  | 'profile';
