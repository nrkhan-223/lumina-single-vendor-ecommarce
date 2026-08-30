import { useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { CartSidebar } from '../../components/CartSidebar';
import { ChatWidget } from '../../components/ChatWidget';
import { useThemeStore } from '../../stores/themeStore';

export function Layout() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black flex flex-col transition-colors duration-300">
      <Navbar />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-zinc-950 pt-24 pb-12 mt-20 text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
            <div className="lg:col-span-4">
              <h3 className="text-white text-xs font-black tracking-[0.3em] uppercase mb-6">Lumina Studio</h3>
              <p className="text-sm leading-relaxed max-w-sm mb-8 text-zinc-500">
                Elevating the everyday with architectural essentials. Form, function, and absolute minimal design.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs font-bold tracking-widest uppercase">IG</a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs font-bold tracking-widest uppercase">PT</a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs font-bold tracking-widest uppercase">TW</a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:col-start-6">
              <div>
                <h4 className="text-white text-[10px] font-black tracking-[0.2em] uppercase mb-8">Explore</h4>
                <ul className="space-y-4 text-sm">
                  <li><Link to="/category/all" className="hover:text-white transition-colors">Collection</Link></li>
                  <li><Link to="/category/decor" className="hover:text-white transition-colors">Decor</Link></li>
                  <li><Link to="/category/kitchen" className="hover:text-white transition-colors">Kitchen</Link></li>
                  <li><Link to="/category/living" className="hover:text-white transition-colors">Living</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-white text-[10px] font-black tracking-[0.2em] uppercase mb-8">Support</h4>
                <ul className="space-y-4 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3 lg:col-start-10">
              <h4 className="text-white text-[10px] font-black tracking-[0.2em] uppercase mb-8">Newsletter</h4>
              <p className="text-sm mb-6 text-zinc-500">Subscribe for early access to new collections and exclusive editorial content.</p>
              <div className="flex border-b border-zinc-800 focus-within:border-white transition-colors pb-3 mt-6">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent border-none outline-none w-full text-white text-sm placeholder:text-zinc-600 focus:ring-0 px-0" 
                />
                <button className="text-white text-[10px] font-black tracking-[0.2em] uppercase hover:text-zinc-300 ml-4 shrink-0">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-900 pt-12 flex flex-col items-center">
            <h1 className="text-[12vw] sm:text-[140px] leading-none font-black tracking-tighter text-zinc-900 select-none uppercase mb-12">
              Lumina
            </h1>
            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-600">
              <p>&copy; {new Date().getFullYear()} Lumina Studio</p>
              <div className="flex space-x-8 items-center">
                <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
                <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
                <Link to="/admin/login" className="hover:text-zinc-300 transition-colors text-zinc-500">
                  Admin Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <CartSidebar />
      <ChatWidget />
    </div>
  );
}
