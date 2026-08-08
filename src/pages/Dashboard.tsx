import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const statusColors: Record<string, string> = {
  Applied: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Under Review': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Selected: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const tabs = ['Overview', 'Applications', 'Saved', 'Notifications', 'Profile'];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { applications, savedInternships, savedHackathons, internships, hackathons, notifications, markNotificationRead } = useData();
  const [activeTab, setActiveTab] = useState('Overview');

  const profileCompletion = [
    user?.name, user?.email, user?.college, user?.department,
    user?.phone, user?.year,
  ].filter(Boolean).length;
  const completionPct = Math.round((profileCompletion / 6) * 100);

  const savedInternshipData = internships.filter(i => savedInternships.includes(i.id));
  const savedHackathonData = hackathons.filter(h => savedHackathons.includes(h.id));
  const unread = notifications.filter(n => !n.read).length;

  const stats = [
    { label: 'Applications', value: applications.length, icon: '📋', color: 'from-violet-600 to-indigo-600' },
    { label: 'Saved', value: savedInternships.length + savedHackathons.length, icon: '❤️', color: 'from-pink-600 to-rose-600' },
    { label: 'Notifications', value: unread, icon: '🔔', color: 'from-amber-600 to-orange-600' },
    { label: 'Profile %', value: `${completionPct}%`, icon: '👤', color: 'from-emerald-600 to-teal-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Welcome Banner */}
        <div className="mb-8 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-900/40 to-indigo-900/40 p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 text-2xl font-bold text-white shadow-lg shadow-violet-500/30">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
                <p className="text-slate-400">{user?.college} · {user?.department} · {user?.year}</p>
              </div>
            </div>
            <Link to="/internships"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-violet-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-violet-500/25">
              Browse Opportunities →
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(stat => (
            <div key={stat.label}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-sm hover:border-white/20 transition-all duration-200">
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} mb-3 text-xl`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Profile Completion Bar */}
        <div className="mb-6 rounded-xl border border-white/10 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">Profile Completion</span>
            <span className="text-sm font-bold text-violet-400">{completionPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-1 rounded-xl border border-white/10 bg-slate-900/60 p-1">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-200
                ${activeTab === tab
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                  : 'text-slate-400 hover:text-white'}`}>
              {tab}
              {tab === 'Notifications' && unread > 0 && (
                <span className="ml-1 rounded-full bg-red-500 px-1.5 py-0.5 text-xs text-white">{unread}</span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Recent Applications */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="font-semibold text-white mb-4">Recent Applications</h3>
              {applications.slice(0, 3).map(app => (
                <div key={app.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-200">{app.internshipTitle}</p>
                    <p className="text-xs text-slate-500">{app.company} · {app.appliedDate}</p>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Recent Notifications */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="font-semibold text-white mb-4">Notifications</h3>
              {notifications.slice(0, 4).map(n => (
                <div key={n.id} onClick={() => markNotificationRead(n.id)}
                  className={`flex gap-3 py-3 border-b border-white/5 last:border-0 cursor-pointer hover:bg-white/5 rounded-lg px-2 -mx-2 transition-colors ${!n.read ? 'opacity-100' : 'opacity-60'}`}>
                  <span className="text-lg mt-0.5">
                    {n.type === 'deadline' ? '⏰' : n.type === 'new_internship' ? '💼' : n.type === 'new_hackathon' ? '🏆' : '✅'}
                  </span>
                  <div>
                    <p className="text-sm text-slate-300">{n.message}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{n.date}</p>
                  </div>
                  {!n.read && <div className="ml-auto mt-1.5 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Applications' && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Role</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Company</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Applied</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <tr key={app.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-slate-200">{app.internshipTitle}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{app.company}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">{app.appliedDate}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[app.status]}`}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {applications.length === 0 && (
              <div className="py-16 text-center">
                <div className="text-4xl mb-3">📋</div>
                <p className="text-slate-400">No applications yet. <Link to="/internships" className="text-violet-400 hover:underline">Browse internships →</Link></p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'Saved' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">❤️ Saved Internships ({savedInternshipData.length})</h3>
              {savedInternshipData.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {savedInternshipData.map(i => (
                    <div key={i.id} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{i.logo}</span>
                        <div>
                          <p className="font-medium text-slate-200">{i.title}</p>
                          <p className="text-sm text-slate-400">{i.company} · {i.location}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No saved internships yet.</p>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">❤️ Saved Hackathons ({savedHackathonData.length})</h3>
              {savedHackathonData.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {savedHackathonData.map(h => (
                    <div key={h.id} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{h.logo}</span>
                        <div>
                          <p className="font-medium text-slate-200">{h.name}</p>
                          <p className="text-sm text-slate-400">{h.organizer} · {h.mode}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No saved hackathons yet.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'Notifications' && (
          <div className="space-y-3">
            {notifications.map(n => (
              <div key={n.id} onClick={() => markNotificationRead(n.id)}
                className={`flex gap-4 rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:border-violet-500/40
                  ${!n.read ? 'border-violet-500/20 bg-violet-500/5' : 'border-white/10 bg-slate-900/60'}`}>
                <span className="text-2xl">
                  {n.type === 'deadline' ? '⏰' : n.type === 'new_internship' ? '💼' : n.type === 'new_hackathon' ? '🏆' : '✅'}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-200">{n.message}</p>
                  <p className="text-xs text-slate-500 mt-1">{n.date}</p>
                </div>
                {!n.read && <div className="mt-2 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0" />}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Profile' && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Your Profile</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: 'Full Name', value: user?.name },
                { label: 'Email', value: user?.email },
                { label: 'College', value: user?.college },
                { label: 'Department', value: user?.department },
                { label: 'Year', value: user?.year },
                { label: 'Phone', value: user?.phone },
              ].map(f => (
                <div key={f.label} className="rounded-lg border border-white/10 p-4">
                  <p className="text-xs text-slate-500 mb-1">{f.label}</p>
                  <p className="font-medium text-slate-200">{f.value || '—'}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-xs text-slate-500 mb-2">Skills</p>
              <div className="flex flex-wrap gap-2">
                {(user?.skills?.length ?? 0) > 0
                  ? user?.skills?.map(s => (
                    <span key={s} className="rounded-full bg-violet-500/10 border border-violet-500/20 px-3 py-1 text-sm text-violet-400">{s}</span>
                  ))
                  : <p className="text-slate-500 text-sm">No skills added yet</p>
                }
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
