import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-left">
      
      {/* Hero Banner */}
      <section className="py-16 bg-gradient-to-b from-blue-50/70 via-white to-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0B63F6] border border-blue-200/60 text-xs font-semibold">
            <Sparkles className="w-4 h-4" /> About SIHH Platform
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Bridging Students, Industry &amp; Innovation
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Student Internship &amp; Hackathon Hub (SIHH) is India's dedicated talent bridge uniting ambitious students with leading tech enterprises and premier academic institutions.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-[#F0F5FF] border border-blue-100 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0B63F6] flex items-center justify-center font-bold text-xl">
              🎓
            </div>
            <h3 className="text-lg font-bold text-slate-900">For Students</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Discover verified paid internships, participate in national-level hackathons like SIH, and build an industry-ready portfolio with real feedback.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#F5F3FF] border border-purple-100 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xl">
              🏢
            </div>
            <h3 className="text-lg font-bold text-slate-900">For Companies</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Hire pre-screened student developers from thousands of colleges across India with seamless applicant tracking and role-specific filters.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#ECFDF5] border border-emerald-100 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xl">
              🏛️
            </div>
            <h3 className="text-lg font-bold text-slate-900">For Colleges</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Host hackathons, increase institutional prestige, and provide students with direct placement opportunities and industry mentorship.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Counter - Proper Order with Enhanced Visuals */}
      <section className="py-14 bg-gradient-to-b from-slate-50 to-slate-100/80 border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Impact in Numbers
            </h2>
            <p className="text-sm text-slate-500 mt-2">Empowering students across India since 2024</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm text-center hover:shadow-md transition-shadow">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B63F6]">50,000+</p>
              <p className="text-xs font-bold text-slate-600 mt-2 uppercase tracking-wider">Active Students</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm text-center hover:shadow-md transition-shadow">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B63F6]">500+</p>
              <p className="text-xs font-bold text-slate-600 mt-2 uppercase tracking-wider">Hiring Partners</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm text-center hover:shadow-md transition-shadow">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B63F6]">250+</p>
              <p className="text-xs font-bold text-slate-600 mt-2 uppercase tracking-wider">Hackathons Hosted</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm text-center hover:shadow-md transition-shadow">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B63F6]">₹2.5 Cr+</p>
              <p className="text-xs font-bold text-slate-600 mt-2 uppercase tracking-wider">Prize Pools Awarded</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Ready to find your next opportunity?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Create your student profile today and start applying in under 2 minutes.
          </p>
          <div className="pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white font-bold text-sm shadow-md shadow-blue-500/20"
            >
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
