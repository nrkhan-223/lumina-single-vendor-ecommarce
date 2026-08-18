import { useState } from 'react';
import { ShoppingBag, Search, Menu, User, Sun, Moon, X, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCartController } from '../../controllers/useCartController';
import { useThemeController } from '../../controllers/useThemeController';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const { itemCount, openCart } = useCartController();
  const { theme, toggleTheme } = useThemeController();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-100 dark:border-zinc-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Left section - Mobile Menu & Desktop Links */}
            <div className="flex-1 flex items-center justify-start">
              <button 
                className="p-2 -ml-2 text-zinc-900 dark:text-zinc-100 sm:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-5 h-5 stroke-[1.5]" />
              </button>
              <div className="hidden sm:flex items-center space-x-8">
                <Link to="/category/all" className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isActive('/category/all') ? 'text-black dark:text-white' : 'text-zinc-400 hover:text-black dark:hover:text-white'}`}>Shop</Link>
                <Link to="/category/decor" className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isActive('/category/decor') ? 'text-black dark:text-white' : 'text-zinc-400 hover:text-black dark:hover:text-white'}`}>Decor</Link>
                <Link to="/category/kitchen" className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${isActive('/category/kitchen') ? 'text-black dark:text-white' : 'text-zinc-400 hover:text-black dark:hover:text-white'}`}>Kitchen</Link>
              </div>
            </div>

            {/* Center - Logo */}
            <div className="flex-shrink-0 flex items-center justify-center">
              <Link to="/" className="text-2xl font-black tracking-[0.3em] text-zinc-900 dark:text-white uppercase ml-3">
                LUMINA
              </Link>
            </div>

            {/* Right section - Search & Cart */}
            <div className="flex-1 flex items-center justify-end space-x-3 sm:space-x-5">
              <button className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors hidden sm:block">
                <Search className="w-4 h-4 stroke-[2]" />
              </button>
              <button className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors hidden sm:block">
                <User className="w-4 h-4 stroke-[2]" />
              </button>
              <button onClick={toggleTheme} className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors">
                {theme === 'dark' ? <Sun className="w-4 h-4 stroke-[2]" /> : <Moon className="w-4 h-4 stroke-[2]" />}
              </button>
              
              {/* Premium Cart Button */}
              <button 
                onClick={openCart}
                className="group flex items-center gap-2.5 bg-zinc-100 dark:bg-zinc-900 hover:bg-black dark:hover:bg-white text-zinc-900 dark:text-zinc-100 hover:text-white dark:hover:text-black px-4 py-2.5 rounded-full transition-all duration-300"
              >
                <ShoppingBag className="w-4 h-4 stroke-[2]" />
                <div className="flex items-center mt-[1px]">
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    Cart
                  </span>
                  {itemCount > 0 && (
                    <span className="ml-2 flex items-center justify-center bg-black dark:bg-white text-white dark:text-black group-hover:bg-white dark:group-hover:bg-black group-hover:text-black dark:group-hover:text-white w-[18px] h-[18px] rounded-full text-[10px] font-black transition-colors">
                      {itemCount}
                    </span>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 sm:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-full max-w-sm bg-white dark:bg-zinc-950 z-50 sm:hidden flex flex-col shadow-2xl border-r border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-900">
                <span className="text-xl font-black tracking-[0.3em] uppercase text-zinc-900 dark:text-white ml-2">
                  Lumina
                </span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 -mr-2 rounded-full text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-8 px-6 flex flex-col gap-8">
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400 mb-2">Explore</h4>
                  <Link 
                    to="/category/all" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between group"
                  >
                    <span className={`text-2xl font-black uppercase tracking-tight ${isActive('/category/all') ? 'text-black dark:text-white' : 'text-zinc-400 group-hover:text-black dark:group-hover:text-white'} transition-colors`}>All Products</span>
                    <ChevronRight className={`w-5 h-5 ${isActive('/category/all') ? 'text-black dark:text-white' : 'text-zinc-300 group-hover:text-black dark:group-hover:text-white'} transition-colors`} />
                  </Link>
                  <Link 
                    to="/category/decor" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between group"
                  >
                    <span className={`text-2xl font-black uppercase tracking-tight ${isActive('/category/decor') ? 'text-black dark:text-white' : 'text-zinc-400 group-hover:text-black dark:group-hover:text-white'} transition-colors`}>Decor</span>
                    <ChevronRight className={`w-5 h-5 ${isActive('/category/decor') ? 'text-black dark:text-white' : 'text-zinc-300 group-hover:text-black dark:group-hover:text-white'} transition-colors`} />
                  </Link>
                  <Link 
                    to="/category/kitchen" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between group"
                  >
                    <span className={`text-2xl font-black uppercase tracking-tight ${isActive('/category/kitchen') ? 'text-black dark:text-white' : 'text-zinc-400 group-hover:text-black dark:group-hover:text-white'} transition-colors`}>Kitchen</span>
                    <ChevronRight className={`w-5 h-5 ${isActive('/category/kitchen') ? 'text-black dark:text-white' : 'text-zinc-300 group-hover:text-black dark:group-hover:text-white'} transition-colors`} />
                  </Link>
                  <Link 
                    to="/category/living" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between group"
                  >
                    <span className={`text-2xl font-black uppercase tracking-tight ${isActive('/category/living') ? 'text-black dark:text-white' : 'text-zinc-400 group-hover:text-black dark:group-hover:text-white'} transition-colors`}>Living</span>
                    <ChevronRight className={`w-5 h-5 ${isActive('/category/living') ? 'text-black dark:text-white' : 'text-zinc-300 group-hover:text-black dark:group-hover:text-white'} transition-colors`} />
                  </Link>
                </div>

                <div className="mt-auto space-y-6 pt-8 border-t border-zinc-100 dark:border-zinc-900">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
                      <User className="w-4 h-4" /> Account
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
                      <Search className="w-4 h-4" /> Search
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
