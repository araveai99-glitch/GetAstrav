import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AstravLogo } from '../../components/common/AstravLogo';

export const ResetPassword: React.FC = () => {
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface-ambient flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-brand-peach/80 shadow-warm-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-yellow p-0.5 mx-auto flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <AstravLogo className="w-full h-full" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-espresso">Set New Password</h2>
          <p className="text-base text-terracotta-muted">Enter your new secure credential</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); navigate('/login'); }} className="space-y-4">
          <div>
            <label className="text-xs sm:text-[11px] font-bold uppercase tracking-wider text-terracotta-muted block mb-1.5">New Password</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 sm:py-2.5 rounded-xl border border-brand-peach text-base sm:text-sm font-medium text-espresso focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 sm:py-3 rounded-xl bg-brand-orange text-white text-base sm:text-sm font-bold hover:bg-primary-hover shadow-glow-orange transition-all"
          >
            Update Password & Sign In
          </button>
        </form>
      </div>
    </div>
  );
};
