import { useEffect } from 'react';
import { Outlet, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut, ArrowLeft, Sun, Moon, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { useThemeStore } from '../../stores/themeStore';
import { useMessageStore } from '../../stores';
import { ApiClient } from '../../api/apiClient';

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeStore();
  const { conversations } = useMessageStore();

  const isAdmin = localStorage.getItem('isAdminAuthenticated') === 'true';

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLogout = () => {
    ApiClient.adminLogout();
    navigate('/admin/login');
  };

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const unreadMessages = conversations.reduce((sum, conv) => sum + conv.unreadByAdmin, 0);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Customers', path: '/admin/customers', icon: Users },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare, badge: unreadMessages },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col z-20"
      >
        <div className="h-20 flex items-center px-8 border-b border-zinc-200 dark:border-zinc-800">
          <Link to="/" className="text-xl font-black tracking-[0.2em] uppercase text-black dark:text-white flex items-center gap-2">
            <span className="w-8 h-8 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center rounded-full text-xs">M</span>
            Minimal
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-8">
          <div className="px-6 space-y-1 mb-8">
            <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400 mb-4 px-2">Menu</h4>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold tracking-widest uppercase transition-all ${
                    isActive 
                      ? 'bg-black dark:bg-white text-white dark:text-black' 
                      : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </div>
                  {item.badge ? (
                    <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
          <button 
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-widest uppercase text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white transition-all"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <Link 
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-widest uppercase text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Storefront
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-widest uppercase text-zinc-500 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950">
        <div className="p-8 md:p-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
