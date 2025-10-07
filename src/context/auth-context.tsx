"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  signup: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'kumarsatya76767@gmail.com';
const ADMIN_PASS = 'satya@9821';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const login = async (email: string, pass: string) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    if (email.toLowerCase() === ADMIN_EMAIL && pass === ADMIN_PASS) {
      const adminUser: User = {
        id: 'admin-user',
        name: 'Admin Kumar',
        email: ADMIN_EMAIL,
        isAdmin: true,
      };
      setUser(adminUser);
      toast({ title: "Welcome, Admin!", description: "You have successfully logged in." });
      router.push('/admin');
    } else {
      // For any other login, create a regular user
      const regularUser: User = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        isAdmin: false,
      };
      setUser(regularUser);
      toast({ title: "Login Successful!", description: "Welcome back!" });
      router.push('/');
    }
    setLoading(false);
  };

  const signup = async (name: string, email: string, pass: string) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name,
      email: email,
      isAdmin: false,
    };
    setUser(newUser);
    setLoading(false);
    toast({ title: "Account Created!", description: "You have been successfully signed up." });
    router.push('/');
  };

  const logout = () => {
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
