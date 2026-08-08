import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
  college: string;
  department: string;
  year: string;
  phone: string;
  skills: string[];
  github: string;
  linkedin: string;
  portfolio: string;
  cgpa: string;
  languages: string[];
  role: 'student' | 'company';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: string) => Promise<boolean>;
  register: (data: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('ihub_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, _password: string, role = 'student'): Promise<boolean> => {
    // Mock login — in production replace with real API call
    const mockUser: User = {
      id: 1,
      name: email.split('@')[0].replace('.', ' '),
      email,
      college: 'Anna University',
      department: 'Computer Science',
      year: '3rd Year',
      phone: '9876543210',
      skills: ['React', 'Python', 'JavaScript'],
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      portfolio: 'https://portfolio.example.com',
      cgpa: '8.5',
      languages: ['English', 'Tamil'],
      role: role as 'student' | 'company',
    };
    setUser(mockUser);
    localStorage.setItem('ihub_user', JSON.stringify(mockUser));
    return true;
  };

  const register = async (data: Partial<User> & { password: string }): Promise<boolean> => {
    const newUser: User = {
      id: Date.now(),
      name: data.name || '',
      email: data.email || '',
      college: data.college || '',
      department: data.department || '',
      year: data.year || '',
      phone: data.phone || '',
      skills: [],
      github: '',
      linkedin: '',
      portfolio: '',
      cgpa: '',
      languages: [],
      role: 'student',
    };
    setUser(newUser);
    localStorage.setItem('ihub_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ihub_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
