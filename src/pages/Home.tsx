import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    { icon: '🔍', title: 'Smart Search', desc: 'Filter internships by skill, location, pay, and mode — all in one place.' },
    { icon: '🏆', title: 'Hackathons', desc: 'Find and register for hackathons from top companies and universities.' },
    { icon: '📋', title: 'Track Applications', desc: 'Monitor your application status from Applied to Selected in real time.' },
    { icon: '❤️', title: 'Save Opportunities', desc: 'Bookmark internships and hackathons to revisit them anytime.' },
    { icon: '🔔', title: 'Smart Notifications', desc: 'Get alerts for deadlines, new listings, and application status updates.' },
    { icon: '📄', title: 'Upload Resume', desc: 'Upload your resume and let companies find you for their openings.' },
  ];

  const stats = [
    { value: '500+', label: 'Active Internships' },
    { value: '200+', label: 'Hackathons Listed' },
    { value: '50+', label: 'Partner Companies' },
    { value: '10K+', label: 'Students Placed' },
  ];

  const colleges = [
    'Anna University', 'SRM Institute', 'VIT Chennai', 'CEG Chennai',
    'PSG Tech', 'Sathyabama University', 'Loyola College', 'MCC'
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-60 -right-60 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute -bottom-60 -left-60 h-[600px] w-[600px] rounded-full bg-indigo-600/10 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative pt-20 pb-16 px-4 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <span className="animate-pulse h-2 w-2 rounded-full bg-violet-400" />
            Chennai & Surrounding Areas · Now Live
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight">
            Find Your Perfect{' '}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Internship
            </span>
            {' '}&amp;{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Hackathon
            </span>
          </h1>
          <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The ultimate hub connecting students from Chennai colleges with top companies
            for internships, hackathons, and workshops.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/internships">
                  <Button size="lg">Browse Internships 💼</Button>
                </Link>
                <Link to="/hackathons">
                  <Button size="lg" variant="secondary">Browse Hackathons 🏆</Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg">Get Started Free 🚀</Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline">Sign In</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-12 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map(s => (
              <div key={s.label} className="text-center rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-sm p-6">
                <p className="text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Everything you need to launch your career</h2>
            <p className="mt-3 text-slate-400">Powerful tools designed for students in Chennai and surrounding areas</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title}
                className="group rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-sm p-6
                  hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-white group-hover:text-violet-300 transition-colors">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Colleges */}
      <section className="relative py-12 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-6">Partner Colleges in Chennai</p>
          <div className="flex flex-wrap justify-center gap-3">
            {colleges.map(c => (
              <span key={c}
                className="rounded-xl border border-white/10 bg-slate-900/40 px-4 py-2 text-sm text-slate-400 hover:border-violet-500/40 hover:text-violet-300 transition-all duration-200 cursor-default">
                🎓 {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!isAuthenticated && (
        <section className="relative py-16 px-4">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-900/40 to-indigo-900/40 backdrop-blur-sm p-10 text-center">
              <h2 className="text-3xl font-bold text-white">Ready to start your journey?</h2>
              <p className="mt-3 text-slate-400">Join thousands of students already using IHHub to find their dream internships.</p>
              <div className="mt-8">
                <Link to="/register">
                  <Button size="lg">Create Free Account 🚀</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
