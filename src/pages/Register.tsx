import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, Lock, User, Phone, School, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';

const Register: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<'student' | 'company' | 'college'>('student');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    department: 'Information Technology',
    year: '3rd Year',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await register({
      name: form.name,
      email: form.email,
      phone: form.phone,
      college: form.college,
      department: form.department,
      year: form.year,
      password: form.password,
      role: role as any,
    });
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/70 via-white to-slate-50 flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B63F6] text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">SIHH</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900">Create Your Account</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Join SIHH to explore internships, hackathons, and corporate mentorships.
          </p>
        </div>

        {/* Role Segmented Tabs */}
        <div className="bg-white p-1 rounded-2xl border border-slate-200/90 shadow-2xs flex">
          {[
            { id: 'student', label: 'Student' },
            { id: 'company', label: 'Company' },
            { id: 'college', label: 'College' },
          ].map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id as any)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                role === r.id
                  ? 'bg-[#0B63F6] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Register Form Box */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-8 shadow-xl shadow-blue-500/5 text-left">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={role === 'company' ? 'Company Name' : role === 'college' ? 'Institution Name' : 'Full Name'}
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Nancy James"
              icon={<User className="w-4 h-4" />}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@domain.com"
                icon={<Mail className="w-4 h-4" />}
              />
              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                icon={<Phone className="w-4 h-4" />}
              />
            </div>

            {role === 'student' && (
              <>
                <Input
                  label="College / Institution"
                  name="college"
                  required
                  value={form.college}
                  onChange={handleChange}
                  placeholder="e.g. Jeppiaar Institute of Technology"
                  icon={<School className="w-4 h-4" />}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    >
                      <option value="Information Technology">Information Technology</option>
                      <option value="Computer Science Engineering">Computer Science</option>
                      <option value="Electronics & Communication">ECE</option>
                      <option value="Artificial Intelligence">AI &amp; Data Science</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Year of Study</label>
                    <select
                      name="year"
                      value={form.year}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year (Final)</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <Input
              label="Password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              icon={<Lock className="w-4 h-4" />}
            />

            <Button
              type="submit"
              fullWidth
              loading={loading}
              className="mt-4"
            >
              Complete Registration <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#0B63F6] hover:underline">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;
