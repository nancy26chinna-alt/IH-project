import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const HackathonRegister: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hackathons, registerForHackathon, applications } = useData();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const hackathon = hackathons.find(h => h.id === Number(id));
  const isAlreadyRegistered = hackathon ? applications.some(a => a.type === 'hackathon' && a.targetId === hackathon.id) : false;

  if (!hackathon) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Hackathon not found.</h2>
          <button
            onClick={() => navigate('/hackathons')}
            className="mt-4 px-4 py-2 bg-[#0B63F6] text-white rounded-xl text-sm font-semibold"
          >
            Back to Hackathons
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      registerForHackathon(hackathon, {});
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        navigate('/dashboard?tab=applications');
      }, 2000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50/60 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Back Button */}
        <button
          onClick={() => navigate(`/hackathons/${hackathon.id}`)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#0B63F6] hover:border-blue-300 shadow-2xs transition-all hover:-translate-x-0.5 cursor-pointer mb-6"
        >
          <ArrowLeft className="w-4 h-4 text-[#0B63F6]" /> Back to Hackathon
        </button>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
          
          {isSubmitted ? (
            <div className="py-10 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-sm">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Registration Confirmed!
              </h3>
              <p className="text-slate-500 text-sm mt-2 max-w-md">
                You have successfully registered for {hackathon.name}. Redirecting to your dashboard...
              </p>
            </div>
          ) : isAlreadyRegistered ? (
            <div className="py-10 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-sm">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Already Registered!
              </h3>
              <p className="text-slate-500 text-sm mt-2 max-w-md">
                You are already registered for {hackathon.name}.
              </p>
              <button
                onClick={() => navigate('/dashboard?tab=applications')}
                className="mt-4 px-6 py-2.5 bg-[#0B63F6] hover:bg-[#0052D9] text-white rounded-xl text-sm font-bold shadow-sm transition-all"
              >
                View Status in Dashboard
              </button>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-6 pb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-700 mb-2">
                  💡 Hackathon Registration
                </div>
                <h1 className="text-2xl font-bold text-slate-900">Register for {hackathon.name}</h1>
                <p className="text-sm text-slate-500 mt-1">Enter your personal details to register. No resume or skills required.</p>
              </div>

              {/* Quick Registration Banner */}
              <div className="px-4 py-2.5 bg-blue-50/60 border border-blue-100/70 rounded-xl flex items-center justify-between text-xs mb-6">
                <span className="font-semibold text-[#0B63F6] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Quick Registration: Personal Details Only
                </span>
                <span className="text-slate-400 text-[11px]">No resume or skills required</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] bg-white"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] bg-white"
                      placeholder="yourname@gmail.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">College *</label>
                    <input
                      type="text"
                      defaultValue={user?.college}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] bg-white"
                      placeholder="Your college name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Department *</label>
                    <input
                      type="text"
                      defaultValue={user?.department}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] bg-white"
                      placeholder="Your department"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Year of Study *</label>
                    <select
                      defaultValue={user?.year || '3rd Year'}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year (Final)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      defaultValue={user?.phone}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6] bg-white"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {/* Team Info */}
                <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 space-y-2">
                  <p className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                    <span>👥 Team Participation</span>
                    <span className="text-[10px] font-normal text-purple-600">(Individual or Team)</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Team Name (Optional)"
                      className="w-full rounded-lg border border-purple-200 px-3 py-1.5 text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <select className="w-full rounded-lg border border-purple-200 px-3 py-1.5 text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Individual (1 Member)</option>
                      <option>Team of 2 Members</option>
                      <option>Team of 3-4 Members</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        Confirm Registration
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HackathonRegister;
