import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

interface Item {
  id: number;
  slug: string;
  name: string;
  category: string;
  type: 'company' | 'college';
  location: string;
  openRoles: number;
  openHackathons: number;
  description: string;
  tags: string[];
}

const items: Item[] = [
  {
    id: 1,
    slug: 'tcs',
    name: 'Tata Consultancy Services',
    category: 'IT Services & Consulting',
    type: 'company',
    location: 'Mumbai & Chennai',
    openRoles: 15,
    openHackathons: 2,
    description: 'Global leader in IT services, consulting and enterprise transformation solutions with 50+ countries global footprint.',
    tags: ['Cloud', 'Full Stack', 'Data Analytics', 'AI'],
  },
  {
    id: 2,
    slug: 'google',
    name: 'Google',
    category: 'Internet & Technology',
    type: 'company',
    location: 'Bangalore & Hyderabad',
    openRoles: 8,
    openHackathons: 1,
    description: 'Organizing the world’s information and making it universally accessible and useful.',
    tags: ['Software Engineering', 'React', 'AI/ML', 'Cloud'],
  },
  {
    id: 3,
    slug: 'infosys',
    name: 'Infosys',
    category: 'IT Consulting & Services',
    type: 'company',
    location: 'Bangalore & Chennai',
    openRoles: 12,
    openHackathons: 1,
    description: 'Next-generation digital services and consulting enabling clients across 56 countries to navigate digital transformation.',
    tags: ['UI/UX', 'Full Stack', 'Cloud', 'Java'],
  },
  {
    id: 4,
    slug: 'iit-madras',
    name: 'IIT Madras',
    category: 'Premier Institute of National Importance',
    type: 'college',
    location: 'Chennai, Tamil Nadu',
    openRoles: 4,
    openHackathons: 3,
    description: 'Ranked #1 Engineering Institute in India by NIRF. Hub of cutting edge deep-tech research and national hackathons.',
    tags: ['InnoHack', 'Robotics', 'DeepTech', 'Incubation'],
  },
  {
    id: 5,
    slug: 'jeppiaar',
    name: 'Jeppiaar Institute of Technology',
    category: 'Engineering & Technology College',
    type: 'college',
    location: 'Chennai, Tamil Nadu',
    openRoles: 2,
    openHackathons: 2,
    description: 'Premier technical institution focused on student technical upskilling, research symposiums and campus placement drives.',
    tags: ['B.Tech IT', 'Computer Science', 'Hackathons'],
  },
  {
    id: 6,
    slug: 'aicte',
    name: 'AICTE',
    category: 'Government Body / Ministry of Education',
    type: 'college',
    location: 'New Delhi (National)',
    openRoles: 6,
    openHackathons: 2,
    description: 'All India Council for Technical Education. Apex national body spearheading Smart India Hackathon (SIH).',
    tags: ['SIH 2026', 'GovTech', 'Student Innovation'],
  },
];

const CompaniesCollegesDirectory: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isColleges = location.pathname.includes('/colleges');

  const [activeTab, setActiveTab] = useState<'all' | 'companies' | 'colleges'>(
    isColleges ? 'colleges' : 'companies'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = items.filter(i => {
    if (activeTab === 'companies' && i.type !== 'company') return false;
    if (activeTab === 'colleges' && i.type !== 'college') return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.location.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50/60 py-10 text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {activeTab === 'colleges' ? 'Top Colleges & Institutions' : 'Top Companies & Recruiters'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Connect with verified organizations offering direct internship placements and hackathons.
            </p>
          </div>

          {/* Tab selector */}
          <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 self-start">
            <button
              onClick={() => setActiveTab('companies')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'companies'
                  ? 'bg-[#0B63F6] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🏢 Companies
            </button>
            <button
              onClick={() => setActiveTab('colleges')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'colleges'
                  ? 'bg-[#0B63F6] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🏛️ Colleges
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name, location, or domain..."
            className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 border border-slate-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
          />
        </div>

        {/* Grid of Organization Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-lg hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <BrandLogo name={item.name} size="lg" />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                        <CheckCircle2 className="w-4 h-4 text-[#0B63F6]" />
                      </div>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">{item.category}</p>
                      <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" /> {item.location}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-[#0B63F6]">
                    {item.type === 'company' ? 'Verified Recruiter' : 'Accredited Campus'}
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-4 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.tags.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-slate-100 text-slate-600">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-5 mt-5 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-500">
                  {item.openRoles} Open Roles • {item.openHackathons} Hackathons
                </span>

                <button
                  onClick={() => navigate(`/${item.type === 'company' ? 'companies' : 'colleges'}/${item.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B63F6] hover:bg-[#0052D9] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  View Profile <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CompaniesCollegesDirectory;
