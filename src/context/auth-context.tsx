"use client";

import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { createContext, useState, useEffect, type ReactNode } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('sustainable-spark-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Could not parse user from localStorage", error);
      localStorage.removeItem('sustainable-spark-user');
    }
    setLoading(false);
  }, []);

  const login = (email: string) => {
    // Simulate a login
    const name = email.split('@')[0].replace(/^\w/, c => c.toUpperCase());
    const mockUser: User = { id: '1', name, email };
    setUser(mockUser);
    localStorage.setItem('sustainable-spark-user', JSON.stringify(mockUser));
    router.push('/');
    toast({
      title: "Login Successful",
      description: `Welcome back, ${name}!`,
    });
  };

  const signup = (name: string, email: string) => {
    // Simulate a signup
    const mockUser: User = { id: '1', name, email };
    setUser(mockUser);
    localStorage.setItem('sustainable-spark-user', JSON.stringify(mockUser));
    router.push('/');
    toast({
        title: "Account Created",
        description: `Welcome to Sustainable Spark, ${name}!`,
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sustainable-spark-user');
    router.push('/login');
    toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
