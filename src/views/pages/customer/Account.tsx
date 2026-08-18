import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful authentication and redirect
    localStorage.setItem('isAuthenticated', 'true');
    // If coming from checkout, they might want to go back there.
    // For now, redirect to profile dashboard
    navigate('/profile');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-4">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
            {isLogin ? 'Sign in to access your orders' : 'Join us for exclusive access'}
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-950 p-8 sm:p-12 rounded-3xl shadow-2xl border border-zinc-100 dark:border-zinc-900 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest uppercase text-zinc-900 dark:text-zinc-100 block ml-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border-none outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:ring-2 focus:ring-black dark:focus:ring-white transition-all text-sm font-medium"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest uppercase text-zinc-900 dark:text-zinc-100 block ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="hello@example.com"
                  className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border-none outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:ring-2 focus:ring-black dark:focus:ring-white transition-all text-sm font-medium"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-[10px] font-black tracking-widest uppercase text-zinc-900 dark:text-zinc-100">
                    Password
                  </label>
                  {isLogin && (
                    <button type="button" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                      Forgot?
                    </button>
                  )}
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-5 py-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border-none outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:ring-2 focus:ring-black dark:focus:ring-white transition-all text-sm font-medium"
                />
              </div>

              <button
                type="submit"
                className="group relative w-full bg-black dark:bg-white text-white dark:text-black px-8 py-5 rounded-xl text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase overflow-hidden transition-all shadow-xl hover:shadow-2xl flex justify-center items-center gap-3 mt-8"
              >
                <span className="relative z-10 flex items-center gap-2 group-hover:text-black dark:group-hover:text-white transition-colors duration-500">
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white dark:bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              </button>
            </motion.form>
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm font-medium text-zinc-500">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-black dark:text-white hover:underline underline-offset-4 decoration-2"
            >
              {isLogin ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
