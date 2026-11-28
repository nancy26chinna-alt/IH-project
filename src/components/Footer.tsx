import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Heart, Mail, Phone, MapPin, Globe, ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] border-t border-slate-800 text-slate-300 mt-20 relative overflow-hidden text-left">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
        
        {/* Top Banner Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-10 border-b border-slate-800/80 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#0B63F6] to-sky-400 text-white shadow-lg shadow-blue-500/20">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-white tracking-tight">SIHH</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  Batch of 2026 Active
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Student Internship &amp; Hackathon Hub</p>
            </div>
          </div>

          {/* Live Platform Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-semibold text-slate-300 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>All systems operational</span>
            <span className="text-slate-500">•</span>
            <span className="text-blue-400 font-bold">1,200+ Verified Opportunities</span>
          </div>
        </div>

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <p className="text-xs text-slate-400 leading-relaxed">
              Student Internship &amp; Hackathon Hub — One platform connecting ambitious students with top tier internships, competitive hackathons, companies, and colleges across India.
            </p>
            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0B63F6] flex-shrink-0" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Verified Recruiters &amp; Campuses Only</span>
              </div>
            </div>
          </div>

          {/* Column 2: Opportunities */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6]" />
              Opportunities
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/internships" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Software Internships
                </Link>
              </li>
              <li>
                <Link to="/internships?mode=Remote" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Remote Internships
                </Link>
              </li>
              <li>
                <Link to="/internships?role=data" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Data Science &amp; AI Roles
                </Link>
              </li>
              <li>
                <Link to="/hackathons" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Upcoming Hackathons
                </Link>
              </li>
              <li>
                <Link to="/hackathons" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Smart India Hackathon 2026
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: For Organizations */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              For Organizations
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/companies" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  For Companies &amp; Recruiters
                </Link>
              </li>
              <li>
                <Link to="/colleges" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  For Colleges &amp; Universities
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Post an Internship
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Host a Hackathon
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  Campus Ambassador Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Support */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Connect &amp; Support
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2.5 text-slate-400">
                <Mail className="w-3.5 h-3.5 text-[#0B63F6] flex-shrink-0" />
                <a href="mailto:support@sihh.edu.in" className="hover:text-white transition-colors">
                  support@sihh.edu.in
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Phone className="w-3.5 h-3.5 text-[#0B63F6] flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400">
                <Globe className="w-3.5 h-3.5 text-[#0B63F6] flex-shrink-0" />
                <a href="https://sihh.edu.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  www.sihh.edu.in
                </a>
              </li>
              <li className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Privacy Policy &amp; Terms →
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Built With Row */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="font-medium text-center sm:text-left">
            © 2026 SIHH (Student Internship &amp; Hackathon Hub). All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 font-medium">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for ambitious students across India.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
