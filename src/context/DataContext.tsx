import { createContext, useContext, useState, type ReactNode } from 'react';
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
  stipendDisplay?: string;
  paid: boolean;
  mode: string;
  skills: string[];
  deadline: string;
  location: string;
  postedDate: string;
  contactEmail?: string;
  openings?: number;
  applyLink?: string;
  jobType?: string;
  experience?: string;
}

export interface Hackathon {
  id: number;
  name: string;
  organizer: string;
  logo: string;
  theme: string;
  status?: string;
  registrationFee: number;
  prize: string;
  prizeFirst?: string;
  prizeSecond?: string;
  prizeThird?: string;
  lastDate: string;
  eventDate?: string;
  eligibility: string;
  venue: string;
  mode: string;
  description: string;
  contactEmail?: string;
  website?: string;
  teamSize?: string;
  skills?: string[];
  duration?: string;
  themesList?: string[];
}

export interface Application {
  id: number;
  title: string;
  companyOrEvent: string;
  appliedDate: string;
  status: 'Shortlisted' | 'Under Review' | 'Applied' | 'Registered' | 'Selected' | 'Rejected';
  type: 'internship' | 'hackathon';
  targetId: number;
}

export interface Notification {
  id: number;
  message: string;
  timeAgo: string;
  date: string;
  read: boolean;
  category: 'all' | 'applications' | 'events' | 'system';
  type: 'deadline' | 'new_internship' | 'new_hackathon' | 'status_update' | 'view';
  relatedId?: number;
}

interface DataContextType {
  internships: Internship[];
  hackathons: Hackathon[];
  applications: Application[];
  savedInternships: number[];
  savedHackathons: number[];
  notifications: Notification[];
  applyToInternship: (internship: Internship, applicantData?: any) => void;
  registerForHackathon: (hackathon: Hackathon, registrationData?: any) => void;
  withdrawApplication: (targetId: number, type: 'internship' | 'hackathon') => void;
  toggleSaveInternship: (id: number) => void;
  toggleSaveHackathon: (id: number) => void;
  markNotificationRead: (id: number) => void;
  markAllNotificationsRead: () => void;
  addInternship: (internship: Internship) => void;
  addHackathon: (hackathon: Hackathon) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [internships, setInternships] = useState<Internship[]>(internshipsData as Internship[]);
  const [hackathons, setHackathons] = useState<Hackathon[]>(hackathonsData as Hackathon[]);

  const [applications, setApplications] = useState<Application[]>([
    {
      id: 1,
      title: 'Software Development Intern',
      companyOrEvent: 'Google',
      appliedDate: '10 Oct 2026',
      status: 'Shortlisted',
      type: 'internship',
      targetId: 1,
    },
    {
      id: 2,
      title: 'Data Analytics Intern',
      companyOrEvent: 'TCS',
      appliedDate: '8 Oct 2026',
      status: 'Under Review',
      type: 'internship',
      targetId: 3,
    },
    {
      id: 3,
      title: 'UI/UX Design Intern',
      companyOrEvent: 'Infosys',
      appliedDate: '5 Oct 2026',
      status: 'Applied',
      type: 'internship',
      targetId: 4,
    },
    {
      id: 4,
      title: 'Smart India Hackathon 2026',
      companyOrEvent: 'AICTE',
      appliedDate: '2 Oct 2026',
      status: 'Registered',
      type: 'hackathon',
      targetId: 1,
    },
    {
      id: 5,
      title: 'Techathon 2026',
      companyOrEvent: 'TCS',
      appliedDate: '1 Oct 2026',
      status: 'Registered',
      type: 'hackathon',
      targetId: 3,
    },
  ]);

