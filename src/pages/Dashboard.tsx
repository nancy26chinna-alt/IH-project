import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Bookmark, User as UserIcon, Settings as SettingsIcon, LogOut, 
  Bell, Edit2, X, Check
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import ApplicationModal from '../components/ApplicationModal';
import { useAuth } from '../context/AuthContext';
import { useData, type Internship, type Hackathon } from '../context/DataContext';

const Dashboard: React.FC = () => {
  const { user, updateUser, logout } = useAuth();
  const { 
    applications, savedInternships, savedHackathons, internships, hackathons, 
    notifications, markNotificationRead, toggleSaveInternship, toggleSaveHackathon, withdrawApplication
  } = useData();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Active tab state
  const tabParam = searchParams.get('tab')?.toLowerCase() || 'dashboard';
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applications' | 'saved' | 'profile' | 'notifications' | 'settings'>(
    (tabParam as any) || 'dashboard'
  );

  useEffect(() => {
    if (tabParam) {
      setActiveTab(tabParam as any);
    }
  }, [tabParam]);

  const setTab = (t: string) => {
    setActiveTab(t as any);
    setSearchParams({ tab: t });
  };

  // Application modal state
  const [selectedOpportunity, setSelectedOpportunity] = useState<Internship | Hackathon | null>(null);
  const [opportunityType, setOpportunityType] = useState<'internship' | 'hackathon'>('internship');
  const [modalOpen, setModalOpen] = useState(false);

  // Applications sub-tab
  const [appFilter, setAppFilter] = useState<'all' | 'internships' | 'hackathons'>('internships');

  // Notifications sub-tab
  const [notifFilter, setNotifFilter] = useState<'all' | 'applications' | 'events' | 'system'>('all');

  // Profile Edit Modal State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || 'Nancy James',
    email: user?.email || 'nancy.26052007@gmail.com',
    phone: user?.phone || '+91 98765 43210',
    college: user?.college || 'Jeppiaar Institute of Technology',
    department: user?.department || 'Information Technology',
    year: user?.year || '3rd Year',
    cgpa: user?.cgpa || '8.7',
    skills: user?.skills?.join(', ') || 'Java, Python, HTML, CSS, JavaScript, React, Tailwind CSS, SQL, Git & GitHub',
    interests: user?.interests?.join(', ') || 'Web Development, Data Analytics, Cybersecurity',
  });

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
      college: profileForm.college,
      department: profileForm.department,
      year: profileForm.year,
      cgpa: profileForm.cgpa,
      skills: profileForm.skills.split(',').map(s => s.trim()).filter(Boolean),
      interests: profileForm.interests.split(',').map(s => s.trim()).filter(Boolean),
    });
    setIsEditingProfile(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredApplications = applications.filter(a => {
    if (appFilter === 'internships') return a.type === 'internship';
    if (appFilter === 'hackathons') return a.type === 'hackathon';
    return true;
  });

  const filteredNotifications = notifications.filter(n => {
    if (notifFilter === 'all') return true;
    return n.category === notifFilter;
  });

  const savedInternshipItems = internships.filter(i => savedInternships.includes(i.id));
  const savedHackathonItems = hackathons.filter(h => savedHackathons.includes(h.id));

  // Count metrics for 4 stat cards
  const appliedCount = applications.filter(a => a.type === 'internship').length;
  const registeredHackathonsCount = applications.filter(a => a.type === 'hackathon').length;
  const savedTotal = savedInternships.length + savedHackathons.length;

  return (
    <div className="min-h-screen bg-slate-50/60 py-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ─── Left Sidebar (3 cols) ────────────────────── */}
          <aside className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs">
            
            {/* User Profile Card */}
            <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50/80 mb-6 border border-slate-150">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B63F6] text-white font-black text-base shadow-sm shadow-blue-500/20">
                {user?.name?.charAt(0) || 'N'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">
                  {user?.name || 'Nancy James'}
                </p>
                <p className="text-[11px] font-semibold text-slate-400 capitalize">
                  {user?.role || 'Student'}
                </p>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <nav className="space-y-1 text-xs sm:text-sm font-medium">
              <button
                onClick={() => setTab('dashboard')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-50 text-[#0B63F6] font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => setTab('applications')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                  activeTab === 'applications'
                    ? 'bg-blue-50 text-[#0B63F6] font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4" />
                  <span>My Applications</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-600">
                  {applications.length}
                </span>
              </button>

              <button
                onClick={() => setTab('saved')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                  activeTab === 'saved'
                    ? 'bg-blue-50 text-[#0B63F6] font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Bookmark className="w-4 h-4" />
                  <span>Saved Opportunities</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-slate-600">
                  {savedTotal}
                </span>
              </button>

              <button
                onClick={() => setTab('profile')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
                  activeTab === 'profile'
                    ? 'bg-blue-50 text-[#0B63F6] font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <UserIcon className="w-4 h-4" />
                <span>Profile</span>
              </button>

              <button
                onClick={() => setTab('notifications')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                  activeTab === 'notifications'
                    ? 'bg-blue-50 text-[#0B63F6] font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4" />
                  <span>Notifications</span>
                </div>
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="h-2 w-2 rounded-full bg-[#0B63F6]" />
                )}
              </button>

              <button
                onClick={() => setTab('settings')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
                  activeTab === 'settings'
                    ? 'bg-blue-50 text-[#0B63F6] font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <SettingsIcon className="w-4 h-4" />
                <span>Settings</span>
              </button>

              <div className="pt-4 border-t border-slate-100 mt-4">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </nav>
          </aside>

          {/* ─── Main Content Area (9 cols) ───────────────── */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* VIEW 1: DASHBOARD (Panel 5 in Image 3) */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                
                {/* Welcome Banner */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Welcome back, {user?.name?.split(' ')[0] || 'Nancy'}!
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Here's your journey so far across internships and hackathons.
                  </p>
                </div>

                {/* 4 Stat Metric Cards (Panel 5 Image 3) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {/* Card 1: Applied Internships */}
                  <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0B63F6]">
                        {appliedCount}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0B63F6] flex items-center justify-center font-bold text-sm">
                        💼
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">Applied Internships</p>
                  </div>

                  {/* Card 2: Registered Hackathons */}
                  <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                        {registeredHackathonsCount}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                        🏆
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">Registered Hackathons</p>
                  </div>

                  {/* Card 3: Saved Opportunities */}
                  <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-indigo-600">
                        {savedTotal}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                        ❤️
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">Saved Opportunities</p>
                  </div>

                  {/* Card 4: Upcoming Events */}
                  <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-amber-600">
                        1
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">
                        ⏰
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">Upcoming Events</p>
                  </div>
                </div>

                {/* 2-Column Section: Latest Opportunities & Upcoming Events */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left: Latest Opportunities */}
                  <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900">Latest Opportunities</h3>
                      <Link to="/internships" className="text-xs font-bold text-[#0B63F6] hover:underline">
                        View all →
                      </Link>
                    </div>

                    <div className="space-y-3">
                      {internships.slice(0, 3).map(item => (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-2xl border border-slate-150 hover:border-blue-200 transition-all flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <BrandLogo name={item.company} size="sm" />
                            <div className="min-w-0">
                              <h4
                                onClick={() => navigate(`/internships/${item.id}`)}
                                className="text-xs font-bold text-slate-900 truncate hover:text-[#0B63F6] cursor-pointer"
                              >
                                {item.title}
                              </h4>
                              <p className="text-[11px] text-slate-500">
                                {item.company} • {item.mode}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedOpportunity(item);
                              setOpportunityType('internship');
                              setModalOpen(true);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-[11px] font-bold flex-shrink-0 shadow-2xs"
                          >
                            Apply Now
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Upcoming Events */}
                  <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900">Upcoming Events</h3>
                      <Link to="/hackathons" className="text-xs font-bold text-[#0B63F6] hover:underline">
                        View all →
                      </Link>
                    </div>

                    <div className="space-y-3">
                      {hackathons.slice(0, 3).map(h => (
                        <div
                          key={h.id}
                          className="p-3.5 rounded-2xl border border-slate-150 hover:border-purple-200 transition-all flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <BrandLogo name={h.organizer} size="sm" />
                            <div className="min-w-0">
                              <h4
                                onClick={() => navigate(`/hackathons/${h.id}`)}
                                className="text-xs font-bold text-slate-900 truncate hover:text-[#0B63F6] cursor-pointer"
                              >
                                {h.name}
                              </h4>
                              <p className="text-[11px] text-slate-500">
                                {h.eventDate || h.lastDate} • {h.mode}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedOpportunity(h);
                              setOpportunityType('hackathon');
                              setModalOpen(true);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-[11px] font-bold flex-shrink-0 shadow-2xs"
                          >
                            Register
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom Banner (Build Your Future) */}
                <div className="rounded-3xl bg-gradient-to-r from-amber-50/70 via-blue-50/60 to-blue-50/90 border border-blue-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl">
                      🏆
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Build Your Future</h3>
                      <p className="text-xs text-slate-500">Gain real-world experience, build verified projects, and grow your skills.</p>
                    </div>
                  </div>
                  <Link
                    to="/internships"
                    className="px-5 py-2.5 rounded-xl bg-[#0B63F6] text-white text-xs font-bold hover:bg-[#0052D9] transition-all shadow-xs flex-shrink-0"
                  >
                    Explore Opportunities →
                  </Link>
                </div>

              </div>
            )}

            {/* VIEW 2: MY APPLICATIONS (Panel 6 in Image 3) */}
            {activeTab === 'applications' && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">My Applications</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Track status of your applications and event registrations.</p>
                  </div>

                  {/* Tabs: Internships | Hackathons | All */}
                  <div className="flex items-center bg-slate-100 p-1 rounded-full">
                    {(['internships', 'hackathons', 'all'] as const).map(tab => (
                      <button
                        key={tab}
                        onClick={() => setAppFilter(tab)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                          appFilter === tab
                            ? 'bg-[#0B63F6] text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Applications Table / Cards */}
                <div className="space-y-3">
                  {filteredApplications.map(app => {
                    const statusClass = 
                      app.status === 'Shortlisted' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                      app.status === 'Under Review' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                      app.status === 'Registered' ? 'bg-cyan-50 text-cyan-700 border-cyan-200' :
                      'bg-slate-100 text-slate-600 border-slate-200';

                    return (
                      <div
                        key={app.id}
                        className="p-4 rounded-2xl border border-slate-150 hover:border-blue-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <BrandLogo name={app.companyOrEvent} size="md" />
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">{app.title}</h4>
                            <p className="text-xs text-slate-500">{app.companyOrEvent} • Applied: {app.appliedDate}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-center flex-wrap">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusClass}`}>
                            {app.status}
                          </span>

                          <button
                            onClick={() => {
                              if (app.type === 'internship') navigate(`/internships/${app.targetId}`);
                              else navigate(`/hackathons/${app.targetId}`);
                            }}
                            className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            View
                          </button>

                          <button
                            onClick={() => {
                              if (window.confirm(`Withdraw application for ${app.title}?`)) {
                                withdrawApplication(app.targetId, app.type);
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                            title="Withdraw application"
                          >
                            Withdraw
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {filteredApplications.length === 0 && (
                    <div className="p-8 text-center text-xs text-slate-500">
                      No applications found in this category.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* VIEW 3: SAVED OPPORTUNITIES */}
            {activeTab === 'saved' && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Saved Opportunities</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Bookmarks you've saved for later.</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                    <Bookmark className="w-4 h-4 fill-emerald-500 text-emerald-600" />
                    <span>{savedInternshipItems.length + savedHackathonItems.length} Saved</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500" /> Saved Internships ({savedInternshipItems.length})
                    </h3>
                    <div className="space-y-3">
                      {savedInternshipItems.map(item => (
                        <div
                          key={item.id}
                          className="p-4 rounded-2xl border border-slate-150 hover:border-blue-300 hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                        >
                          <div className="flex items-center gap-3.5">
                            <BrandLogo name={item.company} size="md" />
                            <div>
                              <h4
                                onClick={() => navigate(`/internships/${item.id}`)}
                                className="text-sm font-bold text-slate-900 hover:text-[#0B63F6] cursor-pointer"
                              >
                                {item.title}
                              </h4>
                              <p className="text-xs text-slate-500">{item.company} • {item.location} • {item.duration}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-center">
                            <button
                              onClick={() => toggleSaveInternship(item.id)}
                              className="p-2 rounded-xl text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                              title="Remove Bookmark"
                            >
                              <Bookmark className="w-4 h-4 fill-emerald-500" />
                            </button>
                            <button
                              onClick={() => navigate(`/internships/${item.id}`)}
                              className="px-4 py-2 bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-semibold rounded-xl shadow-xs transition-all"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      ))}
                      {savedInternshipItems.length === 0 && (
                        <p className="text-xs text-slate-400 py-2">No saved internships.</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-500" /> Saved Hackathons ({savedHackathonItems.length})
                    </h3>
                    <div className="space-y-3">
                      {savedHackathonItems.map(h => (
                        <div
                          key={h.id}
                          className="p-4 rounded-2xl border border-slate-150 hover:border-purple-300 hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                        >
                          <div className="flex items-center gap-3.5">
                            <BrandLogo name={h.organizer} size="md" />
                            <div>
                              <h4
                                onClick={() => navigate(`/hackathons/${h.id}`)}
                                className="text-sm font-bold text-slate-900 hover:text-[#0B63F6] cursor-pointer"
                              >
                                {h.name}
                              </h4>
                              <p className="text-xs text-slate-500">{h.organizer} • {h.mode} • Prize: {h.prize}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-center">
                            <button
                              onClick={() => toggleSaveHackathon(h.id)}
                              className="p-2 rounded-xl text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                              title="Remove Bookmark"
                            >
                              <Bookmark className="w-4 h-4 fill-emerald-500" />
                            </button>
                            <button
                              onClick={() => navigate(`/hackathons/${h.id}`)}
                              className="px-4 py-2 bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-semibold rounded-xl shadow-xs transition-all"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      ))}
                      {savedHackathonItems.length === 0 && (
                        <p className="text-xs text-slate-400 py-2">No saved hackathons.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 4: PROFILE PAGE (Enhanced with rich UX colors & visualization) */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                
                {/* Hero Profile Card with Vibrant Gradient Background */}
                <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="relative">
                        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-[#0B63F6] font-black text-3xl shadow-xl border-2 border-white/60">
                          {user?.name?.charAt(0) || 'N'}
                        </div>
                        <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white text-xs shadow-md border-2 border-white" title="Verified Profile">
                          ✓
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-2xl font-extrabold text-white tracking-tight">{user?.name || 'Nancy James'}</h2>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/20 text-white border border-white/30 backdrop-blur-xs">
                            Active Student
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-blue-100 mt-1">
                          {user?.department || 'Information Technology'} • {user?.college || 'Jeppiaar Institute of Technology'}
                        </p>
                        
                        {/* Contact Chips with soft translucent glass styling */}
                        <div className="flex flex-wrap items-center gap-2 mt-3.5 text-xs">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white backdrop-blur-xs border border-white/15">
                            ✉️ {user?.email || 'nancy.26052007@gmail.com'}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white backdrop-blur-xs border border-white/15">
                            📞 {user?.phone || '+91 98765 43210'}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white backdrop-blur-xs border border-white/15">
                            📍 Chennai, India
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-blue-50 text-[#0B63F6] text-xs font-bold shadow-md transition-all self-start cursor-pointer hover:scale-102"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit Profile
                    </button>
                  </div>

                  {/* Quick Profile Metric Stats Row */}
                  <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/20 text-center">
                    <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-xs">
                      <p className="text-xl font-black text-white">{applications.length}</p>
                      <p className="text-[11px] font-medium text-blue-200 uppercase tracking-wider">Total Applications</p>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-xs">
                      <p className="text-xl font-black text-emerald-300">
                        {applications.filter(a => a.status === 'Shortlisted' || a.status === 'Selected').length}
                      </p>
                      <p className="text-[11px] font-medium text-blue-200 uppercase tracking-wider">Shortlisted</p>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-xs">
                      <p className="text-xl font-black text-amber-300">
                        {applications.filter(a => a.type === 'hackathon').length}
                      </p>
                      <p className="text-[11px] font-medium text-blue-200 uppercase tracking-wider">Hackathons</p>
                    </div>
                  </div>
                </div>

                {/* 2-Column Grid: Education & Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Education Card with Rich Tint */}
                  <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-[#0B63F6] text-sm">🎓</span>
                        Education &amp; Academics
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                        CGPA: {user?.cgpa || '8.7'} / 10
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50/60 to-indigo-50/40 border border-blue-100 space-y-2">
                      <p className="font-bold text-slate-900 text-sm">
                        B.Tech in {user?.department || 'Information Technology'}
                      </p>
                      <p className="text-xs text-slate-600 flex items-center gap-1.5">
                        🏛️ {user?.college || 'Jeppiaar Institute of Technology, Chennai'}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-2 text-xs font-semibold">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#0B63F6] font-bold shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] inline-block" />
                          {user?.year || '3rd Year'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 font-bold shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 inline-block" />
                          Batch of 2024 – 2028
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Skills Card with Rich Color Badges */}
                  <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 text-sm">⚡</span>
                        Technical Skills
                      </h3>
                      <span className="text-xs font-semibold text-slate-400">
                        {(user?.skills || ['Java', 'Python', 'React']).length} verified
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(user?.skills || [
                        'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'SQL', 'Git & GitHub'
                      ]).map((skill, i) => {
                        const colors = [
                          'bg-blue-50 text-[#0B63F6] border-blue-200/70',
                          'bg-indigo-50 text-indigo-700 border-indigo-200/70',
                          'bg-purple-50 text-purple-700 border-purple-200/70',
                          'bg-emerald-50 text-emerald-700 border-emerald-200/70',
                          'bg-amber-50 text-amber-800 border-amber-200/70',
                        ];
                        const colorClass = colors[i % colors.length];
                        return (
                          <span
                            key={i}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${colorClass} shadow-2xs hover:scale-105 transition-transform`}
                          >
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Interests & Career Focus Card */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-100 text-purple-600 text-sm">🎯</span>
                      Career Interests &amp; Focus Areas
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {(user?.interests || ['Web Development', 'Data Analytics', 'Cybersecurity', 'Cloud Computing', 'AI / ML']).map((int, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-800 border border-purple-200/80 shadow-2xs flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        {int}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* VIEW 5: NOTIFICATIONS (Panel 8 in Image 3) */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Notifications</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Stay up to date with application reviews and deadlines.</p>
                  </div>

                  {/* Filter tabs: All | Applications | Events | System */}
                  <div className="flex items-center bg-slate-100 p-1 rounded-full">
                    {(['all', 'applications', 'events', 'system'] as const).map(tab => (
                      <button
                        key={tab}
                        onClick={() => setNotifFilter(tab)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                          notifFilter === tab
                            ? 'bg-[#0B63F6] text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notification Items */}
                <div className="space-y-3">
                  {filteredNotifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer ${
                        !n.read
                          ? 'bg-blue-50/50 border-blue-200'
                          : 'bg-white border-slate-150 hover:bg-slate-50'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-2xl bg-blue-100 text-[#0B63F6] flex items-center justify-center font-bold flex-shrink-0">
                        {n.category === 'events' ? '🏆' : n.category === 'applications' ? '💼' : '🔔'}
                      </div>
                      <div className="flex-1">
                        <p className={`text-xs sm:text-sm ${!n.read ? 'font-bold text-slate-900' : 'text-slate-700'}`}>
                          {n.message}
                        </p>
                        <span className="text-[11px] text-slate-400 mt-1 block">
                          {n.timeAgo}
                        </span>
                      </div>
                      {!n.read && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#0B63F6] flex-shrink-0 mt-2" />
                      )}
                    </div>
                  ))}

                  {filteredNotifications.length === 0 && (
                    <p className="text-xs text-slate-500 text-center py-6">No notifications in this category.</p>
                  )}
                </div>
              </div>
            )}

            {/* VIEW 6: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Account Settings</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Manage preferences and profile visibility.</p>
                </div>

                <div className="space-y-4 text-xs text-slate-700 max-w-lg">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50">
                    <div>
                      <p className="font-bold">Email Notifications</p>
                      <p className="text-slate-400">Receive alerts when applications are shortlisted</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4 text-[#0B63F6] rounded-xs" />
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50">
                    <div>
                      <p className="font-bold">Recruiter Direct Message</p>
                      <p className="text-slate-400">Allow verified companies to view and contact you</p>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4 text-[#0B63F6] rounded-xs" />
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => alert('Settings updated!')}
                      className="px-5 py-2.5 bg-[#0B63F6] text-white rounded-xl font-bold hover:bg-[#0052D9]"
                    >
                      Save Preferences
                    </button>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>

      </div>

      {/* Edit Profile Modal (Enhanced with rich UX colors & visuals) */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
            
            {/* Modal Header with Gradient */}
            <div className="p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0B63F6] font-black text-xl shadow-md">
                    {profileForm.name?.charAt(0) || 'N'}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight">Edit Student Profile</h3>
                    <p className="text-xs text-blue-100 mt-0.5">Keep your credentials up to date for recruiters</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleProfileSave} className="p-6 space-y-4 text-left overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <span className="text-[#0B63F6]">👤</span> Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-transparent bg-slate-50/50 hover:bg-white transition-all"
                  placeholder="e.g. Nancy James"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <span className="text-indigo-600">🏛️</span> College / University *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.college}
                  onChange={e => setProfileForm({ ...profileForm, college: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-transparent bg-slate-50/50 hover:bg-white transition-all"
                  placeholder="e.g. Jeppiaar Institute of Technology"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-purple-600">🎓</span> Department *
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.department}
                    onChange={e => setProfileForm({ ...profileForm, department: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-transparent bg-slate-50/50 hover:bg-white transition-all"
                    placeholder="e.g. Information Technology"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <span className="text-emerald-600">📊</span> Current CGPA
                  </label>
                  <input
                    type="text"
                    value={profileForm.cgpa}
                    onChange={e => setProfileForm({ ...profileForm, cgpa: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-transparent bg-slate-50/50 hover:bg-white transition-all"
                    placeholder="e.g. 8.7"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <span className="text-amber-600">⚡</span> Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={profileForm.skills}
                  onChange={e => setProfileForm({ ...profileForm, skills: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-transparent bg-slate-50/50 hover:bg-white transition-all"
                  placeholder="e.g. React, Python, JavaScript, SQL"
                />
                <p className="text-[11px] text-slate-400 mt-1">These will appear as badges on your profile and applications.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <span className="text-pink-600">🎯</span> Career Interests (comma separated)
                </label>
                <input
                  type="text"
                  value={profileForm.interests}
                  onChange={e => setProfileForm({ ...profileForm, interests: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] focus:border-transparent bg-slate-50/50 hover:bg-white transition-all"
                  placeholder="e.g. Web Development, AI/ML, Cloud Computing"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Application / Registration Modal */}
      {selectedOpportunity && (
        <ApplicationModal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setSelectedOpportunity(null);
          }}
          item={selectedOpportunity}
          type={opportunityType}
        />
      )}
    </div>
  );
};

export default Dashboard;
