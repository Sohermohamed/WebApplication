import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

type UserRole = 'user' | 'admin';

type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

type AuthContextValue = {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, phone: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const userStorageKey = 'tabkha-auth-user';
const tokenStorageKey = 'tabkha-auth-token';

function saveToken(token: string) {
  window.localStorage.setItem(tokenStorageKey, token);
}

function removeToken() {
  window.localStorage.removeItem(tokenStorageKey);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(userStorageKey);
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem(userStorageKey, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(userStorageKey);
      removeToken();
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    if (!email.trim() || !password.trim()) {
      throw new Error('Please complete all fields.');
    }

    const normalizedEmail = email.toLowerCase().trim();
    const response = await api.login(normalizedEmail, password);
    const role: UserRole = response.role.toLowerCase() === 'admin' ? 'admin' : 'user';
    const name = normalizedEmail.split('@')[0];

    const authUser: AuthUser = {
      id: normalizedEmail,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email: normalizedEmail,
      role,
    };

    saveToken(response.token);
    setUser(authUser);
  };

  const register = async (name: string, email: string, password: string, phone: string) => {
    if (!name.trim() || !email.trim() || !password.trim() || !phone.trim()) {
      throw new Error('Please complete all fields.');
    }

    const normalizedEmail = email.toLowerCase().trim();
    const role = normalizedEmail === 'sohermohamed629@gmail.com' ? 'Admin' : 'Customer';
    const response = await api.register(name.trim(), phone.trim(), normalizedEmail, password, role);
    const userRole: UserRole = response.role.toLowerCase() === 'admin' ? 'admin' : 'user';

    const authUser: AuthUser = {
      id: normalizedEmail,
      name: name.trim(),
      email: normalizedEmail,
      role: userRole,
    };

    saveToken(response.token);
    setUser(authUser);
  };

  const logout = () => {
    setUser(null);
    removeToken();
  };

  const value = useMemo(
    () => ({
      user,
      login,
      register,
      logout,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
