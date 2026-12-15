import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { readJSON, writeJSON } from '../lib/storage';

export interface User {
  email: string;
  name: string;
}

interface AuthValue {
  user: User | null;
  signIn: (user: User) => void;
  signOut: () => void;
}

const SESSION_KEY = 'atlas.session';
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readJSON<User | null>(SESSION_KEY, null));

  const signIn = useCallback((next: User) => {
    writeJSON(SESSION_KEY, next);
    setUser(next);
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, signIn, signOut }), [user, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth outside AuthProvider');
  return value;
}
