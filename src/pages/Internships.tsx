import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData, Internship } from '../context/DataContext';
import Button from '../components/Button';

const statusColors: Record<string, string> = {
  Paid: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Unpaid: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  Online: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Offline: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Hybrid: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

const Badge: React.FC<{ label: string }> = ({ label }) => (
  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[label] || 'bg-slate-700 text-slate-300'}`}>
    {label}
  </span>
);

const InternshipCard: React.FC<{ internship: Internship }> = ({ internship }) => {
  const { applyToInternship, toggleSaveInternship, savedInternships, applications } = useData();
  const isSaved = savedInternships.includes(internship.id);
  const isApplied = applications.some(a => a.internshipId === internship.id);

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-sm
      hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">

      {/* Save Button */}
      <button
        onClick={() => toggleSaveInternship(internship.id)}
        className="absolute right-4 top-4 text-xl transition-transform duration-200 hover:scale-110"
        title={isSaved ? 'Unsave' : 'Save'}
      >
        {isSaved ? '❤️' : '🤍'}
      </button>

      {/* Header */}
      <div className="flex items-start gap-4 pr-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-2xl border border-white/10">
          {internship.logo}
        </div>
        <div>
          <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors">
            {internship.title}
          </h3>
          <p className="text-sm text-slate-400">{internship.company}</p>
        </div>
      </div>

      {/* Description */}
      <p className="mt-3 text-sm text-slate-400 line-clamp-2">{internship.description}</p>

      {/* Badges */}
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge label={internship.paid ? 'Paid' : 'Unpaid'} />
        <Badge label={internship.mode} />
        <span className="inline-flex items-center rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-400">
          📍 {internship.location}
        </span>
        <span className="inline-flex items-center rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-400">
          ⏱ {internship.duration}
        </span>
      </div>

      {/* Skills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {internship.skills.map(s => (
          <span key={s} className="rounded-full bg-violet-500/10 px-2 py-0.5 text-xs text-violet-400 border border-violet-500/20">
            {s}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">Stipend</p>
          <p className="font-semibold text-emerald-400">
            {internship.paid ? `₹${internship.stipend.toLocaleString()}/mo` : 'Unpaid'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Deadline</p>
          <p className="text-xs text-slate-300">{internship.deadline}</p>
        </div>
      </div>

      <Button
        size="sm"
        fullWidth
        className="mt-4"
        variant={isApplied ? 'ghost' : 'primary'}
        onClick={() => !isApplied && applyToInternship(internship)}
        disabled={isApplied}
      >
        {isApplied ? '✅ Applied' : 'Apply Now'}
      </Button>
    </div>
  );
};

const Internships: React.FC = () => {
  const { internships } = useData();
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState('All');
  const [filterPaid, setFilterPaid] = useState('All');
  const [filterLocation, setFilterLocation] = useState('All');

  const locations = ['All', ...Array.from(new Set(internships.map(i => i.location)))];

  const filtered = internships.filter(i => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.company.toLowerCase().includes(search.toLowerCase()) ||
      i.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchMode = filterMode === 'All' || i.mode === filterMode;
    const matchPaid = filterPaid === 'All' || (filterPaid === 'Paid' ? i.paid : !i.paid);
    const matchLoc = filterLocation === 'All' || i.location === filterLocation;
    return matchSearch && matchMode && matchPaid && matchLoc;
  });

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Internship <span className="text-violet-400">Listings</span>
          </h1>
          <p className="mt-1 text-slate-400">Discover internship opportunities near you</p>
        </div>

        {/* Search & Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-64">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              placeholder="Search by skill, company, or role..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          {/* Mode Filter */}
          {['All', 'Online', 'Offline', 'Hybrid'].map(m => (
            <button key={m} onClick={() => setFilterMode(m)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 border
                ${filterMode === m
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'border-slate-700 text-slate-400 hover:border-violet-500 hover:text-violet-400 bg-slate-800/40'}`}>
              {m}
            </button>
          ))}

          {/* Paid Filter */}
          {['All', 'Paid', 'Unpaid'].map(p => (
            <button key={p} onClick={() => setFilterPaid(p)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 border
                ${filterPaid === p
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'border-slate-700 text-slate-400 hover:border-emerald-500 hover:text-emerald-400 bg-slate-800/40'}`}>
              {p}
            </button>
          ))}

          {/* Location Filter */}
          <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500">
            {locations.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        {/* Results Count */}
        <p className="mb-4 text-sm text-slate-400">{filtered.length} internship{filtered.length !== 1 ? 's' : ''} found</p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(i => <InternshipCard key={i.id} internship={i} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-slate-300">No internships found</h3>
            <p className="mt-2 text-slate-500">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Internships;
