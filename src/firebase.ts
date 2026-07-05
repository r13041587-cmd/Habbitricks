import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Graceful fallback config if real Firebase configuration is not present yet
const firebaseConfigFallback = {
  apiKey: "mock-api-key-habitverse",
  authDomain: "mock-habitverse.firebaseapp.com",
  projectId: "mock-habitverse",
  storageBucket: "mock-habitverse.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:1234567890",
  firestoreDatabaseId: "(default)"
};

let firebaseConfig = firebaseConfigFallback;
let isRealFirebase = false;

try {
  // In a real environment, firebase-applet-config.json would be loaded dynamically or created
  // We can also try loading from process.env if available, or allow custom user settings
  const config = (import.meta as any).env?.VITE_FIREBASE_CONFIG;
  if (config) {
    firebaseConfig = JSON.parse(config);
    isRealFirebase = true;
  }
} catch (e) {
  console.log("Firebase config not found. Running in high-fidelity local state engine mode.");
}

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const auth = getAuth(app);
export { isRealFirebase };

// ----------------------------------------------------
// REQUIRED ERRROR HANDLERS (As mandated by firebase-integration skill)
// ----------------------------------------------------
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
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || 'mock_user_id',
      email: auth.currentUser?.email || 'r13041587@gmail.com',
      emailVerified: auth.currentUser?.emailVerified || true,
      isAnonymous: auth.currentUser?.isAnonymous || false,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
