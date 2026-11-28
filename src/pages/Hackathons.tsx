import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Calendar, Clock, Trophy, ArrowRight, Bookmark, X, Filter } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useData } from '../context/DataContext';

const Hackathons: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { hackathons, savedHackathons, toggleSaveHackathon, applications } = useData();

  // Filter States - Default to all/empty so full catalogue is visible and search works accurately
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [locationQuery, setLocationQuery] = useState('');
  const [sortBy, setSortBy] = useState('upcoming');

  const [participationType, setParticipationType] = useState<string>('');
  const [teamSize, setTeamSize] = useState<string>('');
  const [statusFilters, setStatusFilters] = useState<string[]>([]);
  const [prizeFilter, setPrizeFilter] = useState<string>('Any prize');
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [eligibility, setEligibility] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('Upcoming 7 days');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync search input with searchParams changes
  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Available filter choices
  const participationTypes = ['Online', 'Offline', 'Hybrid'];
  const teamSizeOptions = ['Individual', '2 - 3 members', '4 - 5 members'];
  const statusOptions = ['Open now', 'Opening soon'];
  const prizeOptions = ['Any prize', '₹1K - ₹10K', '₹10K - ₹50K', '₹50K+'];
  const themeOptions = ['AI/ML', 'Web Development', 'Data Science', 'Cybersecurity', 'Sustainability', 'Open Innovation'];
  const durationOptions = ['24 hours', '48 hours', '3+ days'];
  const eligibilityOptions = ['All students', 'College students', 'Open to all'];

  const toggleStatus = (opt: string) => {
    setStatusFilters(prev =>
      prev.includes(opt) ? prev.filter(s => s !== opt) : [...prev, opt]
    );
  };

  const toggleTheme = (theme: string) => {
    setSelectedThemes(prev =>
      prev.includes(theme) ? prev.filter(t => t !== theme) : [...prev, theme]
    );
  };

  const toggleDuration = (dur: string) => {
    setSelectedDurations(prev =>
      prev.includes(dur) ? prev.filter(d => d !== dur) : [...prev, dur]
    );
  };

  const resetAllFilters = () => {
    setParticipationType('');
    setTeamSize('');
    setStatusFilters([]);
    setPrizeFilter('Any prize');
    setSelectedThemes([]);
    setSelectedDurations([]);
    setEligibility('');
    setSearchQuery('');
    setLocationQuery('');
  };

  const filteredHackathons = useMemo(() => {
    return hackathons.filter(h => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = h.name.toLowerCase().includes(q);
        const matchOrg = h.organizer.toLowerCase().includes(q);
        const matchTheme = h.theme.toLowerCase().includes(q);
        if (!matchName && !matchOrg && !matchTheme) return false;
      }

      // Location / Mode
      if (locationQuery.trim()) {
        const loc = locationQuery.toLowerCase();
        if (!h.venue.toLowerCase().includes(loc) && !h.mode.toLowerCase().includes(loc)) {
          return false;
        }
      }

      // Participation type
      if (participationType && !h.mode.toLowerCase().includes(participationType.toLowerCase())) {
        return false;
      }

      // Status
      if (statusFilters.length > 0) {
        if (statusFilters.includes('Open now') && h.status !== 'Registration Open') return false;
        if (statusFilters.includes('Opening soon') && h.status !== 'Starting Soon') return false;
      }

      // Themes
      if (selectedThemes.length > 0) {
        const hasTheme = selectedThemes.some(t => {
          if (h.themesList) {
            return h.themesList.some(th => th.toLowerCase().includes(t.toLowerCase()));
          }
          return h.theme.toLowerCase().includes(t.toLowerCase());
        });
        if (!hasTheme) return false;
      }

      // Duration
      if (selectedDurations.length > 0) {
        if (!selectedDurations.some(d => h.duration?.toLowerCase().includes(d.toLowerCase()))) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'prize') return b.prize.localeCompare(a.prize);
      return a.id - b.id;
    });
  }, [hackathons, searchQuery, locationQuery, participationType, statusFilters, selectedThemes, selectedDurations, sortBy]);

  // Active filter chips
  const activeChips = [
    ...(participationType ? [{ label: participationType, onRemove: () => setParticipationType('') }] : []),
    ...statusFilters.map(s => ({ label: s, onRemove: () => toggleStatus(s) })),
    ...selectedThemes.map(t => ({ label: t, onRemove: () => toggleTheme(t) })),
  ];

  return (
    <div className="min-h-screen bg-slate-50/50">
      
      {/* ─── Top Banner Section ───────────────────────────── */}
      <section className="bg-gradient-to-r from-blue-50/80 via-white to-purple-50/60 border-b border-slate-200/80 py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-left">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60">
                Build • Compete • Grow
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                Discover <span className="text-[#0B63F6]">Hackathons</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-500 max-w-xl">
                Compete, collaborate, and build something meaningful with student developers across India.
              </p>
            </div>

            {/* Stylized Trophy Graphic */}
            <div className="hidden md:flex items-center justify-center relative w-64 h-36">
              <div className="w-56 h-32 rounded-2xl bg-gradient-to-tr from-[#0B63F6] via-indigo-600 to-purple-600 p-3 shadow-xl text-white flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider bg-white/20 px-2 py-0.5 rounded-full">🏆 Grand Finals</span>
                  <span className="text-xs font-mono font-bold tracking-wider opacity-90">&lt;/&gt;</span>
                </div>
                <div className="text-center font-bold text-sm tracking-wide">
                  Smart India Hackathon 2026
                </div>
                <div className="h-1.5 bg-white/30 rounded-full w-3/4 mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Main Content (2-Column Layout) ───────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-4 flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200">
          <span className="text-sm font-bold text-slate-800">
            {filteredHackathons.length} hackathons found
          </span>
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-[#0B63F6] text-xs font-bold"
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Sidebar Filter (4 cols) */}
          <aside className={`lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs ${
            mobileFilterOpen ? 'block' : 'hidden lg:block'
          }`}>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-base font-bold text-slate-900">Filter hackathons</h2>
              <button
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#0B63F6] hover:underline cursor-pointer"
              >
                Reset all
              </button>
            </div>

            <div className="space-y-6 text-left">
              {/* Participation Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Participation type
                </label>
                <div className="flex rounded-xl bg-slate-100 p-1">
                  {participationTypes.map(type => {
                    const active = participationType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setParticipationType(active ? '' : type)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          active
                            ? 'bg-white text-[#0B63F6] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Team Size Radio */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Team size
                </label>
                <div className="space-y-2">
                  {teamSizeOptions.map(opt => (
                    <label key={opt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="teamSize"
                        checked={teamSize === opt}
                        onChange={() => setTeamSize(opt)}
                        className="text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Registration Status Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Registration status
                </label>
                <div className="space-y-2">
                  {statusOptions.map(opt => (
                    <label key={opt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={statusFilters.includes(opt)}
                        onChange={() => toggleStatus(opt)}
                        className="rounded-xs text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Prize Pool Radio */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Prize pool
                </label>
                <div className="space-y-2">
                  {prizeOptions.map(opt => (
                    <label key={opt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="prizePool"
                        checked={prizeFilter === opt}
                        onChange={() => setPrizeFilter(opt)}
                        className="text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Themes Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Themes
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {themeOptions.map(th => (
                    <label key={th} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedThemes.includes(th)}
                        onChange={() => toggleTheme(th)}
                        className="rounded-xs text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{th}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Duration
                </label>
                <div className="space-y-2">
                  {durationOptions.map(dur => (
                    <label key={dur} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedDurations.includes(dur)}
                        onChange={() => toggleDuration(dur)}
                        className="rounded-xs text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{dur}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Eligibility Radio */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Eligibility
                </label>
                <div className="space-y-2">
                  {eligibilityOptions.map(el => (
                    <label key={el} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="eligibility"
                        checked={eligibility === el}
                        onChange={() => setEligibility(el)}
                        className="text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{el}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Event Date Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Event date
                </label>
                <select
                  value={eventDate}
                  onChange={e => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                >
                  <option value="Upcoming 7 days">Upcoming 7 days</option>
                  <option value="This Month">This Month</option>
                  <option value="Next Month">Next Month</option>
                </select>
              </div>

              {/* Show Results Button */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white font-semibold text-xs transition-all shadow-sm shadow-blue-500/20"
              >
                Show results
              </button>
            </div>
          </aside>

          {/* Right Results Column (8 cols) */}
          <main className="lg:col-span-8 space-y-5">
            
            {/* Search, Location, and Sort Top Bar */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search event, theme, or organizer"
                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                  />
                </div>

                {/* Location input */}
                <div className="relative w-full sm:w-44">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={locationQuery}
                    onChange={e => setLocationQuery(e.target.value)}
                    placeholder="Location"
                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                  />
                </div>

                {/* Sort dropdown */}
                <div className="w-full sm:w-40">
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="w-full py-2 px-3 text-xs sm:text-sm text-slate-700 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                  >
                    <option value="upcoming">Upcoming first</option>
                    <option value="prize">Highest Prize</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Chips */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-800 mr-1">
                    {filteredHackathons.length} hackathons found
                  </span>
                  {activeChips.map((chip, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-[#0B63F6] border border-blue-200/60"
                    >
                      {chip.label}
                      <button onClick={chip.onRemove} className="hover:text-blue-900">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                {activeChips.length > 0 && (
                  <button
                    onClick={resetAllFilters}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>

            {/* Hackathon Cards List */}
            <div className="space-y-4">
              {filteredHackathons.map(hackathon => {
                const isSaved = savedHackathons.includes(hackathon.id);
                const isOpen = hackathon.status === 'Registration Open';
                const isRegistered = applications.some(a => a.type === 'hackathon' && a.targetId === hackathon.id);

                return (
                  <div
                    key={hackathon.id}
                    className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-purple-200 transition-all text-left"
                  >
                    <div className="flex items-start justify-between gap-4">
                      
                      {/* Left Logo + Titles */}
                      <div className="flex items-start gap-4">
                        <BrandLogo name={hackathon.organizer} size="lg" />
                        <div>
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h3
                              onClick={() => navigate(`/hackathons/${hackathon.id}`)}
                              className="text-lg font-bold text-slate-900 hover:text-[#0B63F6] transition-colors cursor-pointer"
                            >
                              {hackathon.name}
                            </h3>
                            {isRegistered && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-300 shadow-2xs">
                                Registered ✓
                              </span>
                            )}
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                                isOpen
                                  ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                  : 'bg-amber-50 text-amber-600 border-amber-200'
                              }`}
                            >
                              {hackathon.status || 'Registration Open'}
                            </span>
                          </div>

                          <p className="text-xs font-semibold text-slate-500 mt-1">
                            {hackathon.organizer}
                          </p>

                          {/* Meta Row */}
                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 mt-2.5">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" /> {hackathon.mode}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-slate-400" /> {hackathon.duration || '48 hours'}
                            </span>
                            <span className="font-semibold text-slate-800 flex items-center gap-1">
                              <Trophy className="w-3.5 h-3.5 text-amber-500" /> Prize pool: {hackathon.prize}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bookmark Icon (Green when saved) */}
                      <button
                        onClick={() => toggleSaveHackathon(hackathon.id)}
                        className={`p-2 rounded-xl transition-all ${
                          isSaved
                            ? 'text-emerald-600 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100'
                            : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                        }`}
                        title={isSaved ? 'Remove Bookmark (Saved)' : 'Bookmark Hackathon'}
                      >
                        <Bookmark className={`w-5 h-5 transition-colors ${isSaved ? 'fill-emerald-500 text-emerald-600' : ''}`} />
                      </button>
                    </div>

                    {/* Tags row */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {(hackathon.skills || ['AI/ML', 'Web Dev', 'IoT']).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Deadline and Details row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" /> Deadline: {hackathon.lastDate}
                        </span>
                        <span>•</span>
                        <span>{hackathon.organizer}</span>
                      </div>

                      <button
                        onClick={() => navigate(`/hackathons/${hackathon.id}`)}
                        className={`inline-flex items-center justify-center gap-1 px-5 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all ${
                          isRegistered
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white'
                        }`}
                      >
                        {isRegistered ? 'Registered ✓' : 'View event'} <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </main>
        </div>

        {/* ─── Bottom Highlight Features (Elevated Design) ────── */}
        <section className="mt-16 pt-10 border-t border-slate-200/80">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="group relative p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-[#0B63F6] flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                🎯
              </div>
              <h4 className="text-base font-extrabold text-slate-900 tracking-tight">Role-specific filters</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Tailored filters for internships and hackathons so users can find the right opportunities faster.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0B63F6]">
                <span>National &amp; Collegiate Competitions</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6]" />
              </div>
            </div>

            <div className="group relative p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                🛡️
              </div>
              <h4 className="text-base font-extrabold text-slate-900 tracking-tight">Clear selection &amp; reset</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Selected filters are shown as chips with easy reset options for a smoother experience.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                <span>Instant Filter Clearing</span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              </div>
            </div>

            <div className="group relative p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform" />
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform shadow-2xs">
                📱
              </div>
              <h4 className="text-base font-extrabold text-slate-900 tracking-tight">Responsive layout</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Clean, organized and consistent design across desktop, tablet and mobile devices.
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <span>Optimized Experience</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default Hackathons;
