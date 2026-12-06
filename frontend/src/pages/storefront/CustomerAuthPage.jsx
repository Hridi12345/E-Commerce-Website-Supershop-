import React, { useState } from 'react';
import { Lock, Mail, User, Phone, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function CustomerAuthPage({ initialMode = 'login', onNavigate }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email.trim(), password);
        setSuccessMsg('Signed in successfully! Redirecting...');
        setTimeout(() => {
          if (onNavigate) onNavigate('home');
        }, 600);
      } else {
        if (!name.trim()) throw new Error('Please enter your full name.');
        await register({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          password
        });
        setSuccessMsg('Account registered successfully! Welcome to SuShop.');
        setTimeout(() => {
          if (onNavigate) onNavigate('home');
        }, 600);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] py-10 px-4 flex flex-col items-center justify-center">
      {/* Return to Home Link */}
      <button
        onClick={() => onNavigate && onNavigate('home')}
        className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-[#858E8B] hover:text-emerald-700 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Storefront
      </button>

      <div className="max-w-md w-full">
        {/* Official Brand Logo */}
        <div className="text-center mb-6">
          <img
            src="/images/sushop-logo.png"
            alt="SuShop — Everyday Essentials"
            className="h-20 sm:h-24 w-auto mx-auto object-contain mb-2"
          />
          <p className="text-xs text-[#858E8B] mt-1">
            {mode === 'login' ? 'Sign in to access your orders, cart and wishlist' : 'Create an account to start shopping'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
          {/* Mode Switch Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-md text-xs font-bold">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 rounded transition-all cursor-pointer ${mode === 'login' ? 'bg-white text-[#252B2A] shadow-xs' : 'text-[#858E8B] hover:text-[#37413F]'
                }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 rounded transition-all cursor-pointer ${mode === 'register' ? 'bg-white text-[#252B2A] shadow-xs' : 'text-[#858E8B] hover:text-[#37413F]'
                }`}
            >
              Register
            </button>
          </div>

          {/* Feedback Alerts */}
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-md text-rose-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            {mode === 'register' && (
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-[#858E8B]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tahmid Rahman"
                    className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-2 text-[#252B2A] placeholder:text-[#9AA3A0] focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[#37413F] font-bold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-2.5 text-[#858E8B]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="youremail@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-2 text-[#252B2A] placeholder:text-[#9AA3A0] focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Phone Number (Optional)</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-2.5 text-[#858E8B]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-2 text-[#252B2A] placeholder:text-[#9AA3A0] focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[#37413F] font-bold mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-2.5 text-[#858E8B]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-2 text-[#252B2A] placeholder:text-[#9AA3A0] focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-md shadow-xs transition-colors cursor-pointer text-xs disabled:opacity-50 mt-2"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In to Account' : 'Create My Account'}
            </button>
          </form>


        </div>
      </div>
    </div>
  );
}
