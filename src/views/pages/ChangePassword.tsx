import { motion } from 'motion/react';
import { ArrowLeft, KeyRound } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ChangePassword() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <div className="mb-12">
          <Link 
            to="/profile/settings"
            className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors inline-flex items-center gap-2 mb-8"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Settings
          </Link>
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-2">
              Change Password
            </h1>
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
              Update your security credentials
            </p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-800/50 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
        >
          <form className="p-6 sm:p-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-500 ml-1">Current Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-shadow"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-500 ml-1">New Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-shadow"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-500 ml-1">Confirm New Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-shadow"
              />
            </div>
            <div className="pt-4">
              <button className="w-full px-8 py-4 rounded-xl bg-black dark:bg-white text-white dark:text-black text-[10px] font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <KeyRound className="w-4 h-4" /> Update Password
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
