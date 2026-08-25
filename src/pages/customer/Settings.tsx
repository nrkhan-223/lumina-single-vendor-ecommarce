import { motion } from 'motion/react';
import { ArrowLeft, Bell, Lock, Eye, MonitorSmartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Settings() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <Link 
            to="/profile"
            className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors inline-flex items-center gap-2 mb-8"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Profile
          </Link>
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-2">
              Settings
            </h1>
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
              Preferences and security
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-800/50 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
          >
            <div className="p-6 sm:p-8 border-b border-zinc-200/50 dark:border-zinc-800/50 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 text-zinc-900 dark:text-white" />
              </div>
              <div>
                <h2 className="text-sm font-black tracking-widest uppercase text-zinc-900 dark:text-white">Notifications</h2>
                <p className="text-xs font-bold text-zinc-500 mt-1">Manage how we contact you</p>
              </div>
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">Order Updates</p>
                  <p className="text-[10px] font-black tracking-widest uppercase text-zinc-500 mt-1">Email and SMS</p>
                </div>
                <div className="w-12 h-6 bg-black dark:bg-white rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white dark:bg-black rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">Promotions</p>
                  <p className="text-[10px] font-black tracking-widest uppercase text-zinc-500 mt-1">Exclusive offers and news</p>
                </div>
                <div className="w-12 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white dark:bg-zinc-400 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-800/50 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]"
          >
            <div className="p-6 sm:p-8 border-b border-zinc-200/50 dark:border-zinc-800/50 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-zinc-900 dark:text-white" />
              </div>
              <div>
                <h2 className="text-sm font-black tracking-widest uppercase text-zinc-900 dark:text-white">Security</h2>
                <p className="text-xs font-bold text-zinc-500 mt-1">Password and authentication</p>
              </div>
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">Change Password</p>
                  <p className="text-[10px] font-black tracking-widest uppercase text-zinc-500 mt-1">Last updated 3 months ago</p>
                </div>
                <Link to="/profile/password" className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10px] font-black tracking-widest uppercase text-zinc-900 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                  Update
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 sm:p-8 bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-3xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-black tracking-widest uppercase text-red-600 dark:text-red-400">Danger Zone</h2>
                <p className="text-xs font-bold text-red-500/70 mt-1">Permanently delete your account and all data</p>
              </div>
              <button className="px-6 py-3 rounded-xl bg-red-100 dark:bg-red-900/40 text-[10px] font-black tracking-widest uppercase text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors self-start sm:self-auto">
                Delete Account
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
