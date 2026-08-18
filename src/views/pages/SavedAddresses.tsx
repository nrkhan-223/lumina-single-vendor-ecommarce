import { motion } from 'motion/react';
import { ArrowLeft, Plus, MapPin, Edit2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_ADDRESSES = [
  {
    id: 1,
    type: 'Default Shipping',
    name: 'John Doe',
    street: '123 Minimalist Way',
    city: 'Portland',
    state: 'OR',
    zip: '97204',
    country: 'United States'
  },
  {
    id: 2,
    type: 'Office',
    name: 'John Doe',
    street: '456 Tech Avenue, Suite 100',
    city: 'Seattle',
    state: 'WA',
    zip: '98101',
    country: 'United States'
  }
];

export function SavedAddresses() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <Link 
            to="/profile"
            className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors inline-flex items-center gap-2 mb-8"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Profile
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-2">
                Addresses
              </h1>
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
                Manage your shipping destinations
              </p>
            </div>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black text-[10px] font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-lg hover:shadow-xl self-start sm:self-auto">
              <Plus className="w-4 h-4" /> Add Address
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_ADDRESSES.map((address, idx) => (
            <motion.div
              key={address.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-800/50 rounded-3xl p-6 sm:p-8 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-zinc-900 dark:text-white" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-zinc-900 dark:text-white">
                      {address.type}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-sm font-bold text-zinc-500 leading-relaxed mb-8 flex-1">
                <p className="text-zinc-900 dark:text-white mb-2">{address.name}</p>
                <p>{address.street}</p>
                <p>{address.city}, {address.state} {address.zip}</p>
                <p>{address.country}</p>
              </div>
              {address.type.includes('Default') ? (
                <div className="text-[10px] font-black tracking-widest uppercase text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded-lg self-start">
                  Default Selection
                </div>
              ) : (
                <button className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:hover:text-white transition-colors self-start underline underline-offset-4">
                  Set as Default
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
