import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Clock, ArrowRight, User, Building2, School } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { useData } from '../context/DataContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { internships, hackathons, applications } = useData();
  const [activeTab, setActiveTab] = useState<'internships' | 'hackathons'>('internships');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<'all' | 'internships' | 'hackathons' | 'companies'>('all');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    setShowSuggestions(false);
    
    if (!query) {
      if (searchCategory === 'hackathons') navigate('/hackathons');
      else if (searchCategory === 'companies') navigate('/companies');
      else if (searchCategory === 'internships') navigate('/internships');
      else navigate('/internships');
      return;
    }

    const lowerQ = query.toLowerCase();

    // Smart route detection based on category or query keywords
    if (searchCategory === 'hackathons' || lowerQ.includes('hackathon') || lowerQ.includes('techathon') || lowerQ.includes('sih') || lowerQ.includes('compete')) {
      navigate(`/hackathons?search=${encodeURIComponent(query)}`);
    } else if (searchCategory === 'companies' || lowerQ.includes('college') || lowerQ.includes('university') || lowerQ.includes('institute') || lowerQ.includes('company')) {
      navigate(`/companies?search=${encodeURIComponent(query)}`);
    } else if (searchCategory === 'internships') {
      navigate(`/internships?search=${encodeURIComponent(query)}`);
    } else {
      // "all" category: search across internships and hackathons - route to the more relevant one
      const internshipMatch = internships.some(i => 
        i.title.toLowerCase().includes(lowerQ) || i.company.toLowerCase().includes(lowerQ) || i.skills.some(s => s.toLowerCase().includes(lowerQ))
      );
      const hackathonMatch = hackathons.some(h => 
        h.name.toLowerCase().includes(lowerQ) || h.organizer.toLowerCase().includes(lowerQ) || (h.skills && h.skills.some(s => s.toLowerCase().includes(lowerQ)))
      );

      if (hackathonMatch && !internshipMatch) {
        navigate(`/hackathons?search=${encodeURIComponent(query)}`);
      } else {
        navigate(`/internships?search=${encodeURIComponent(query)}`);
      }
    }
  };

  // Autocomplete matching items
  const matchingInternships = searchQuery.trim()
    ? internships.filter(i => 
        i.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        i.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 3)
    : [];

  const matchingHackathons = searchQuery.trim()
    ? hackathons.filter(h => 
        h.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        h.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (h.skills && h.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())))
      ).slice(0, 3)
    : [];

  return (
    <div className="min-h-screen bg-white">
      
      {/* ─── Hero Section ─────────────────────────────────── */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#F0F5FF]/70 via-white to-white">
        
        {/* Soft background glow orbs */}
        <div className="absolute top-12 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

        <ResponsiveContainer className="px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Badge: Connect • Learn • Grow — ALL dots uniform same color/size */}
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 text-xs font-semibold text-[#0B63F6] shadow-xs">
                <span>Connect</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] inline-block flex-shrink-0" />
                <span>Learn</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] inline-block flex-shrink-0" />
                <span>Grow</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 leading-[1.15] sm:leading-[1.12]">
                Student <span className="text-[#0B63F6]">Internship</span> &amp;
                <br />
                Hackathon <span className="text-[#0B63F6]">Hub</span>
              </h1>

              {/* Subtitles with uniform bullet */}
              <div>
                <p className="text-base sm:text-xl font-bold text-slate-800">
                  One platform. Endless opportunities.
                </p>
                <p className="mt-2 text-xs sm:text-base text-slate-500 max-w-xl leading-relaxed">
                  Find internships, participate in hackathons, and connect with top companies and colleges <span className="inline-block mx-1.5 text-[#0B63F6] font-bold">•</span> all in one place.
                </p>
              </div>

              {/* Interactive Search Bar with Category Switcher & Autocomplete */}
              <div className="pt-2 relative max-w-xl" ref={searchContainerRef}>
                <form
                  onSubmit={handleSearch}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white border border-slate-200/90 shadow-lg shadow-blue-500/8 rounded-2xl sm:rounded-full p-2 sm:p-1.5 gap-2 sm:gap-1 transition-all focus-within:ring-2 focus-within:ring-[#0B63F6] focus-within:border-transparent"
                >
                  {/* Category Pill Dropdown */}
                  <div className="flex items-center flex-1 min-w-0">
                    <select
                      value={searchCategory}
                      onChange={e => setSearchCategory(e.target.value as any)}
                      className="bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold py-2 sm:py-2 px-3 rounded-xl sm:rounded-full border-none focus:outline-none cursor-pointer flex-shrink-0 transition-colors"
                    >
                      <option value="all">All</option>
                      <option value="internships">Internships</option>
                      <option value="hackathons">Hackathons</option>
                      <option value="companies">Companies</option>
                    </select>

                    <Search className="w-4 h-4 text-slate-400 ml-2.5 flex-shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onFocus={() => setShowSuggestions(true)}
                      onChange={e => {
                        setSearchQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      placeholder="Search internships, hackathons, companies..."
                      className="w-full px-2.5 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl sm:rounded-full bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs sm:text-sm font-bold transition-all shadow-sm shadow-blue-500/20 flex-shrink-0 cursor-pointer text-center"
                  >
                    Search
                  </button>
                </form>

                {/* Instant Suggestions Dropdown */}
                {showSuggestions && searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="space-y-2">
                      {matchingInternships.length > 0 && (
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Internships</p>
                          {matchingInternships.map(item => (
                            <div
                              key={item.id}
                              onClick={() => {
                                setShowSuggestions(false);
                                navigate(`/internships/${item.id}`);
                              }}
                              className="flex items-center justify-between p-2 rounded-xl hover:bg-blue-50/70 cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2.5">
                                <BrandLogo name={item.company} size="sm" />
                                <div>
                                  <p className="text-xs font-bold text-slate-800">{item.title}</p>
                                  <p className="text-[11px] text-slate-400">{item.company} • {item.location}</p>
                                </div>
                              </div>
                              <span className="text-[11px] font-semibold text-[#0B63F6]">View →</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {matchingHackathons.length > 0 && (
                        <div className="pt-2 border-t border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Hackathons</p>
                          {matchingHackathons.map(h => (
                            <div
                              key={h.id}
                              onClick={() => {
                                setShowSuggestions(false);
                                navigate(`/hackathons/${h.id}`);
                              }}
                              className="flex items-center justify-between p-2 rounded-xl hover:bg-purple-50/70 cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2.5">
                                <BrandLogo name={h.organizer} size="sm" />
                                <div>
                                  <p className="text-xs font-bold text-slate-800">{h.name}</p>
                                  <p className="text-[11px] text-slate-400">{h.organizer} • {h.mode}</p>
                                </div>
                              </div>
                              <span className="text-[11px] font-semibold text-purple-600">View →</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {matchingInternships.length === 0 && matchingHackathons.length === 0 && (
                        <div className="p-3 text-center text-xs text-slate-500">
                          Press Enter or click Search to find opportunities matching "<strong>{searchQuery}</strong>"
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Filter Tags - UNIFORM cohesive CSS for all 4 */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <Link
                  to="/internships"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50/90 hover:bg-[#0B63F6] text-[#0B63F6] hover:text-white border border-blue-200/80 font-bold transition-all shadow-2xs hover:shadow-sm"
                >
                  🎓 Explore Internships
                </Link>
                <Link
                  to="/hackathons"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50/90 hover:bg-[#0B63F6] text-[#0B63F6] hover:text-white border border-blue-200/80 font-bold transition-all shadow-2xs hover:shadow-sm"
                >
                  💡 Explore Hackathons
                </Link>
                <Link
                  to="/companies"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50/90 hover:bg-[#0B63F6] text-[#0B63F6] hover:text-white border border-blue-200/80 font-bold transition-all shadow-2xs hover:shadow-sm"
                >
                  🏢 Top Companies
                </Link>
                <Link
                  to="/colleges"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50/90 hover:bg-[#0B63F6] text-[#0B63F6] hover:text-white border border-blue-200/80 font-bold transition-all shadow-2xs hover:shadow-sm"
                >
                  🏛️ Top Colleges
                </Link>
              </div>
            </div>

            {/* Right Visual Graphic Column */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] aspect-[4/4.5] flex items-center justify-center">
                
                {/* Fluid Background Blobs */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#C7D2FE] via-[#BAE6FD] to-[#DDD6FE] rounded-full blur-2xl opacity-60 scale-95" />
                <div className="absolute -top-4 -right-4 w-48 h-48 bg-[#99F6E4]/40 rounded-full blur-xl" />

                {/* Main Hero Student Image */}
                <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white/40 backdrop-blur-xs flex items-center justify-center">
                  <img
                    src="/images/hero-student.jpg"
                    alt="Happy Student Opportunity"
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80';
                    }}
                  />

                  {/* Floating Note: Your Next Opportunity Awaits! */}
                  <div className="absolute top-6 right-4 z-20 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-blue-100 text-center animate-bounce-short">
                    <span className="text-xs font-bold text-[#0B63F6] tracking-tight block">
                      ✨ Your Next Opportunity Awaits! ✨
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Join 50,000+ Students</span>
                  </div>

                  {/* Floating Stat Chip */}
                  <div className="absolute bottom-6 left-4 z-20 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                      ✓
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-900 leading-none">1,200+ Placed</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Top Tech Firms</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </ResponsiveContainer>
      </section>

      {/* ─── 3 Persona Cards Section ──────────────────────── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* For Students with DUAL ACTION BUTTONS (Internships & Hackathons) - BOTH UNIFORM COLOR */}
            <div className="p-8 rounded-3xl bg-[#F0F5FF] border border-blue-100 hover:border-blue-300 transition-all duration-200 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0B63F6] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <User className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">For Students</h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Explore internships and hackathons, build your skills, and grow your career with verified corporate mentors.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <Link
                  to="/internships"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition-all"
                >
                  Explore Internships <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/hackathons"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition-all"
                >
                  Explore Hackathons <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* For Companies */}
            <div className="p-8 rounded-3xl bg-[#F5F3FF] border border-purple-100 hover:border-purple-300 transition-all duration-200 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#7C3AED] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">For Companies</h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Post internship opportunities and find talented students from accredited colleges and technical universities.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/companies"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition-all"
                >
                  Get Started <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* For Colleges */}
            <div className="p-8 rounded-3xl bg-[#ECFDF5] border border-emerald-100 hover:border-emerald-300 transition-all duration-200 group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#059669] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <School className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">For Colleges</h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Host hackathons and showcase your events to a wider audience, increasing participation and industry tie-ups.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/colleges"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition-all"
                >
                  Register Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>
</section>
{/* ─── Featured Opportunities Section ───────────────── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header + Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Featured Opportunities
              </h2>
              {/* Filter pills */}
              <div className="flex items-center bg-slate-100 p-1 rounded-full">
                <button
                  onClick={() => setActiveTab('internships')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeTab === 'internships'
                      ? 'bg-[#0B63F6] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Internships
                </button>
                <button
                  onClick={() => setActiveTab('hackathons')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeTab === 'hackathons'
                      ? 'bg-[#0B63F6] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hackathons
                </button>
              </div>
            </div>

            <Link
              to={activeTab === 'internships' ? '/internships' : '/hackathons'}
              className="inline-flex items-center gap-1 text-sm font-bold text-[#0B63F6] hover:underline"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            
            {activeTab === 'internships' ? (
              <>
                {/* Card 1: Google Software Development Intern */}
                {(() => {
                  const isApplied = applications.some(a => a.type === 'internship' && a.targetId === 1);
                  return (
                    <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <BrandLogo name="Google" size="md" />
                            <span className="font-bold text-slate-800 text-sm">Google</span>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap justify-end">
                            {isApplied && (
                              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                Applied ✓
                              </span>
                            )}
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60">
                              Internship
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-3 hover:text-[#0B63F6] transition-colors cursor-pointer"
                          onClick={() => navigate('/internships/1')}>
                          Software Development Intern
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500 mb-4">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> Remote</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" /> 3 Months</span>
                          <span className="flex items-center gap-1 font-semibold text-slate-700">💰 ₹ 10,000 - 30,000</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">React</span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">JavaScript</span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">Problem Solving</span>
                        </div>
                      </div>

                      <button
                        onClick={() => navigate('/internships/1')}
                        className={`w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all ${
                          isApplied 
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                            : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white'
                        }`}
                      >
                        {isApplied ? 'Applied ✓ (View Status)' : 'View Details'}
                      </button>
                    </div>
                  );
                })()}

                {/* Card 2: TCS Full Stack Developer Intern */}
                {(() => {
                  const isApplied = applications.some(a => a.type === 'internship' && a.targetId === 2);
                  return (
                    <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <BrandLogo name="TCS" size="md" />
                            <span className="font-bold text-slate-800 text-sm">TCS</span>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap justify-end">
                            {isApplied && (
                              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                Applied ✓
                              </span>
                            )}
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60">
                              Internship
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-3 hover:text-[#0B63F6] transition-colors cursor-pointer"
                          onClick={() => navigate('/internships/2')}>
                          Full Stack Developer Intern
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500 mb-4">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> Chennai</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" /> 6 Months</span>
                          <span className="flex items-center gap-1 font-semibold text-slate-700">💰 ₹ 8,000 - 25,000</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">React</span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">Node.js</span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">MongoDB</span>
                        </div>
                      </div>

                      <button
                        onClick={() => navigate('/internships/2')}
                        className={`w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all ${
                          isApplied 
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                            : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white'
                        }`}
                      >
                        {isApplied ? 'Applied ✓ (View Status)' : 'View Details'}
                      </button>
                    </div>
                  );
                })()}

                {/* Card 3: Infosys UI/UX Design Intern */}
                {(() => {
                  const isApplied = applications.some(a => a.type === 'internship' && a.targetId === 4);
                  return (
                    <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <BrandLogo name="Infosys" size="md" />
                            <span className="font-bold text-slate-800 text-sm">Infosys</span>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap justify-end">
                            {isApplied && (
                              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                Applied ✓
                              </span>
                            )}
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60">
                              Internship
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-3 hover:text-[#0B63F6] transition-colors cursor-pointer"
                          onClick={() => navigate('/internships/4')}>
                          UI/UX Design Intern
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500 mb-4">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> Bangalore</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" /> 3 Months</span>
                          <span className="flex items-center gap-1 font-semibold text-slate-700">💰 ₹ 12,000 - 28,000</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">Figma</span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">UI/UX</span>
                          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">Prototyping</span>
                        </div>
                      </div>

                      <button
                        onClick={() => navigate('/internships/4')}
                        className={`w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all ${
                          isApplied 
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                            : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white'
                        }`}
                      >
                        {isApplied ? 'Applied ✓ (View Status)' : 'View Details'}
                      </button>
                    </div>
                  );
                })()}
              </>
            ) : (
              // 3 Featured Hackathons
              <>
                {hackathons.slice(0, 3).map(h => {
                  const isRegistered = applications.some(a => a.type === 'hackathon' && a.targetId === h.id);
                  return (
                    <div key={h.id} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-purple-200 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <BrandLogo name={h.organizer} size="md" />
                            <span className="font-bold text-slate-800 text-sm truncate max-w-[140px]">{h.organizer}</span>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap justify-end">
                            {isRegistered && (
                              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                Registered ✓
                              </span>
                            )}
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-600 border border-purple-200/60">
                              Hackathon
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-3 hover:text-[#0B63F6] transition-colors cursor-pointer"
                          onClick={() => navigate(`/hackathons/${h.id}`)}>
                          {h.name}
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500 mb-4">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {h.mode}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> {h.duration || '48 Hours'}</span>
                          <span className="flex items-center gap-1 font-semibold text-slate-800">🏆 {h.prize}</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {(h.skills || ['AI/ML', 'Web Dev']).slice(0, 3).map((s, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => navigate(`/hackathons/${h.id}`)}
                        className={`w-full py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all ${
                          isRegistered 
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                            : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white'
                        }`}
                      >
                        {isRegistered ? 'Registered ✓ (View Status)' : 'View Details'}
                      </button>
                    </div>
                  );
                })}
              </>
            )}

          </div>
        </div>
      </section>




      {/* ─── Platform Highlights Section ───────────────────── */}
      <section className="py-12 bg-gradient-to-b from-white via-slate-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="group relative p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#0B63F6] flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                🎯
              </div>
              <h4 className="text-base font-extrabold text-slate-900 tracking-tight">Role-specific filters</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Tailored filters for internships and hackathons so users can find the right opportunities faster.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0B63F6]">
                <span>Smart Categorization</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6]" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                🛡️
              </div>
              <h4 className="text-base font-extrabold text-slate-900 tracking-tight">Clear selection &amp; reset</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Selected filters are shown as chips with easy reset options for a smoother experience.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                <span>Instant Feedback</span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                📱
              </div>
              <h4 className="text-base font-extrabold text-slate-900 tracking-tight">Responsive layout</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Clean, organized and consistent design across desktop, tablet and mobile devices.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <span>Mobile &amp; Laptop Ready</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Bottom CTA Banner (Build Your Future) ────────── */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-amber-50/70 via-blue-50/60 to-blue-50/90 border border-blue-100/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-5 text-left">
              <div className="w-14 h-14 rounded-2xl bg-amber-100/90 text-amber-600 flex items-center justify-center flex-shrink-0 text-2xl shadow-xs">
                🏆
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Build Your Future
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Internships, Hackathons, and real-world opportunities — all in one place.
                </p>
              </div>
            </div>

            <Link
              to="/internships"
              className="px-7 py-3 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white font-semibold text-sm shadow-md shadow-blue-500/20 inline-flex items-center gap-2 flex-shrink-0 transition-all"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
