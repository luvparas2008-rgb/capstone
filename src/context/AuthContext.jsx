import { createContext, useContext, useMemo, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

const AuthContext = createContext(null);
const AUTH_KEY = 'streamvault.auth';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(AUTH_KEY, null));

  const login = async ({ email, password }) => {
    if (!email || !password) throw new Error('Email and password are required.');

    const nextUser = {
      id: crypto.randomUUID(),
      email,
      name: email.split('@')[0],
      token: crypto.randomUUID()
    };
    writeStorage(AUTH_KEY, nextUser);
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user?.token),
      login,
      logout
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
