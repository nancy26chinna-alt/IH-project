import React, { useState } from 'react';
import { useData, Hackathon } from '../context/DataContext';

const HackathonCard: React.FC<{ hackathon: Hackathon }> = ({ hackathon }) => {
  const { toggleSaveHackathon, savedHackathons } = useData();
  const isSaved = savedHackathons.includes(hackathon.id);

  return (
    <div className="group relative rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-sm
      hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 flex flex-col">

      {/* Save */}
      <button
        onClick={() => toggleSaveHackathon(hackathon.id)}
        className="absolute right-4 top-4 text-xl transition-transform duration-200 hover:scale-110"
      >
        {isSaved ? '❤️' : '🤍'}
      </button>

      {/* Header */}
      <div className="flex items-start gap-4 pr-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-2xl border border-white/10">
          {hackathon.logo}
        </div>
        <div>
          <h3 className="font-semibold text-white group-hover:text-emerald-300 transition-colors leading-tight">
            {hackathon.name}
          </h3>
          <p className="text-sm text-slate-400">{hackathon.organizer}</p>
        </div>
      </div>

      {/* Description */}
      <p className="mt-3 text-sm text-slate-400 line-clamp-2">{hackathon.description}</p>

      {/* Theme */}
      <div className="mt-3">
        <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          🎯 {hackathon.theme}
        </span>
      </div>

      {/* Info Grid */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-800/60 p-3">
          <p className="text-xs text-slate-500">Prize Pool</p>
          <p className="font-semibold text-yellow-400">{hackathon.prize}</p>
        </div>
        <div className="rounded-lg bg-slate-800/60 p-3">
          <p className="text-xs text-slate-500">Registration</p>
          <p className="font-semibold text-slate-200">
            {hackathon.registrationFee === 0 ? '🆓 Free' : `₹${hackathon.registrationFee}`}
          </p>
        </div>
        <div className="rounded-lg bg-slate-800/60 p-3">
          <p className="text-xs text-slate-500">Mode</p>
          <p className="text-sm font-medium text-slate-300">{hackathon.mode}</p>
        </div>
        <div className="rounded-lg bg-slate-800/60 p-3">
          <p className="text-xs text-slate-500">Last Date</p>
          <p className="text-sm font-medium text-red-400">{hackathon.lastDate}</p>
        </div>
      </div>

      {/* Venue & Eligibility */}
      <div className="mt-3 space-y-1.5">
        <p className="text-xs text-slate-400">📍 {hackathon.venue}</p>
        <p className="text-xs text-slate-400">👥 {hackathon.eligibility}</p>
      </div>

      {/* Register button */}
      <div className="mt-4">
        <button className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700
          py-2.5 text-sm font-semibold text-white transition-all duration-200 shadow-lg shadow-emerald-500/25 active:scale-95">
          Register Now
        </button>
      </div>
    </div>
  );
};

const Hackathons: React.FC = () => {
  const { hackathons } = useData();
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState('All');
  const [filterFee, setFilterFee] = useState('All');

  const filtered = hackathons.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.organizer.toLowerCase().includes(search.toLowerCase()) ||
      h.theme.toLowerCase().includes(search.toLowerCase());
    const matchMode = filterMode === 'All' || h.mode === filterMode;
    const matchFee = filterFee === 'All' || (filterFee === 'Free' ? h.registrationFee === 0 : h.registrationFee > 0);
    return matchSearch && matchMode && matchFee;
  });

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Hackathon <span className="text-emerald-400">Listings</span>
          </h1>
          <p className="mt-1 text-slate-400">Compete, build, and win exciting prizes</p>
        </div>

        {/* Stats Banner */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          {[
            { label: 'Total Hackathons', value: hackathons.length, color: 'text-violet-400' },
            { label: 'Free to Enter', value: hackathons.filter(h => h.registrationFee === 0).length, color: 'text-emerald-400' },
            { label: 'Online Events', value: hackathons.filter(h => h.mode === 'Online').length, color: 'text-blue-400' },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl border border-white/10 bg-slate-900/60 p-4 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-64">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              placeholder="Search by name, organizer, or theme..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800/60 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {['All', 'Online', 'Offline', 'Hybrid'].map(m => (
            <button key={m} onClick={() => setFilterMode(m)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 border
                ${filterMode === m
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'border-slate-700 text-slate-400 hover:border-emerald-500 hover:text-emerald-400 bg-slate-800/40'}`}>
              {m}
            </button>
          ))}

          {['All', 'Free', 'Paid'].map(f => (
            <button key={f} onClick={() => setFilterFee(f)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 border
                ${filterFee === f
                  ? 'bg-yellow-600 text-white border-yellow-600'
                  : 'border-slate-700 text-slate-400 hover:border-yellow-500 hover:text-yellow-400 bg-slate-800/40'}`}>
              {f}
            </button>
          ))}
        </div>

        <p className="mb-4 text-sm text-slate-400">{filtered.length} hackathon{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(h => <HackathonCard key={h.id} hackathon={h} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-slate-300">No hackathons found</h3>
            <p className="mt-2 text-slate-500">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hackathons;
