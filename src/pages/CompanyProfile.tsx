import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, MapPin, Globe, Mail, Phone, ArrowLeft, Trophy, Briefcase } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import ApplicationModal from '../components/ApplicationModal';
import { useData } from '../context/DataContext';

interface OrgProfile {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  type: 'company' | 'college';
  size: string;
  location: string;
  description: string;
  gradient: string;
  stats: { value: string; label: string; color: string }[];
  email: string;
  phone: string;
  website: string;
  hiringPitch: string;
}

const orgProfiles: Record<string, OrgProfile> = {
  tcs: {
    slug: 'tcs',
    name: 'Tata Consultancy Services',
    shortName: 'TCS',
    category: 'IT Services & Consulting',
    type: 'company',
    size: '600,000+ employees',
    location: 'Mumbai & Chennai, India',
    description: 'Tata Consultancy Services is a global leader in IT services, consulting, and business transformation solutions with active operations across 50+ countries. We help enterprises reinvent their core operations through cloud, modern architectures, data analytics, and AI.',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
    stats: [
      { value: '50+ countries', label: 'Global Footprint', color: 'text-[#0B63F6] bg-blue-50/70 border-blue-100' },
      { value: 'Inclusive', label: 'Work Culture', color: 'text-purple-700 bg-purple-50/70 border-purple-100' },
      { value: 'Top Employer', label: 'For 10+ consecutive years', color: 'text-emerald-700 bg-emerald-50/70 border-emerald-100' },
    ],
    email: 'careers@tcs.com',
    phone: '+91 22 6778 9999',
    website: 'https://www.tcs.com',
    hiringPitch: 'TCS actively hires thousands of engineering interns, full-stack trainees, and smart hackathon problem solvers directly through campus talent pipelines.',
  },
  google: {
    slug: 'google',
    name: 'Google',
    shortName: 'Google',
    category: 'Internet & Technology',
    type: 'company',
    size: '180,000+ employees',
    location: 'Bangalore & Hyderabad, India',
    description: 'Google’s mission is to organize the world’s information and make it universally accessible and useful. We build products that billions of people rely on every day, including Google Search, Maps, Chrome, Android, Google Cloud, and Gemini AI.',
    gradient: 'from-blue-500 via-emerald-500 to-amber-500',
    stats: [
      { value: '190+ countries', label: 'Products used globally', color: 'text-[#0B63F6] bg-blue-50/70 border-blue-100' },
      { value: 'Rank #1', label: 'Global Tech Workplace', color: 'text-purple-700 bg-purple-50/70 border-purple-100' },
      { value: 'AI First', label: 'Cutting edge research & labs', color: 'text-emerald-700 bg-emerald-50/70 border-emerald-100' },
    ],
    email: 'student-careers@google.com',
    phone: '+91 80 6721 8000',
    website: 'https://careers.google.com/students',
    hiringPitch: 'Google offers high-impact student software development internships, STEP apprentice programs, and sponsorship for premier collegiate coding competitions.',
  },
  infosys: {
    slug: 'infosys',
    name: 'Infosys',
    shortName: 'Infosys',
    category: 'IT Consulting & Next-Gen Services',
    type: 'company',
    size: '300,000+ employees',
    location: 'Bangalore & Chennai, India',
    description: 'Infosys is a global leader in next-generation digital services and consulting. We enable clients in more than 56 countries to navigate their digital transformation, steering them through the cloud journey and AI powered operations.',
    gradient: 'from-blue-700 via-sky-600 to-indigo-700',
    stats: [
      { value: '56 countries', label: 'Active enterprise clients', color: 'text-[#0B63F6] bg-blue-50/70 border-blue-100' },
      { value: 'InStep', label: 'Top-ranked global internship', color: 'text-purple-700 bg-purple-50/70 border-purple-100' },
      { value: 'Springboard', label: 'Student skilling academy', color: 'text-emerald-700 bg-emerald-50/70 border-emerald-100' },
    ],
    email: 'campus-connect@infosys.com',
    phone: '+91 80 2852 0261',
    website: 'https://www.infosys.com/careers',
    hiringPitch: 'Infosys offers structured UI/UX, AI, and Full Stack internships with mentorship from industry architects and pathways to full-time engineering roles.',
  },
  'iit-madras': {
    slug: 'iit-madras',
    name: 'IIT Madras',
    shortName: 'IIT Madras',
    category: 'Premier Institute of National Importance',
    type: 'college',
    size: '12,000+ students & researchers',
    location: 'Chennai, Tamil Nadu, India',
    description: 'Indian Institute of Technology Madras is consistently ranked #1 in Engineering by the National Institutional Ranking Framework (NIRF). It hosts India’s premier incubation cell, advanced robotic labs, and hosts national technical hackathons.',
    gradient: 'from-red-600 via-amber-600 to-orange-500',
    stats: [
      { value: 'NIRF #1', label: 'India’s Top Engineering Inst.', color: 'text-red-700 bg-red-50/70 border-red-100' },
      { value: '300+ Startups', label: 'Incubated on campus', color: 'text-amber-700 bg-amber-50/70 border-amber-100' },
      { value: 'InnoHack', label: 'Flagship national hackathon', color: 'text-emerald-700 bg-emerald-50/70 border-emerald-100' },
    ],
    email: 'dean-ic@iitm.ac.in',
    phone: '+91 44 2257 8000',
    website: 'https://www.iitm.ac.in',
    hiringPitch: 'IIT Madras collaborates with companies for research internships, student innovation challenges, and campus recruitment drives.',
  },
  jeppiaar: {
    slug: 'jeppiaar',
    name: 'Jeppiaar Institute of Technology',
    shortName: 'Jeppiaar',
    category: 'Engineering & Technology College',
    type: 'college',
    size: '4,500+ students',
    location: 'Chennai, Tamil Nadu, India',
    description: 'Jeppiaar Institute of Technology is a premier technical institution committed to nurturing innovative engineers and technologists. The campus hosts state-of-the-art labs, incubation facilities, and continuous industry hackathons.',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    stats: [
      { value: '94% Placed', label: 'Annual campus placement', color: 'text-emerald-700 bg-emerald-50/70 border-emerald-100' },
      { value: 'NAAC A+', label: 'Accredited technical institution', color: 'text-blue-700 bg-blue-50/70 border-blue-100' },
      { value: '15+ Hackathons', label: 'Conducted annually', color: 'text-purple-700 bg-purple-50/70 border-purple-100' },
    ],
    email: 'placement@jeppiaar.edu.in',
    phone: '+91 44 2715 9000',
    website: 'https://jeppiaarinstitute.org',
    hiringPitch: 'Jeppiaar connects aspiring student developers directly with tech enterprises for capstone internships and competitive collegiate hackathons.',
  },
  aicte: {
    slug: 'aicte',
    name: 'AICTE',
    shortName: 'AICTE',
    category: 'Government Body / Ministry of Education',
    type: 'college',
    size: '10,000+ institutions governed',
    location: 'Nelson Mandela Marg, New Delhi, India',
    description: 'All India Council for Technical Education (AICTE) is the statutory apex body for technical education under the Ministry of Education, Government of India. It organizes the world’s largest hackathon — Smart India Hackathon (SIH).',
    gradient: 'from-amber-600 via-orange-600 to-indigo-700',
    stats: [
      { value: 'SIH 2026', label: 'World’s biggest open hackathon', color: 'text-amber-700 bg-amber-50/70 border-amber-100' },
      { value: '1 Crore+', label: 'Student reach nationwide', color: 'text-indigo-700 bg-indigo-50/70 border-indigo-100' },
      { value: 'Government', label: 'Ministry of Education initiative', color: 'text-emerald-700 bg-emerald-50/70 border-emerald-100' },
    ],
    email: 'sih@aicte-india.org',
    phone: '+91 11 2958 1000',
    website: 'https://www.aicte-india.org',
    hiringPitch: 'AICTE provides open problem statements from government ministries and leading tech enterprises with cash prizes and direct recruitment opportunities.',
  },
};

const CompanyProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { internships, hackathons } = useData();

  const [activeTab, setActiveTab] = useState<'about' | 'jobs' | 'internships' | 'hackathons'>('about');
  const [isFollowing, setIsFollowing] = useState(false);
  const [modalItem, setModalItem] = useState<any>(null);
  const [modalType, setModalType] = useState<'internship' | 'hackathon'>('internship');

  // Look up organization by slug or lowercase match, fallback to TCS
  const slugKey = id ? id.toLowerCase().replace(/[^a-z0-9-]/g, '') : 'tcs';
  const org = orgProfiles[slugKey] || Object.values(orgProfiles).find(o => o.name.toLowerCase().includes(slugKey) || slugKey.includes(o.slug)) || orgProfiles.tcs;

  // Filter matching internships and hackathons for this specific organization
  const matchingInternships = internships.filter(i => 
    i.company.toLowerCase().includes(org.shortName.toLowerCase()) || 
    i.company.toLowerCase().includes(org.slug) ||
    org.name.toLowerCase().includes(i.company.toLowerCase())
  );

  const matchingHackathons = hackathons.filter(h => 
    h.organizer.toLowerCase().includes(org.shortName.toLowerCase()) || 
    h.organizer.toLowerCase().includes(org.slug) ||
    org.name.toLowerCase().includes(h.organizer.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50/60 py-8 text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(org.type === 'college' ? '/colleges' : '/companies')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#0B63F6] hover:border-blue-300 shadow-2xs transition-all hover:-translate-x-0.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0B63F6]" /> Back to {org.type === 'college' ? 'Colleges' : 'Companies'}
          </button>
        </div>

        {/* Cover + Header Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs">
          
          {/* Top Brand Banner Strip */}
          <div className={`h-36 bg-gradient-to-r ${org.gradient} relative overflow-hidden`}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-xs" />
            <div className="absolute top-4 right-6 text-white/30 text-6xl font-black select-none pointer-events-none uppercase">
              {org.shortName}
            </div>
          </div>

          {/* Profile Header Details */}
          <div className="px-6 sm:px-8 pb-6 pt-0 relative">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 mb-4">
              
              <div className="flex items-end gap-4">
                <div className="p-1 rounded-2xl bg-white shadow-md border border-slate-100 flex-shrink-0">
                  <BrandLogo name={org.shortName} size="xl" className="shadow-xs" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{org.name}</h1>
                    <CheckCircle2 className="w-5 h-5 text-[#0B63F6] fill-blue-50" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                    <span>{org.category}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block" />
                    <span>{org.size}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block" />
                    <span>{org.location}</span>
                  </p>
                </div>
              </div>

              {/* Follow Button */}
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all shadow-xs self-start sm:self-end cursor-pointer ${
                  isFollowing
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-[#0B63F6] hover:bg-[#0052D9] text-white shadow-blue-500/20'
                }`}
              >
                {isFollowing ? 'Following ✓' : '+ Follow Organization'}
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-8 border-t border-slate-100 pt-3 text-xs sm:text-sm font-bold overflow-x-auto">
              {(['about', 'internships', 'hackathons'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 capitalize relative transition-colors cursor-pointer flex-shrink-0 ${
                    activeTab === tab ? 'text-[#0B63F6]' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab === 'about' ? 'Overview & About' : tab === 'internships' ? `Internships (${matchingInternships.length})` : `Hackathons (${matchingHackathons.length})`}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0B63F6] rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* About Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">About {org.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {org.description}
                </p>
              </div>

              {/* 3 Metric Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {org.stats.map((st, idx) => (
                  <div key={idx} className={`p-4 rounded-2xl border ${st.color}`}>
                    <span className="text-lg sm:text-xl font-extrabold block">{st.value}</span>
                    <span className="text-xs font-semibold text-slate-600 mt-0.5 block">{st.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Internships & Roles */}
            {(activeTab === 'about' || activeTab === 'internships') && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-[#0B63F6]" /> Active Internships at {org.shortName}
                  </h3>
                  <span className="text-xs font-bold text-slate-500">{matchingInternships.length} Available</span>
                </div>
                
                <div className="space-y-3">
                  {matchingInternships.length > 0 ? (
                    matchingInternships.map(item => (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl border border-slate-150 hover:border-blue-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <BrandLogo name={item.company} size="md" />
                          <div>
                            <h4
                              onClick={() => navigate(`/internships/${item.id}`)}
                              className="text-sm font-bold text-slate-900 hover:text-[#0B63F6] cursor-pointer"
                            >
                              {item.title}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.location} • {item.duration} • {item.stipendDisplay || `₹${item.stipend.toLocaleString()}/month`}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-start sm:self-center">
                          <button
                            onClick={() => {
                              setModalItem(item);
                              setModalType('internship');
                            }}
                            className="px-4 py-2 bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                          >
                            Apply Now
                          </button>
                          <button
                            onClick={() => navigate(`/internships/${item.id}`)}
                            className="px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#0B63F6] cursor-pointer"
                          >
                            View →
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                      No current open internships for this organization. Check back soon for the next campus batch drive!
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Upcoming Hackathons */}
            {(activeTab === 'about' || activeTab === 'hackathons') && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-500" /> Hackathons Hosted by {org.shortName}
                  </h3>
                  <span className="text-xs font-bold text-slate-500">{matchingHackathons.length} Available</span>
                </div>
                
                <div className="space-y-3">
                  {matchingHackathons.length > 0 ? (
                    matchingHackathons.map(h => (
                      <div
                        key={h.id}
                        className="p-4 rounded-2xl border border-slate-150 hover:border-purple-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <BrandLogo name={h.organizer} size="md" />
                          <div>
                            <h4
                              onClick={() => navigate(`/hackathons/${h.id}`)}
                              className="text-sm font-bold text-slate-900 hover:text-purple-600 cursor-pointer"
                            >
                              {h.name}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {h.mode} • {h.duration || '48 Hours'} • Prize: <strong className="text-slate-800">{h.prize}</strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-start sm:self-center">
                          <button
                            onClick={() => {
                              setModalItem(h);
                              setModalType('hackathon');
                            }}
                            className="px-4 py-2 bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                          >
                            Register
                          </button>
                          <button
                            onClick={() => navigate(`/hackathons/${h.id}`)}
                            className="px-3 py-2 text-xs font-bold text-slate-600 hover:text-[#0B63F6] cursor-pointer"
                          >
                            Details →
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                      No active hackathons at this moment. You can browse national hackathons on our hackathon catalog.
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Right Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Contact Information */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Contact &amp; Campus Relations</h3>
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0B63F6]" />
                  <span>{org.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0B63F6]" />
                  <span>{org.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0B63F6]" />
                  <span>{org.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#0B63F6]" />
                  <a href={org.website} target="_blank" rel="noreferrer" className="text-[#0B63F6] hover:underline">
                    {org.website.replace('https://', '')}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Summary Card */}
            <div className="bg-gradient-to-br from-blue-50/70 to-indigo-50/50 rounded-3xl border border-blue-200/60 p-6 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">
                {org.type === 'company' ? 'Verified Corporate Recruiter' : 'Accredited Academic Partner'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {org.hiringPitch}
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Modal */}
      {modalItem && (
        <ApplicationModal
          isOpen={!!modalItem}
          onClose={() => setModalItem(null)}
          item={modalItem}
          type={modalType}
        />
      )}
    </div>
  );
};

export default CompanyProfile;
