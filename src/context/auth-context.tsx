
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

// Helper to get all registered users from localStorage
const getRegisteredUsers = (): User[] => {
  if (typeof window === 'undefined') return [];
  try {
    const users = localStorage.getItem('sustainable-spark-users');
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error("Could not parse users from localStorage", error);
    return [];
  }
};

// Helper to save users to localStorage
const setRegisteredUsers = (users: User[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('sustainable-spark-users', JSON.stringify(users));
};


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
    const registeredUsers = getRegisteredUsers();
    const existingUser = registeredUsers.find(u => u.email === email);

    if (existingUser) {
      setUser(existingUser);
      localStorage.setItem('sustainable-spark-user', JSON.stringify(existingUser));
      router.push('/');
      toast({
        title: "Login Successful",
        description: `Welcome back, ${existingUser.name}!`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: "Account Not Found",
        description: "Please sign up to create an account first.",
      });
    }
  };

  const signup = (name: string, email: string) => {
    const registeredUsers = getRegisteredUsers();
    const existingUser = registeredUsers.find(u => u.email === email);

    if (existingUser) {
      toast({
        variant: 'destructive',
        title: "Account Already Exists",
        description: "Please log in with your existing account.",
      });
      return;
    }
    
    const newUser: User = { id: Date.now().toString(), name, email };
    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);

    setUser(newUser);
    localStorage.setItem('sustainable-spark-user', JSON.stringify(newUser));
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
