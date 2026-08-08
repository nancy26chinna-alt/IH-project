import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import internshipsData from '../data/internships.json';
import hackathonsData from '../data/hackathons.json';

export interface Internship {
  id: number;
  company: string;
  logo: string;
  title: string;
  description: string;
  duration: string;
  stipend: number;
  paid: boolean;
  mode: string;
  skills: string[];
  deadline: string;
  location: string;
  postedDate: string;
}

export interface Hackathon {
  id: number;
  name: string;
  organizer: string;
  logo: string;
  theme: string;
  registrationFee: number;
  prize: string;
  lastDate: string;
  eligibility: string;
  venue: string;
  mode: string;
  description: string;
}

export interface Application {
  id: number;
  internshipId: number;
  internshipTitle: string;
  company: string;
  appliedDate: string;
  status: 'Applied' | 'Under Review' | 'Selected' | 'Rejected';
}

export interface Notification {
  id: number;
  message: string;
  date: string;
  read: boolean;
  type: 'deadline' | 'new_internship' | 'new_hackathon' | 'status_update';
}

interface DataContextType {
  internships: Internship[];
  hackathons: Hackathon[];
  applications: Application[];
  savedInternships: number[];
  savedHackathons: number[];
  notifications: Notification[];
  applyToInternship: (internship: Internship) => void;
  toggleSaveInternship: (id: number) => void;
  toggleSaveHackathon: (id: number) => void;
  markNotificationRead: (id: number) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [internships] = useState<Internship[]>(internshipsData);
  const [hackathons] = useState<Hackathon[]>(hackathonsData);
  const [applications, setApplications] = useState<Application[]>([
    { id: 1, internshipId: 1, internshipTitle: 'Frontend Developer Intern', company: 'TCS', appliedDate: '2025-08-01', status: 'Under Review' },
    { id: 2, internshipId: 3, internshipTitle: 'Backend Developer Intern', company: 'Zoho Corporation', appliedDate: '2025-08-03', status: 'Applied' },
  ]);
  const [savedInternships, setSavedInternships] = useState<number[]>([2, 5]);
  const [savedHackathons, setSavedHackathons] = useState<number[]>([1, 3]);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, message: 'Deadline approaching: TCS Frontend Intern closes on Sep 15', date: '2025-08-04', read: false, type: 'deadline' },
    { id: 2, message: 'New internship posted: Android Developer Intern at Wipro', date: '2025-08-04', read: false, type: 'new_internship' },
    { id: 3, message: 'New hackathon: Smart India Hackathon 2025 registrations open!', date: '2025-08-03', read: true, type: 'new_hackathon' },
    { id: 4, message: 'Your application to Zoho is now Under Review', date: '2025-08-02', read: true, type: 'status_update' },
  ]);

  const applyToInternship = (internship: Internship) => {
    const already = applications.find(a => a.internshipId === internship.id);
    if (!already) {
      setApplications(prev => [...prev, {
        id: Date.now(),
        internshipId: internship.id,
        internshipTitle: internship.title,
        company: internship.company,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Applied',
      }]);
    }
  };

  const toggleSaveInternship = (id: number) => {
    setSavedInternships(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const toggleSaveHackathon = (id: number) => {
    setSavedHackathons(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const markNotificationRead = (id: number) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  return (
    <DataContext.Provider value={{
      internships, hackathons, applications,
      savedInternships, savedHackathons, notifications,
      applyToInternship, toggleSaveInternship, toggleSaveHackathon, markNotificationRead,
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
