import * as admin from "firebase-admin";

if (!admin.apps.length) {
  try {
    const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    // Only initialize if we have a valid looking private key, to prevent build failures with dummy env vars
    if (privateKey && privateKey.includes("BEGIN PRIVATE KEY")) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: privateKey,
        }),
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      });
    } else {
      console.warn("Skipping Firebase Admin initialization: Invalid or missing FIREBASE_PRIVATE_KEY");
    }
  } catch (error: any) {
    console.log("Firebase admin initialization error", error.stack);
  }
}

export const adminDb = admin.apps.length ? admin.firestore() : {} as FirebaseFirestore.Firestore;
export const adminAuth = admin.apps.length ? admin.auth() : {} as admin.auth.Auth;
export const adminStorage = admin.apps.length ? admin.storage() : {} as admin.storage.Storage;

