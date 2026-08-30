import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, ArrowRight, ArrowLeft, KeyRound, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ApiClient } from '../../api/apiClient';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await ApiClient.adminLogin(email.trim(), password);
      navigate('/admin');
    } catch (err: any) {
      setError(err.message || 'Administrator authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@lumina.com');
    setPassword('admin123');
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 relative overflow-hidden selection:bg-white selection:text-black">
      {/* Subtle architectural background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0,transparent_70%)]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10"
      >
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Storefront
          </Link>
          <span className="text-[10px] font-black tracking-widest uppercase px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-full border border-zinc-700">
            Staff Portal
          </span>
        </div>

        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-white text-black rounded-2xl flex items-center justify-center mb-5 shadow-lg">
            <Shield className="w-7 h-7 stroke-[2]" />
          </div>
          <h1 className="text-2xl font-black tracking-widest uppercase text-white">
            Admin Portal
          </h1>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 mt-2">
            Restricted Staff Access
          </p>
        </div>

        {/* Fixed Admin Credential Box */}
        <div className="mb-6 p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-zinc-300 text-xs font-bold uppercase tracking-wider">
              <KeyRound className="w-3.5 h-3.5 text-zinc-400" />
              Default Admin Account
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-[10px] font-black tracking-widest uppercase text-white bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 rounded-md transition-colors"
            >
              Fill Credentials
            </button>
          </div>
          <div className="text-[11px] font-mono text-zinc-400 space-y-1">
            <p><span className="text-zinc-500">Email:</span> admin@lumina.com</p>
            <p><span className="text-zinc-500">Password:</span> admin123</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-xl bg-red-950/40 border border-red-800/50 text-red-400 text-xs font-bold flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-400 ml-1 block">
              Admin Email
            </label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lumina.com"
              className="w-full px-4 py-3.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-bold text-white placeholder:text-zinc-600 focus:border-white focus:outline-none transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-400 ml-1 block">
              Admin Password
            </label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-bold text-white placeholder:text-zinc-600 focus:border-white focus:outline-none transition-all"
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 flex items-center justify-center gap-2 bg-white text-black py-4 rounded-xl text-xs font-black tracking-widest uppercase hover:bg-zinc-200 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Verifying Admin Access...' : 'Authenticate & Enter'}
            {!isLoading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-zinc-800 text-center">
          <p className="text-[11px] font-medium text-zinc-500">
            Looking for regular customer login?{' '}
            <Link to="/account" className="text-zinc-300 font-bold hover:underline">
              Customer Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