  const [savedInternships, setSavedInternships] = useState<number[]>([1, 2]);
  const [savedHackathons, setSavedHackathons] = useState<number[]>([1]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      message: 'Your application for Google Software Development Intern has been shortlisted!',
      timeAgo: '2 hours ago',
      date: '2026-10-20',
      read: false,
      category: 'applications',
      type: 'status_update',
      relatedId: 1,
    },
    {
      id: 2,
      message: 'Smart India Hackathon 2026 registration is now open.',
      timeAgo: '5 hours ago',
      date: '2026-10-20',
      read: false,
      category: 'events',
      type: 'new_hackathon',
      relatedId: 1,
    },
    {
      id: 3,
      message: 'TCS Techathon 2026 details are updated with venue directions.',
      timeAgo: '1 day ago',
      date: '2026-10-19',
      read: true,
      category: 'events',
      type: 'status_update',
      relatedId: 3,
    },
    {
      id: 4,
      message: 'Your profile has been viewed by TCS Campus Recruitment.',
      timeAgo: '1 day ago',
      date: '2026-10-19',
      read: true,
      category: 'system',
      type: 'view',
      relatedId: 2,
    },
    {
      id: 5,
      message: 'New internship opportunity added: Data Analytics Intern at TCS.',
      timeAgo: '2 days ago',
      date: '2026-10-18',
      read: true,
      category: 'applications',
      type: 'new_internship',
      relatedId: 3,
    },
  ]);

  const applyToInternship = (internship: Internship, _applicantData?: any) => {
    const already = applications.find(a => a.type === 'internship' && a.targetId === internship.id);
    if (!already) {
      const todayFormatted = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      setApplications(prev => [
        {
          id: Date.now(),
          title: internship.title,
          companyOrEvent: internship.company,
          appliedDate: todayFormatted,
          status: 'Applied',
          type: 'internship',
          targetId: internship.id,
        },
        ...prev,
      ]);
      setNotifications(prev => [
        {
          id: Date.now(),
          message: `Application submitted successfully for ${internship.title} at ${internship.company}!`,
          timeAgo: 'Just now',
          date: new Date().toISOString().split('T')[0],
          read: false,
          category: 'applications',
          type: 'status_update',
          relatedId: internship.id,
        },
        ...prev,
      ]);
    }
  };

  const registerForHackathon = (hackathon: Hackathon, _registrationData?: any) => {
    const already = applications.find(a => a.type === 'hackathon' && a.targetId === hackathon.id);
    if (!already) {
      const todayFormatted = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      setApplications(prev => [
        {
          id: Date.now(),
          title: hackathon.name,
          companyOrEvent: hackathon.organizer,
          appliedDate: todayFormatted,
          status: 'Registered',
          type: 'hackathon',
          targetId: hackathon.id,
        },
        ...prev,
      ]);
      setNotifications(prev => [
        {
          id: Date.now(),
          message: `Successfully registered for ${hackathon.name}! Confirmation sent to your email.`,
          timeAgo: 'Just now',
          date: new Date().toISOString().split('T')[0],
          read: false,
          category: 'events',
          type: 'status_update',
          relatedId: hackathon.id,
        },
        ...prev,
      ]);
    }
  };

  const withdrawApplication = (targetId: number, type: 'internship' | 'hackathon') => {
    setApplications(prev => prev.filter(a => !(a.targetId === targetId && a.type === type)));
    setNotifications(prev => [
      {
        id: Date.now(),
        message: `Application withdrawn successfully.`,
        timeAgo: 'Just now',
        date: new Date().toISOString().split('T')[0],
        read: false,
        category: 'applications',
        type: 'status_update',
        relatedId: targetId,
      },
      ...prev,
    ]);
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
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addInternship = (internship: Internship) => {
    setInternships(prev => [internship, ...prev]);
  };

  const addHackathon = (hackathon: Hackathon) => {
    setHackathons(prev => [hackathon, ...prev]);
  };

  return (
    <DataContext.Provider
      value={{
        internships,
        hackathons,
        applications,
        savedInternships,
        savedHackathons,
        notifications,
        applyToInternship,
        registerForHackathon,
        withdrawApplication,
        toggleSaveInternship,
        toggleSaveHackathon,
        markNotificationRead,
        markAllNotificationsRead,
        addInternship,
        addHackathon,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
