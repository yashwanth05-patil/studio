// IMPORTANT: This file is for SERVER-SIDE components and functions ONLY.
// It is not marked with 'use client' and should not be imported into client-side code.

import { initializeApp, getApps, getApp, type FirebaseOptions } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

let firestoreInstance: Firestore;

/**
 * Initializes and returns a Firestore instance for server-side use.
 * It ensures that Firebase is initialized only once (singleton pattern).
 * @returns A server-side Firestore instance.
 */
export function getFirestoreInstance(): Firestore {
  if (!firestoreInstance) {
    // Check if any apps are already initialized
    if (!getApps().length) {
      // No apps initialized, so initialize a new one with the provided config.
      // In a server-only context, we must provide the config explicitly.
      initializeApp(firebaseConfig as FirebaseOptions);
    }
    // Get the (now initialized) app and then the Firestore service.
    firestoreInstance = getFirestore(getApp());
  }
  return firestoreInstance;
}
