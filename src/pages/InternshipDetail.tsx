import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, ExternalLink, CheckCircle, Check, MapPin, Mail } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import ApplicationModal from '../components/ApplicationModal';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const InternshipDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { internships, savedInternships, toggleSaveInternship, applications, withdrawApplication } = useData();
  const { isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'benefits' | 'company'>('overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);

  const internship = internships.find(i => i.id === Number(id)) || internships[0];
  const isSaved = internship ? savedInternships.includes(internship.id) : false;
  const isApplied = applications.some(a => a.type === 'internship' && a.targetId === internship?.id);

  if (!internship) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">Internship not found</h2>
          <button
            onClick={() => navigate('/internships')}
            className="mt-4 px-4 py-2 bg-[#0B63F6] text-white rounded-xl text-xs font-semibold"
          >
            Back to Internships
          </button>
        </div>
      </div>
    );
  }

  const handleApplyClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setModalOpen(true);
  };

  const handleTabClick = (tab: 'overview' | 'requirements' | 'benefits' | 'company') => {
    setActiveTab(tab);
    const el = document.getElementById(tab);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/internships')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#0B63F6] hover:border-blue-300 shadow-2xs transition-all hover:-translate-x-0.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0B63F6]" /> Back to Internships
          </button>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs text-left">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            
            <div className="flex items-start gap-4 sm:gap-5">
              <BrandLogo name={internship.company} size="xl" className="shadow-md flex-shrink-0" />
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {internship.title}
                  </h1>
                  {isApplied && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-300 shadow-2xs flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Applied ✓
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-600 mt-1 flex items-center gap-2">
                  <span>{internship.company}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block" />
                  <span>{internship.location} (Remote Allowed)</span>
                </p>

                {/* Skill tags with interactive +2 expand/collapse */}
                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  {(showAllSkills ? internship.skills : internship.skills.slice(0, 3)).map((s, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700">
                      {s}
                    </span>
                  ))}
                  {internship.skills.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setShowAllSkills(!showAllSkills)}
                      className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-blue-50 text-[#0B63F6] hover:bg-[#0B63F6] hover:text-white border border-blue-200/80 transition-all cursor-pointer shadow-2xs"
                      title={showAllSkills ? 'Show fewer skills' : 'Click to see all skills in this role'}
                    >
                      {showAllSkills ? 'Show less' : `+${internship.skills.length - 3}`}
                    </button>
                  )}
                </div>

                {/* Meta details row */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-xs sm:text-sm text-slate-600">
                  <span className="font-bold text-slate-900">
                    💰 {internship.stipendDisplay || `₹${internship.stipend.toLocaleString()}/month`}
                  </span>
                  <span>📅 {internship.duration}</span>
                  <span>💼 {internship.jobType || 'Full-time'}</span>
                </div>
              </div>
            </div>

            {/* Top Right Action Buttons with Apply & Withdraw support */}
            <div className="flex items-center gap-3 self-start flex-wrap">
              {isApplied ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/dashboard?tab=applications')}
                    className="flex items-center gap-1.5 px-4 sm:px-6 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 cursor-pointer"
                    title="Already applied. Click to view status."
                  >
                    <CheckCircle className="w-4 h-4" /> Applied ✓
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Withdraw your application for ${internship.title}?`)) {
                        withdrawApplication(internship.id, 'internship');
                      }
                    }}
                    className="px-3.5 py-3 rounded-xl font-bold text-xs sm:text-sm border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition-all cursor-pointer shadow-2xs"
                    title="Withdraw / Remove your application"
                  >
                    Withdraw
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleApplyClick}
                  className="px-7 py-3 rounded-xl font-bold text-sm shadow-md transition-all bg-[#0B63F6] hover:bg-[#0052D9] text-white shadow-blue-500/20 cursor-pointer"
                >
                  Apply Now
                </button>
              )}

              <button
                onClick={() => toggleSaveInternship(internship.id)}
                className={`flex items-center gap-1.5 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                  isSaved
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 shadow-2xs'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
                title={isSaved ? 'Remove Bookmark (Saved)' : 'Save Opportunity'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-500 text-emerald-600' : ''}`} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs - interactive and navigates directly to sections */}
          <div className="flex items-center gap-6 sm:gap-8 mt-8 border-t border-slate-100 pt-3 text-sm overflow-x-auto">
            {(['overview', 'requirements', 'benefits', 'company'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`py-2 text-xs sm:text-sm font-bold capitalize transition-colors relative flex-shrink-0 cursor-pointer ${
                  activeTab === tab
                    ? 'text-[#0B63F6]'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0B63F6] rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left items-start">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Section 1: Overview */}
            <div id="overview" className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-[#0B63F6] text-sm">📋</span>
                  About the Internship (Overview)
                </h3>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B63F6]">
                  Verified Opening
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>{internship.description}</p>
                <p>
                  As an intern at {internship.company}, you will tackle real customer-facing challenges and collaborate daily with engineering architects, product managers, and design leads. We provide mentorship, hands-on learning resources, and full code review pipelines.
                </p>
              </div>

              {/* Key Responsibilities */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 mb-3">Key Responsibilities</h4>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] mt-2 flex-shrink-0" />
                    <span>Develop new features and fix bugs in modern web interfaces using clean, reusable components.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] mt-2 flex-shrink-0" />
                    <span>Work with cross-functional teams including backend engineers, UX designers, and QA testers.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] mt-2 flex-shrink-0" />
                    <span>Write clean, maintainable, and well-tested code following enterprise best practices.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B63F6] mt-2 flex-shrink-0" />
                    <span>Participate in bi-weekly code reviews, sprint demos, and technical knowledge sharing sessions.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2: Requirements */}
            <div id="requirements" className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 text-sm">🎯</span>
                  Requirements &amp; Qualifications
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2.5">Required Technical Competencies</h4>
                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/70"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-600">
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Academic &amp; Student Prerequisites</h4>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    <span>Degree: B.E / B.Tech / BCA / MCA / B.Sc in Computer Science or related engineering disciplines.</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    <span>Batch: Open for 2024 - 2028 graduating batches (Prefers 2nd, 3rd, Final Year students).</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                    <span>Minimum academic score: 6.0 CGPA / 60% aggregate in current degree.</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Benefits */}
            <div id="benefits" className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 text-sm">🎁</span>
                  Benefits &amp; Perks
                </h3>
                <span className="text-xs font-bold text-emerald-600">Full Intern Package</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                  <p className="font-bold text-slate-900 text-xs sm:text-sm">💰 Competitive Monthly Stipend</p>
                  <p className="text-xs text-slate-600 mt-1">Guaranteed monthly stipend of {internship.stipendDisplay || `₹${internship.stipend.toLocaleString()}`}.</p>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                  <p className="font-bold text-slate-900 text-xs sm:text-sm">📜 Verified Certificate &amp; LOR</p>
                  <p className="text-xs text-slate-600 mt-1">Official internship completion certificate &amp; Letter of Recommendation.</p>
                </div>
                <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100">
                  <p className="font-bold text-slate-900 text-xs sm:text-sm">🚀 Pre-Placement Offer (PPO)</p>
                  <p className="text-xs text-slate-600 mt-1">High-performing interns are evaluated for full-time graduate return offers.</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
                  <p className="font-bold text-slate-900 text-xs sm:text-sm">⏰ Flexible Schedule &amp; Mentorship</p>
                  <p className="text-xs text-slate-600 mt-1">College exam leaves supported + 1-on-1 industry mentor sessions.</p>
                </div>
              </div>
            </div>

            {/* Section 4: Company */}
            <div id="company" className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6 scroll-mt-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-[#0B63F6] text-sm">🏢</span>
                  About {internship.company}
                </h3>
                <button
                  onClick={() => navigate(`/companies/${internship.company.toLowerCase().replace(/\s+/g, '-')}`)}
                  className="text-xs font-bold text-[#0B63F6] hover:underline"
                >
                  View Full Profile →
                </button>
              </div>

              <div className="flex items-start gap-4">
                <BrandLogo name={internship.company} size="lg" />
                <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2">
                  <p className="font-bold text-slate-900">{internship.company} Enterprise Recruitment</p>
                  <p>
                    Leading technology and business organization empowering digital transformation across global markets. Offers structured student internship and talent pipelines.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {internship.location}</span>
                    <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-400" /> careers@{internship.company.toLowerCase().replace(/\s+/g, '')}.com</span>
                  </div>
                </div>
              </div>

              {/* External banner */}
              <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/60 rounded-2xl border border-blue-200/60 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-[#0B63F6] flex items-center justify-center font-bold">
                    💡
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">Want to explore company culture?</h4>
                    <p className="text-xs text-slate-500">Visit their official portal for team insights and career openings.</p>
                  </div>
                </div>
                <a
                  href={internship.applyLink || 'https://google.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-white border border-blue-200 text-[#0B63F6] hover:bg-blue-50 text-xs font-bold flex items-center gap-1.5 flex-shrink-0 shadow-2xs"
                >
                  Visit Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Skills Required Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-3.5">Skills Required</h3>
              <div className="flex flex-wrap gap-2">
                {internship.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-xl text-xs font-semibold bg-blue-50 text-[#0B63F6] border border-blue-200/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Eligibility Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-3.5">
              <h3 className="text-sm font-bold text-slate-900">Eligibility Criteria</h3>
              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2.5">
                  <span>🎓</span>
                  <span>Currently pursuing B.E / B.Tech / BCA / MCA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span>📅</span>
                  <span>Batch: 2024 - 2028 (2nd, 3rd, Final Year)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span>📊</span>
                  <span>Minimum CGPA: 6.0 and above</span>
                </div>
              </div>
            </div>

            {/* Application Deadline Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-2">
              <h3 className="text-sm font-bold text-slate-900">Application Deadline</h3>
              <p className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                <span>🗓️</span> {internship.deadline}
              </p>
              <p className="text-[11px] text-slate-400">Applications reviewed on a rolling basis.</p>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Application Modal */}
      <ApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        item={internship}
        type="internship"
      />
    </div>
  );
};

export default InternshipDetail;

