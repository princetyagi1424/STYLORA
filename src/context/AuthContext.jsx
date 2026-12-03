import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';

const AuthContext = createContext(null);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setLoading(false);
  }), []);

  const value = useMemo(() => ({
    user,
    loading,
    async signInWithGoogle() {
      const credential = await signInWithPopup(auth, googleProvider);
      setUser(credential.user);
      return credential;
    },
    async signOut() {
      await signOut(auth);
      setUser(null);
    },
    async getIdToken() {
      if (!auth.currentUser) throw new Error('Please sign in again.');
      return auth.currentUser.getIdToken();
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
