import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import {
  initializeFirestore,
  getFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  doc,
  getDocFromServer,
  type Firestore,
} from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getFunctions, type Functions } from 'firebase/functions';
import {
  getMessaging,
  isSupported as isMessagingSupported,
  type Messaging,
} from 'firebase/messaging';
import {
  initializeAppCheck,
  ReCaptchaV3Provider,
  type AppCheck,
} from 'firebase/app-check';
import { getAnalytics, isSupported as isAnalyticsSupported, type Analytics } from 'firebase/analytics';

export const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    'AIzaSyDWintXuH26g5rHgOI76gYXBVMh4G8Rcpo',
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    'nesarabad-blood-donor-club.firebaseapp.com',
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID ||
    'nesarabad-blood-donor-club',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    'nesarabad-blood-donor-club.firebasestorage.app',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '982545750125',
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    '1:982545750125:web:75fe2bd19a772f4b55c764',
  measurementId:
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-PLJNFW5Z38',
};

export const app: FirebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const firestoreDatabaseId =
  import.meta.env.VITE_FIREBASE_DATABASE_ID ||
  'ai-studio-be3dff71-4452-44bf-a79e-2b5a814a10ee';

export const auth: Auth = getAuth(app);
function createDbInstance(): Firestore {
  if (typeof window === 'undefined') {
    return getFirestore(app, firestoreDatabaseId);
  }
  try {
    return initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firestoreDatabaseId);
  }
}
export const db: Firestore = createDbInstance();
export const storage: FirebaseStorage = getStorage(app);
export const functions: Functions = getFunctions(app, 'asia-south1');

let appCheckInstance: AppCheck | null = null;
export function initAppCheckIfConfigured(): AppCheck | null {
  if (typeof window === 'undefined' || appCheckInstance) return appCheckInstance;
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  if (!siteKey) return null;
  try {
    appCheckInstance = initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true,
    });
    return appCheckInstance;
  } catch {
    return null;
  }
}

export async function getMessagingInstance(): Promise<Messaging | null> {
  if (typeof window === 'undefined') return null;
  try {
    const supported = await isMessagingSupported();
    if (!supported) return null;
    return getMessaging(app);
  } catch {
    return null;
  }
}

export async function getAnalyticsInstance(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return null;
  try {
    const supported = await isAnalyticsSupported();
    if (!supported) return null;
    return getAnalytics(app);
  } catch {
    return null;
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface ConnectionCheckResult {
  connected: boolean;
  firestoreReachable: boolean;
  errorCode?: string;
  message: string;
}

export async function testConnection(): Promise<ConnectionCheckResult> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return {
      connected: true,
      firestoreReachable: true,
      message: 'Firestore connected successfully.',
    };
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : undefined;

    // permission-denied means Firestore IS reachable on the network, just locked by rules
    if (code === 'permission-denied' || msg.includes('Missing or insufficient permissions')) {
      return {
        connected: true,
        firestoreReachable: true,
        errorCode: code || 'permission-denied',
        message: 'Firestore server reached (rules enforced).',
      };
    }

    if (msg.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }

    return {
      connected: false,
      firestoreReachable: false,
      errorCode: code,
      message: msg,
    };
  }
}

initAppCheckIfConfigured();
