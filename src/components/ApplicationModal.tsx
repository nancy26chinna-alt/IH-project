import React, { useState } from 'react';
import { X, Check, Upload, FileText, ArrowRight, ArrowLeft } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useData, type Internship, type Hackathon } from '../context/DataContext';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: Internship | Hackathon | null;
  type?: 'internship' | 'hackathon';
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  item,
  type = 'internship',
}) => {
  const { user } = useAuth();
  const { applyToInternship, registerForHackathon } = useData();

  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: user?.name || 'Nancy James',
    email: user?.email || 'nancy.26052007@gmail.com',
    phone: user?.phone || '+91 98765 43210',
    college: user?.college || 'Jeppiaar Institute of Technology',
    course: user?.department || 'Information Technology',
    year: user?.year || '3rd Year',
    github: user?.github || 'https://github.com/nancyjames',
    portfolio: user?.portfolio || 'https://nancyjames.dev',
    skills: user?.skills || ['React', 'JavaScript', 'Python', 'Tailwind CSS'],
    resumeName: user?.resume || 'Nancy_James_Resume.pdf',
    statement: 'I am excited to apply for this opportunity to contribute to real-world challenges while advancing my skills in software development.',
  });

  if (!isOpen || !item) return null;

  const isHackathon = type === 'hackathon';
  const itemName = 'title' in item ? item.title : item.name;
  const itemCompany = 'company' in item ? item.company : item.organizer;

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isHackathon) {
      registerForHackathon(item as Hackathon, formData);
    } else {
      applyToInternship(item as Internship, formData);
    }
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setStep(1);
      onClose();
    }, 1800);
  };

  const internshipSteps = [
    { num: 1, title: 'Personal Details' },
    { num: 2, title: 'Skills & Experience' },
    { num: 3, title: 'Resume' },
    { num: 4, title: 'Review' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/70">
          <div className="flex items-center gap-3.5">
            <BrandLogo name={itemCompany} size="lg" />
            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  isHackathon ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {isHackathon ? '💡 Hackathon Registration' : '🎓 Internship Application'}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 leading-snug mt-1">
                {isHackathon ? 'Register for' : 'Apply for'} {itemName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {isHackathon 
                  ? `Enter your personal details to register directly with ${itemCompany}.`
                  : `Complete your application to get started with ${itemCompany}.`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper bar (Only for Internships; Hackathons only require Personal Details) */}
        {!isHackathon ? (
          <div className="px-6 py-3.5 bg-white border-b border-slate-100">
            <div className="flex items-center justify-between">
              {internshipSteps.map((s, index) => (
                <div key={s.num} className="flex items-center gap-2">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                      step > s.num
                        ? 'bg-emerald-600 text-white'
                        : step === s.num
                        ? 'bg-[#0B63F6] text-white shadow-sm shadow-blue-500/20'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:inline ${
                      step === s.num ? 'text-slate-900 font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {s.title}
                  </span>
                  {index < internshipSteps.length - 1 && (
                    <div className="hidden sm:block w-8 h-[2px] bg-slate-200 mx-1" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="px-6 py-2.5 bg-blue-50/50 border-b border-blue-100/70 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0B63F6] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Quick Registration: Personal Details Only
            </span>
            <span className="text-slate-400 text-[11px]">No resume or skills required</span>
          </div>
        )}

        {/* Form Body */}
        {isSubmitted ? (
          <div className="p-10 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-sm">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              {isHackathon ? 'Registration Confirmed!' : 'Application Submitted!'}
            </h3>
            <p className="text-slate-500 text-sm mt-2 max-w-md">
              {isHackathon 
                ? `You have successfully registered for ${itemName}. Check your Student Dashboard for updates.`
                : `Your application has been received by ${itemCompany}. You can track the status in your Student Dashboard.`}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6">
            {/* Step 1: Personal Details (Used for both, and is the ONLY step for Hackathons) */}
            {(isHackathon || step === 1) && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="yourname@gmail.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">College Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.college}
                      onChange={e => setFormData({ ...formData, college: e.target.value })}
                      placeholder="Enter your college name"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course / Branch *</label>
                    <select
                      value={formData.course}
                      onChange={e => setFormData({ ...formData, course: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    >
                      <option value="Information Technology">Information Technology</option>
                      <option value="Computer Science Engineering">Computer Science Engineering</option>
                      <option value="Electronics & Communication">Electronics & Communication</option>
                      <option value="Artificial Intelligence & DS">Artificial Intelligence &amp; DS</option>
                      <option value="Mechanical Engineering">Mechanical Engineering</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Year of Study *</label>
                    <select
                      value={formData.year}
                      onChange={e => setFormData({ ...formData, year: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year (Final)</option>
                    </select>
                  </div>
                </div>

                {isHackathon && (
                  <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 space-y-2 mt-2">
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
                )}
              </div>
            )}

            {!isHackathon && step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Key Skills</label>
                  <div className="flex flex-wrap gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                    {formData.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-200/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Pre-filled from your student profile.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub / Code Repository</label>
                    <input
                      type="url"
                      value={formData.github}
                      onChange={e => setFormData({ ...formData, github: e.target.value })}
                      placeholder="https://github.com/yourhandle"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Portfolio or LinkedIn</label>
                    <input
                      type="url"
                      value={formData.portfolio}
                      onChange={e => setFormData({ ...formData, portfolio: e.target.value })}
                      placeholder="https://yourportfolio.dev"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    />
                  </div>
                </div>
              </div>
            )}

            {!isHackathon && step === 3 && (
              <div className="space-y-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Upload Resume (PDF, DOCX) *</label>
                <div className="border-2 border-dashed border-blue-200 bg-blue-50/30 rounded-2xl p-6 text-center hover:bg-blue-50/60 transition-colors cursor-pointer">
                  <div className="flex flex-col items-center justify-center">
                    <div className="h-12 w-12 rounded-full bg-blue-100 text-[#0B63F6] flex items-center justify-center mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-slate-800">
                      {formData.resumeName || 'Click or drag your resume to upload'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Max file size: 5MB (PDF or Word)</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Why are you a great fit?</label>
                  <textarea
                    rows={3}
                    value={formData.statement}
                    onChange={e => setFormData({ ...formData, statement: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                  />
                </div>
              </div>
            )}

            {!isHackathon && step === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Application Summary</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-400 block">Applicant:</span>
                      <span className="font-semibold text-slate-800">{formData.fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Email:</span>
                      <span className="font-semibold text-slate-800">{formData.email}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">College:</span>
                      <span className="font-semibold text-slate-800">{formData.college}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Program:</span>
                      <span className="font-semibold text-slate-800">{formData.course} ({formData.year})</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
                    <FileText className="w-4 h-4 text-[#0B63F6]" />
                    <span>Attached resume: <strong>{formData.resumeName}</strong></span>
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  By clicking submit, your profile and application details will be forwarded to the recruiter.
                </p>
              </div>
            )}

            {/* Footer Buttons */}
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
              {isHackathon ? (
                <>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20"
                  >
                    <Check className="w-4 h-4" /> Confirm &amp; Register Now
                  </button>
                </>
              ) : (
                <>
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0B63F6] hover:bg-[#0052D9] transition-all shadow-sm"
                    >
                      Next <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0B63F6] hover:bg-[#0052D9] transition-all shadow-md shadow-blue-500/20"
                    >
                      Submit Application
                    </button>
                  )}
                </>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ApplicationModal;
