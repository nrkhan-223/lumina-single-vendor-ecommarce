import { motion } from 'motion/react';
import { Package, User, MapPin, CreditCard, Settings, LogOut, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const PROFILE_LINKS = [
  {
    title: 'Order History',
    description: 'Track, return, or buy things again',
    icon: Package,
    to: '/orders',
  },
  {
    title: 'Personal Information',
    description: 'Provide personal details and how we can reach you',
    icon: User,
    to: '/profile/info',
  },
  {
    title: 'Saved Addresses',
    description: 'Manage shipping and billing addresses',
    icon: MapPin,
    to: '/profile/addresses',
  },
  {
    title: 'Payment Methods',
    description: 'Manage your saved payment methods',
    icon: CreditCard,
    to: '/profile', // Placeholder route for now
  },
  {
    title: 'Account Settings',
    description: 'Manage your password and security settings',
    icon: Settings,
    to: '/profile/settings',
  }
];

export function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/account');
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-4">
            My Account
          </h1>
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
            Welcome back, John Doe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROFILE_LINKS.map((link, idx) => {
            const Icon = link.icon;
            return (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link
                  to={link.to}
                  className="group block h-full p-8 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-3xl hover:border-black dark:hover:border-white transition-all duration-500 hover:shadow-xl"
                >
                  <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all duration-500">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h3 className="text-lg font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-2">
                    {link.title}
                  </h3>
                  <p className="text-xs font-medium text-zinc-500 leading-relaxed mb-6">
                    {link.description}
                  </p>
                  <div className="flex items-center text-[10px] font-black tracking-widest uppercase text-zinc-900 dark:text-white mt-auto">
                    Manage <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: PROFILE_LINKS.length * 0.1 }}
          >
             <button
               onClick={handleLogout}
               className="group w-full h-full p-8 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-900 rounded-3xl hover:border-red-500 dark:hover:border-red-500 transition-all duration-500 text-left hover:shadow-xl"
             >
               <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-950 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all duration-500 text-red-500">
                 <LogOut className="w-5 h-5 stroke-[1.5]" />
               </div>
               <h3 className="text-lg font-black tracking-tight text-red-500 uppercase mb-2">
                 Sign Out
               </h3>
               <p className="text-xs font-medium text-zinc-500 leading-relaxed mb-6">
                 Log out of your account on this device
               </p>
             </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
