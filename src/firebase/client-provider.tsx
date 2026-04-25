'use client';

import React, { type ReactNode } from 'react';
import { FirebaseContext } from '@/firebase/provider';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

// TEMPORARY: Firebase disabled — provides a null-safe context so the UI renders without API keys.
const DISABLED_FIREBASE_STATE = {
  areServicesAvailable: false,
  firebaseApp: null,
  firestore: null,
  auth: null,
  user: null,
  isUserLoading: false,
  userError: null,
} as any;

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  return (
    <FirebaseContext.Provider value={DISABLED_FIREBASE_STATE}>
      {children}
    </FirebaseContext.Provider>
  );
}