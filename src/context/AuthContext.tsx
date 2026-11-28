import { createContext, useContext, useState, type ReactNode } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
  college: string;
  collegeLocation?: string;
  department: string;
  year: string;
  phone: string;
  skills: string[];
  interests?: string[];
  github: string;
  linkedin: string;
  portfolio: string;
  resume: string;
  projects: { name: string; github: string; website: string }[];
  cgpa: string;
  languages: string[];
  role: 'student' | 'company' | 'college';
}

const defaultNancyUser: User = {
  id: 1,
  name: 'Nancy James',
  email: 'nancy.26052007@gmail.com',
  college: 'Jeppiaar Institute of Technology',
  collegeLocation: 'Chennai, Tamil Nadu',
  department: 'Information Technology',
  year: '3rd Year',
  phone: '+91 98765 43210',
  skills: ['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'SQL', 'Git & GitHub'],
  interests: ['Web Development', 'Data Analytics', 'Cybersecurity'],
  github: 'https://github.com/nancyjames',
  linkedin: 'https://linkedin.com/in/nancyjames',
  portfolio: 'https://nancyjames.dev',
  resume: 'Nancy_James_Resume.pdf',
  projects: [
    { name: 'Student Internship & Hackathon Hub', github: 'https://github.com/nancy/sihh', website: 'https://sihh.edu' },
    { name: 'AI Resume Scanner', github: 'https://github.com/nancy/ai-scanner', website: '' }
  ],
  cgpa: '8.7',
  languages: ['English', 'Tamil'],
  role: 'student',
};

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: string) => Promise<boolean>;
  register: (data: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('sihh_user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultNancyUser;
      }
    }
    return defaultNancyUser; // Default logged in as Nancy for realistic experience matching mockup
  });

  const login = async (email: string, _password: string, role = 'student'): Promise<boolean> => {
    const loggedUser: User = {
      ...defaultNancyUser,
      email,
      name: email.split('@')[0].replace('.', ' ').replace(/^\w/, c => c.toUpperCase()),
      role: role as 'student' | 'company' | 'college',
    };
    setUser(loggedUser);
    localStorage.setItem('sihh_user', JSON.stringify(loggedUser));
    return true;
  };

  const register = async (data: Partial<User> & { password: string }): Promise<boolean> => {
    const newUser: User = {
      ...defaultNancyUser,
      id: Date.now(),
      name: data.name || 'Nancy James',
      email: data.email || 'nancy.26052007@gmail.com',
      college: data.college || 'Jeppiaar Institute of Technology',
      department: data.department || 'Information Technology',
      year: data.year || '3rd Year',
      phone: data.phone || '+91 98765 43210',
      skills: data.skills && data.skills.length > 0 ? data.skills : defaultNancyUser.skills,
      role: (data.role as any) || 'student',
    };
    setUser(newUser);
    localStorage.setItem('sihh_user', JSON.stringify(newUser));
    return true;
  };

  const updateUser = (partial: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      localStorage.setItem('sihh_user', JSON.stringify(updated));
      return updated;
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sihh_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
