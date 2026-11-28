import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, GraduationCap, Menu, X, ChevronDown, User, Bookmark, FileText, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.read).length;
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setShowUserMenu(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    setShowSearchModal(false);
    
    if (!query) {
      navigate('/internships');
      return;
    }

    const lowerQ = query.toLowerCase();

    // Smart route detection based on query keywords
    if (lowerQ.includes('hackathon') || lowerQ.includes('techathon') || lowerQ.includes('sih') || lowerQ.includes('compete')) {
      navigate(`/hackathons?search=${encodeURIComponent(query)}`);
    } else if (lowerQ.includes('college') || lowerQ.includes('university') || lowerQ.includes('institute') || lowerQ.includes('company') || lowerQ.includes('companies')) {
      navigate(`/companies?search=${encodeURIComponent(query)}`);
    } else {
      // Search across internships by default but pass query
      navigate(`/internships?search=${encodeURIComponent(query)}`);
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/internships', label: 'Internships' },
    { to: '/hackathons', label: 'Hackathons' },
    { to: '/companies', label: 'Companies' },
    { to: '/colleges', label: 'Colleges' },
    { to: '/about', label: 'About' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            
            {/* Mobile: Menu Button first, then Logo */}
            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <Link to="/" className="flex items-center gap-2 group">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B63F6] text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  SIHH
                </span>
              </Link>
            </div>

            {/* Desktop: Brand Logo + Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B63F6] text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  SIHH
                </span>
              </Link>

              {/* Desktop Nav Links */}
              <div className="flex items-center gap-7">
                {navLinks.map(link => {
                  const active = isActive(link.to);
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`text-sm font-medium transition-colors relative py-1 ${
                        active
                          ? 'text-[#0B63F6] font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0B63F6] rounded-full" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Search Icon Trigger */}
              <button
                onClick={() => setShowSearchModal(true)}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
                title="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              {isAuthenticated ? (
                <>
                  {/* Notifications */}
                  <div className="relative hidden sm:block" ref={notifRef}>
                    <button
                      onClick={() => {
                        setShowNotifications(!showNotifications);
                        setShowUserMenu(false);
                      }}
                      className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
                      title="Notifications"
                    >
                      <Bell className="h-5 w-5" />
                      {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0B63F6] text-[10px] font-bold text-white shadow-xs">
                          {unreadCount}
                        </span>
                      )}
                    </button>

                    {/* Notifications Dropdown */}
                    {showNotifications && (
                      <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white shadow-2xl border border-slate-150 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                          <div>
                            <h3 className="font-bold text-slate-900 text-sm">Notifications</h3>
                            <p className="text-xs text-slate-400">{unreadCount} unread updates</p>
                          </div>
                          {unreadCount > 0 && (
                            <button
                              onClick={markAllNotificationsRead}
                              className="text-xs text-[#0B63F6] hover:underline font-medium"
                            >
                              Mark all as read
                            </button>
                          )}
                        </div>

                        <div className="max-h-72 overflow-y-auto mt-2 divide-y divide-slate-50 space-y-1">
                          {notifications.map(n => (
                            <div
                              key={n.id}
                              onClick={() => markNotificationRead(n.id)}
                              className={`p-2.5 rounded-xl transition-colors cursor-pointer flex items-start gap-3 ${
                                !n.read ? 'bg-blue-50/60 hover:bg-blue-50' : 'hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex h-8 w-8 rounded-full bg-blue-100 text-[#0B63F6] items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                                {n.category === 'events' ? '🏆' : n.category === 'applications' ? '💼' : '🔔'}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={`text-xs ${!n.read ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
                                  {n.message}
                                </p>
                                <span className="text-[10px] text-slate-400 mt-1 block">
                                  {n.timeAgo}
                                </span>
                              </div>
                              {!n.read && (
                                <span className="h-2 w-2 rounded-full bg-[#0B63F6] flex-shrink-0 mt-2" />
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-slate-100 text-center">
                          <Link
                            to="/dashboard?tab=notifications"
                            onClick={() => setShowNotifications(false)}
                            className="text-xs font-semibold text-[#0B63F6] hover:underline"
                          >
                            View All Notifications →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User Profile Menu */}
                  <div className="relative hidden sm:block" ref={userMenuRef}>
                    <button
                      onClick={() => {
                        setShowUserMenu(!showUserMenu);
                        setShowNotifications(false);
                      }}
                      className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B63F6] text-white font-bold text-xs shadow-xs">
                        {user?.name?.charAt(0) || 'N'}
                      </div>
                      <span className="hidden sm:block text-xs font-semibold text-slate-800">
                        {user?.name?.split(' ')[0] || 'Nancy'}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                    </button>

                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-2xl border border-slate-150 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="p-3 border-b border-slate-100 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B63F6] text-white font-bold text-sm">
                            {user?.name?.charAt(0) || 'N'}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                          </div>
                        </div>

                        <div className="py-2 space-y-0.5 text-sm">
                          <Link
                            to="/dashboard"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-[#0B63F6] font-medium"
                          >
                            <User className="w-4 h-4 text-slate-400" /> Dashboard
                          </Link>
                          <Link
                            to="/dashboard?tab=applications"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-[#0B63F6] font-medium"
                          >
                            <FileText className="w-4 h-4 text-slate-400" /> My Applications
                          </Link>
                          <Link
                            to="/dashboard?tab=saved"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-[#0B63F6] font-medium"
                          >
                            <Bookmark className="w-4 h-4 text-slate-400" /> Saved Opportunities
                          </Link>
                          <Link
                            to="/dashboard?tab=profile"
                            onClick={() => setShowUserMenu(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-[#0B63F6] font-medium"
                          >
                            <Settings className="w-4 h-4 text-slate-400" /> Profile &amp; Settings
                          </Link>
                        </div>

                        <div className="pt-2 border-t border-slate-100">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 font-medium text-sm transition-colors"
                          >
                            <LogOut className="w-4 h-4" /> Log out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 rounded-xl text-sm font-semibold text-white bg-[#0B63F6] hover:bg-[#0052D9] shadow-sm hover:shadow-md transition-all"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1 shadow-lg animate-in slide-in-from-top-2 duration-150">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-3 py-2 rounded-xl text-sm font-medium ${
                  isActive(link.to)
                    ? 'bg-blue-50 text-[#0B63F6] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <div className="pt-2 border-t border-slate-100 mt-2 space-y-1">
                <Link
                  to="/dashboard"
                  className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Student Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-2 border-t border-slate-100 mt-2 flex gap-2">
                <Link
                  to="/login"
                  className="flex-1 text-center py-2 text-sm font-semibold text-slate-700 border border-slate-200 rounded-xl"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex-1 text-center py-2 text-sm font-semibold text-white bg-[#0B63F6] rounded-xl"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Global Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 p-4">
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
              <Search className="w-5 h-5 text-slate-400 ml-2" />
              <input
                type="text"
                autoFocus
                placeholder="Search internships, hackathons, companies, skills..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 text-base text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#0B63F6] text-white rounded-xl text-sm font-semibold hover:bg-[#0052D9]"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setShowSearchModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
