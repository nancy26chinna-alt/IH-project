import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Calendar, Bookmark, ArrowRight, X, Filter } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useData } from '../context/DataContext';

const Internships: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { internships, savedInternships, toggleSaveInternship, applications } = useData();

  // Filter States - Default to all/empty so full catalogue is visible and search works accurately
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [locationQuery, setLocationQuery] = useState(searchParams.get('location') || '');
  const [sortBy, setSortBy] = useState('recommended');

  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [stipendType, setStipendType] = useState<string>('Any');
  const [maxStipend, setMaxStipend] = useState<number>(50000);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('Immediate');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [expandedSkillIds, setExpandedSkillIds] = useState<number[]>([]);

  // Sync search input with searchParams changes
  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Available filters options
  const modeOptions = ['Remote', 'Hybrid', 'On-site'];
  const durationOptions = ['1 - 3 months', '3 - 6 months', '6+ months'];
  const jobTypeOptions = ['Full-time', 'Part-time', 'Flexible'];
  const skillOptions = ['Web Development', 'React', 'Python', 'UI/UX', 'Data Analytics', 'JavaScript', 'Java'];

  // Toggle helpers
  const toggleMode = (mode: string) => {
    setSelectedModes(prev =>
      prev.includes(mode) ? prev.filter(m => m !== mode) : [...prev, mode]
    );
  };

  const toggleDuration = (dur: string) => {
    setSelectedDurations(prev =>
      prev.includes(dur) ? prev.filter(d => d !== dur) : [...prev, dur]
    );
  };

  const toggleJobType = (jt: string) => {
    setSelectedJobTypes(prev =>
      prev.includes(jt) ? prev.filter(j => j !== jt) : [...prev, jt]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const resetAllFilters = () => {
    setSelectedModes([]);
    setStipendType('Any');
    setMaxStipend(50000);
    setSelectedDurations([]);
    setSelectedJobTypes([]);
    setSelectedSkills([]);
    setExperienceLevel('');
    setSearchQuery('');
    setLocationQuery('');
  };

  // Filter logic
  const filteredInternships = useMemo(() => {
    return internships.filter(item => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchCompany = item.company.toLowerCase().includes(q);
        const matchSkills = item.skills.some(s => s.toLowerCase().includes(q));
        if (!matchTitle && !matchCompany && !matchSkills) return false;
      }

      // Location
      if (locationQuery.trim()) {
        const loc = locationQuery.toLowerCase();
        if (!item.location.toLowerCase().includes(loc) && !item.mode.toLowerCase().includes(loc)) {
          return false;
        }
      }

      // Mode
      if (selectedModes.length > 0) {
        const matchMode = selectedModes.some(m => {
          if (m === 'On-site') return item.mode.toLowerCase().includes('offline') || item.mode.toLowerCase().includes('on-site');
          return item.mode.toLowerCase().includes(m.toLowerCase());
        });
        if (!matchMode) return false;
      }

      // Stipend Type
      if (stipendType === 'Paid' && !item.paid) return false;
      if (stipendType === 'Unpaid' && item.paid) return false;

      // Max Stipend
      if (item.stipend > maxStipend) return false;

      // Skills
      if (selectedSkills.length > 0) {
        const hasSkill = selectedSkills.some(s => {
          if (s === 'Web Development') {
            return item.skills.some(sk => ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Frontend'].includes(sk));
          }
          return item.skills.some(sk => sk.toLowerCase().includes(s.toLowerCase()));
        });
        if (!hasSkill) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'highest') return b.stipend - a.stipend;
      if (sortBy === 'latest') return b.id - a.id;
      return a.id - b.id;
    });
  }, [internships, searchQuery, locationQuery, selectedModes, stipendType, maxStipend, selectedSkills, sortBy]);

  // Active filter chips
  const activeChips = [
    ...selectedModes.map(m => ({ label: m, onRemove: () => toggleMode(m) })),
    ...(stipendType !== 'Any' ? [{ label: stipendType, onRemove: () => setStipendType('Any') }] : []),
    ...selectedSkills.map(s => ({ label: s, onRemove: () => toggleSkill(s) })),
  ];

  return (
    <div className="min-h-screen bg-slate-50/50">
      
      {/* ─── Top Banner Section ───────────────────────────── */}
      <section className="bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/50 border-b border-slate-200/80 py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-left">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60">
                Build Your Career
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                Find Your Next <span className="text-[#0B63F6]">Internship</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-500 max-w-xl">
                Explore roles that match your skills and career goals with verified industry leaders.
              </p>
            </div>

            {/* Stylized Laptop Graphic */}
            <div className="hidden md:flex items-center justify-center relative w-64 h-36">
              <div className="w-56 h-32 rounded-2xl bg-gradient-to-tr from-[#0B63F6] to-sky-400 p-3 shadow-xl text-white flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                  </div>
                  <span className="text-xs font-mono font-bold tracking-wider opacity-90">&lt;/&gt;</span>
                </div>
                <div className="text-center font-bold text-sm tracking-wide">
                  💼 Top Tech Internships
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
            {filteredInternships.length} internships found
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
              <h2 className="text-base font-bold text-slate-900">Refine internships</h2>
              <button
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#0B63F6] hover:underline cursor-pointer"
              >
                Reset all
              </button>
            </div>

            <div className="space-y-6 text-left">
              {/* Work Mode */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Work mode
                </label>
                <div className="flex rounded-xl bg-slate-100 p-1">
                  {modeOptions.map(mode => {
                    const active = selectedModes.includes(mode);
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => toggleMode(mode)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          active
                            ? 'bg-white text-[#0B63F6] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stipend Radio */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Stipend
                </label>
                <div className="space-y-2">
                  {['Paid', 'Unpaid', 'Any'].map(opt => (
                    <label key={opt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="stipendType"
                        checked={stipendType === opt}
                        onChange={() => setStipendType(opt)}
                        className="text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Monthly Stipend Slider */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  <span>Monthly stipend</span>
                  <span className="text-[#0B63F6] font-extrabold normal-case">₹0 - ₹{maxStipend.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="50000"
                  step="5000"
                  value={maxStipend}
                  onChange={e => setMaxStipend(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0B63F6]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>₹0</span>
                  <span>₹50,000</span>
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

              {/* Job Type Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Job type
                </label>
                <div className="space-y-2">
                  {jobTypeOptions.map(jt => (
                    <label key={jt} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedJobTypes.includes(jt)}
                        onChange={() => toggleJobType(jt)}
                        className="rounded-xs text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{jt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Skills Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Skills
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {skillOptions.map(skill => (
                    <label key={skill} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSkills.includes(skill)}
                        onChange={() => toggleSkill(skill)}
                        className="rounded-xs text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{skill}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Experience level
                </label>
                <div className="space-y-2">
                  {['Beginner', 'Intermediate'].map(exp => (
                    <label key={exp} className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="experienceLevel"
                        checked={experienceLevel === exp}
                        onChange={() => setExperienceLevel(exp)}
                        className="text-[#0B63F6] focus:ring-[#0B63F6] h-4 w-4"
                      />
                      <span>{exp}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Start date
                </label>
                <select
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                >
                  <option value="Immediate">Immediate (Within 15 days)</option>
                  <option value="Next Month">Next Month</option>
                  <option value="Flexible">Flexible</option>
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
                    placeholder="Role, company, or skill"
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
                    <option value="recommended">Recommended</option>
                    <option value="latest">Latest</option>
                    <option value="highest">Highest Stipend</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Chips */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-800 mr-1">
                    {filteredInternships.length} internships found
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

            {/* Internships List */}
            <div className="space-y-4">
              {filteredInternships.map(internship => {
                const isSaved = savedInternships.includes(internship.id);
                const isApplied = applications.some(a => a.type === 'internship' && a.targetId === internship.id);

                return (
                  <div
                    key={internship.id}
                    className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-blue-200 transition-all text-left"
                  >
                    <div className="flex items-start justify-between gap-4">
                      
                      {/* Left Company Logo + Details */}
                      <div className="flex items-start gap-4">
                        <BrandLogo name={internship.company} size="lg" />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3
                              onClick={() => navigate(`/internships/${internship.id}`)}
                              className="text-lg font-bold text-slate-900 hover:text-[#0B63F6] transition-colors cursor-pointer"
                            >
                              {internship.title}
                            </h3>
                            {isApplied && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-300 shadow-2xs">
                                Applied ✓
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-slate-500 mt-0.5">
                            {internship.company}
                          </p>

                          {/* Meta Row */}
                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 mt-2">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" /> {internship.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" /> {internship.duration}
                            </span>
                            <span className="font-semibold text-slate-700">
                              💰 {internship.stipendDisplay || `₹${internship.stipend.toLocaleString()}/month`}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bookmark Icon (Green when saved) */}
                      <button
                        onClick={() => toggleSaveInternship(internship.id)}
                        className={`p-2 rounded-xl transition-all ${
                          isSaved
                            ? 'text-emerald-600 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100'
                            : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                        }`}
                        title={isSaved ? 'Remove Bookmark (Saved)' : 'Bookmark Opportunity'}
                      >
                        <Bookmark className={`w-5 h-5 transition-colors ${isSaved ? 'fill-emerald-500 text-emerald-600' : ''}`} />
                      </button>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                      {internship.description}
                    </p>

                    {/* Bottom Row: Tags + View details Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-4 border-t border-slate-100">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(() => {
                          const isExpanded = expandedSkillIds.includes(internship.id);
                          const skillsToShow = isExpanded ? internship.skills : internship.skills.slice(0, 3);
                          return (
                            <>
                              {skillsToShow.map((skill, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600"
                                >
                                  {skill}
                                </span>
                              ))}
                              {internship.skills.length > 3 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setExpandedSkillIds(prev => 
                                      isExpanded ? prev.filter(id => id !== internship.id) : [...prev, internship.id]
                                    );
                                  }}
                                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-[#0B63F6] hover:bg-[#0B63F6] hover:text-white border border-blue-200/80 transition-all cursor-pointer shadow-2xs"
                                  title={isExpanded ? 'Show fewer skills' : 'View all skills'}
                                >
                                  {isExpanded ? 'Show less' : `+${internship.skills.length - 3}`}
                                </button>
                              )}
                            </>
                          );
                        })()}
                      </div>

                      <button
                        onClick={() => navigate(`/internships/${internship.id}`)}
                        className={`inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-all ${
                          isApplied
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white shadow-blue-500/20'
                        }`}
                      >
                        {isApplied ? 'Applied ✓' : 'View details'} <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredInternships.length === 0 && (
                <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
                  <p className="text-base font-bold text-slate-800">No internships match your current filters.</p>
                  <p className="text-xs text-slate-500 mt-1">Try resetting filters to see more results.</p>
                  <button
                    onClick={resetAllFilters}
                    className="mt-4 px-4 py-2 rounded-xl bg-[#0B63F6] text-white text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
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
                <span>Verified Direct Roles</span>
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
                <span>1-Click Reset</span>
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
                <span>All Screen Sizes</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default Internships;
