import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Clock, Trophy, Users, Bookmark, CheckCircle } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import ApplicationModal from '../components/ApplicationModal';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const HackathonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hackathons, savedHackathons, toggleSaveHackathon, applications, withdrawApplication } = useData();
  const { isAuthenticated } = useAuth();

  const [modalOpen, setModalOpen] = useState(false);

  const hackathon = hackathons.find(h => h.id === Number(id)) || hackathons[0];
  const isSaved = hackathon ? savedHackathons.includes(hackathon.id) : false;
  const isRegistered = applications.some(a => a.type === 'hackathon' && a.targetId === hackathon?.id);

  if (!hackathon) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Hackathon not found</h2>
          <button
            onClick={() => navigate('/hackathons')}
            className="mt-4 px-4 py-2 bg-[#0B63F6] text-white rounded-xl text-xs font-semibold"
          >
            Back to Hackathons
          </button>
        </div>
      </div>
    );
  }

  const handleRegisterClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setModalOpen(true);
  };

  const themes = hackathon.themesList || ['AI/ML', 'Web Development', 'IoT', 'Sustainability', 'Healthcare', 'Education'];

  return (
    <div className="min-h-screen bg-slate-50/60 py-8 text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/hackathons')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#0B63F6] hover:border-blue-300 shadow-2xs transition-all hover:-translate-x-0.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0B63F6]" /> Back to Hackathons
          </button>
        </div>

        {/* Hero Card (Dark Navy Style matching Panel 2 in Image 3) */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          
          {/* Subtle glow orb */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
            
            <div className="flex items-start gap-4 sm:gap-6">
              <BrandLogo name={hackathon.organizer} size="xl" className="shadow-lg border-white/20" />
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {hackathon.name}
                  </h1>
                  {isRegistered && (
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-2xs">
                      Registered ✓
                    </span>
                  )}
                  <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {hackathon.status || 'Registration Open'}
                  </span>
                </div>

                <p className="text-sm font-semibold text-slate-300 mt-1">
                  {hackathon.organizer}
                </p>

                {/* Metadata row */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 mt-4 text-xs sm:text-sm text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0B63F6]" /> {hackathon.eventDate || '1 - 2 Nov 2026'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0B63F6]" /> {hackathon.duration || '48 hours'}
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-amber-300">
                    <Trophy className="w-4 h-4 text-amber-400" /> {hackathon.prize}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0B63F6]" /> {hackathon.mode}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#0B63F6]" /> Team: {hackathon.teamSize || '2 - 4 members'}
                  </span>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {(hackathon.skills || ['AI/ML', 'Web Dev', 'IoT']).map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl text-xs font-medium bg-white/10 text-slate-200 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="flex items-center gap-2.5 self-start flex-wrap">
              {isRegistered ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/dashboard?tab=applications')}
                    className="flex items-center gap-1.5 px-4 sm:px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20 cursor-pointer"
                    title="Already registered. Click to view status."
                  >
                    <CheckCircle className="w-4 h-4" /> Registered ✓
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Withdraw registration for ${hackathon.name}?`)) {
                        withdrawApplication(hackathon.id, 'hackathon');
                      }
                    }}
                    className="px-3.5 py-3 rounded-xl font-bold text-xs sm:text-sm border border-red-400/50 bg-red-500/20 text-red-200 hover:bg-red-500/30 transition-all cursor-pointer shadow-2xs"
                    title="Withdraw / Cancel registration"
                  >
                    Withdraw
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="px-7 py-3 rounded-xl font-bold text-sm shadow-md transition-all bg-[#0B63F6] hover:bg-[#0052D9] text-white shadow-blue-500/30 cursor-pointer"
                >
                  Register Now
                </button>
              )}

              <button
                onClick={() => toggleSaveHackathon(hackathon.id)}
                className={`flex items-center gap-1.5 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                  isSaved
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-xs'
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/15'
                }`}
                title={isSaved ? 'Remove Bookmark (Saved)' : 'Save Hackathon'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-400 text-emerald-400' : ''}`} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* About Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">About the Hackathon</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {hackathon.description}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3">
                  Participants will work in cross-functional squads to brainstorm, prototype, and build production-grade solutions evaluated by industry luminaries and academic experts.
                </p>
              </div>

              {/* Themes */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-base font-bold text-slate-900 mb-3.5">Themes &amp; Problem Statements</h3>
                <div className="flex flex-wrap gap-2">
                  {themes.map((theme, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>

              {/* Eligibility */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-base font-bold text-slate-900 mb-3">Eligibility</h3>
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>All college students (UG/PG) enrolled in Indian universities</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Team size: 2 to 4 members with at least one female teammate encouraged</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Open for all streams &amp; inter-college teams are permitted</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Register CTA Card (Matching Panel 2 bottom) */}
            <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/60 to-purple-50/60 rounded-3xl border border-blue-200/70 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0B63F6] flex items-center justify-center font-bold text-lg">
                  🚀
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Interested in this Hackathon?</h4>
                  <p className="text-xs text-slate-600">Register now and be a part of India's biggest innovation challenge.</p>
                </div>
              </div>
              {isRegistered ? (
                <button
                  onClick={() => navigate('/dashboard?tab=applications')}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 flex-shrink-0 flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle className="w-3.5 h-3.5" /> Registered ✓
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="px-6 py-2.5 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex-shrink-0 cursor-pointer"
                >
                  Register Now
                </button>
              )}
            </div>

          </div>

          {/* Right Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Prizes Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" /> Cash Prizes &amp; Awards
              </h3>

              <div className="space-y-2.5">
                <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🥇</span>
                    <span className="text-xs font-bold text-amber-900">1st Place</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-700">{hackathon.prizeFirst || '₹1,00,000'}</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🥈</span>
                    <span className="text-xs font-bold text-slate-800">2nd Place</span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-700">{hackathon.prizeSecond || '₹40,000'}</span>
                </div>

                <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🥉</span>
                    <span className="text-xs font-bold text-orange-900">3rd Place</span>
                  </div>
                  <span className="text-xs font-extrabold text-orange-700">{hackathon.prizeThird || '₹20,000'}</span>
                </div>
              </div>

              <div className="pt-2 text-center">
                <a
                  href={hackathon.website || 'https://sih.gov.in'}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#0B63F6] hover:underline inline-flex items-center gap-1"
                >
                  View Rules &amp; Guidelines →
                </a>
              </div>
            </div>

            {/* Important Dates */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Important Schedule</h3>
              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Registration Ends:</span>
                  <span className="font-semibold text-slate-800">{hackathon.lastDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Idea Submission:</span>
                  <span className="font-semibold text-slate-800">15 Oct 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Grand Finale:</span>
                  <span className="font-semibold text-[#0B63F6]">{hackathon.eventDate || '1-2 Nov 2026'}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Application / Registration Modal */}
      <ApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        item={hackathon}
        type="hackathon"
      />
    </div>
  );
};

export default HackathonDetail;
