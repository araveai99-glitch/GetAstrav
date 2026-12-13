import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AstravLogo } from '../../components/common/AstravLogo';

export const Signup: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-surface-ambient flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-brand-peach/80 shadow-warm-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-yellow p-0.5 mx-auto flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <AstravLogo className="w-full h-full" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-espresso">Create Your Account</h2>
          <p className="text-base text-terracotta-muted">Scaffold your Astrav Workspace</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs sm:text-[11px] font-bold uppercase tracking-wider text-terracotta-muted block mb-1.5">Full Name</label>
            <input
              type="text"
              placeholder="Arjun Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-brand-peach text-base sm:text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
            />
          </div>
          <div>
            <label className="text-xs sm:text-[11px] font-bold uppercase tracking-wider text-terracotta-muted block mb-1.5">Work Email</label>
            <input
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-brand-peach text-base sm:text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
            />
          </div>
          <div>
            <label className="text-xs sm:text-[11px] font-bold uppercase tracking-wider text-terracotta-muted block mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-brand-peach text-base sm:text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 sm:py-3 rounded-xl bg-brand-orange text-white text-base sm:text-sm font-bold hover:bg-primary-hover shadow-glow-orange transition-all flex items-center justify-center gap-2"
          >
            Create Organization <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-sm sm:text-xs text-terracotta-muted">
          Already have an account? <Link to="/login" className="font-bold text-brand-orange hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
};
