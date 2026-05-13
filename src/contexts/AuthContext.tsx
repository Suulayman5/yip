import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut,
  type FirebaseAuthTypes,
} from '@react-native-firebase/auth';
import { collection, doc, setDoc } from '@react-native-firebase/firestore';
import { db, app } from '@/services/firebase';

type AuthUser = {
  uid: string;
  email: string;
  displayName?: string | null;
  photoURL?: string | null;
};

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  googleAuthAvailable: boolean;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const googleClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim() ?? '';
  const authInstance = useMemo(() => getAuth(app), []);

  useEffect(() => {
    if (googleClientId) {
      GoogleSignin.configure({
        webClientId: googleClientId,
      });
    }
  }, [googleClientId]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(authInstance, (firebaseUser) => {
      setUser(mapFirebaseUser(firebaseUser));
      setLoading(false);
    });

    return unsubscribe;
  }, [authInstance]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (!email.trim() || !password.trim()) {
        throw new Error('Email and password are required.');
      }

      await signInWithEmailAndPassword(authInstance, email.trim(), password);
    },
    [authInstance],
  );

  const signUp = useCallback(
    async (email: string, password: string) => {
      if (!email.trim() || !password.trim()) {
        throw new Error('Email and password are required.');
      }

      await createUserWithEmailAndPassword(authInstance, email.trim(), password);

      const currentUserId = authInstance.currentUser?.uid;
      if (currentUserId) {
        await setDoc(doc(collection(db, 'users'), currentUserId), {
          createdAt: new Date(),
          email: email.trim(),
          addProductCount: 0,
        });
      }
    },
    [authInstance],
  );

  const signInWithGoogle = useCallback(async () => {
    if (!googleClientId) {
      throw new Error('Google sign-in is not configured. Set EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID first.');
    }

    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const response = await GoogleSignin.signIn();
    const idToken = response.data?.idToken;

    if (!idToken) {
      throw new Error('Google sign-in did not return an ID token.');
    }

    const credential = GoogleAuthProvider.credential(idToken);
    await signInWithCredential(authInstance, credential);
  }, [authInstance, googleClientId]);

  const logOut = useCallback(async () => {
    if (googleClientId) {
      await GoogleSignin.signOut().catch(() => undefined);
    }

    await signOut(authInstance);
  }, [authInstance, googleClientId]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      loading,
      signIn,
      signUp,
      signInWithGoogle,
      logOut,
      googleAuthAvailable: googleClientId.length > 0,
    }),
    [googleClientId, loading, logOut, signIn, signInWithGoogle, signUp, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);
export const useAuth = useAuthContext;

function mapFirebaseUser(firebaseUser: FirebaseAuthTypes.User | null): AuthUser | null {
  if (!firebaseUser) {
    return null;
  }

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email ?? '',
    displayName: firebaseUser.displayName,
    photoURL: firebaseUser.photoURL,
  };
}
