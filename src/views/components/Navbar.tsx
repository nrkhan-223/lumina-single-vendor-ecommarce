import { useState, useMemo } from 'react';
import { ShoppingBag, Search, Menu, User, Sun, Moon, X, ChevronRight, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCartController } from '../../controllers/customer/useCartController';
import { useThemeController } from '../../controllers/shared/useThemeController';
import { useProductController } from '../../controllers/customer/useProductController';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const { itemCount, openCart } = useCartController();
  const { theme, toggleTheme } = useThemeController();
  const { getAllProducts } = useProductController();
  const location = useLocation();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (path: string) => location.pathname === path;
  
  const allProducts = getAllProducts();
  
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return allProducts.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    ).slice(0, 8); // Limit to top 8 results for grid view
  }, [searchQuery, allProducts]);

  const openSearch = () => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(true);
    setSearchQuery('');
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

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
              <button 
                onClick={openSearch}
                className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors hidden sm:block"
              >
                <Search className="w-4 h-4 stroke-[2]" />
              </button>
              <Link 
                to="/account"
                className="p-2 text-zinc-900 dark:text-zinc-100 hover:text-zinc-500 dark:hover:text-zinc-400 transition-colors hidden sm:block"
              >
                <User className="w-4 h-4 stroke-[2]" />
              </Link>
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

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl flex flex-col"
          >
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col h-full">
              {/* Search Header */}
              <div className="flex items-center justify-between mb-8 sm:mb-16">
                <span className="text-[10px] font-black tracking-widest uppercase text-zinc-500">Search</span>
                <button 
                  onClick={closeSearch}
                  className="p-4 -mr-4 rounded-full text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Search Input */}
              <div className="relative mb-8 sm:mb-12">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  autoFocus
                  className="w-full bg-transparent border-none outline-none text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-800 focus:ring-0 px-0"
                />
              </div>

              {/* Search Results */}
              <div className="flex-1 overflow-y-auto pb-20 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {searchQuery.trim() !== '' && searchResults.length === 0 ? (
                  <p className="text-zinc-500 dark:text-zinc-400 text-lg">No results found for "{searchQuery}"</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-none">
                    {searchResults.map((product, idx) => (
                      <motion.div 
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link 
                          to={`/product/${product.id}`}
                          onClick={closeSearch}
                          className="group flex md:flex-col items-center md:items-start gap-4 sm:gap-6 p-2 sm:p-4 md:p-5 -ml-2 sm:-ml-4 md:ml-0 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors h-full"
                        >
                          <div className="w-16 h-20 sm:w-24 sm:h-32 md:w-full md:h-auto md:aspect-[4/5] rounded-xl bg-zinc-100 dark:bg-zinc-900 overflow-hidden shrink-0">
                            <img 
                              src={product.imageUrl} 
                              alt={product.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                            />
                          </div>
                          <div className="flex-1 md:w-full md:mt-2">
                            <h3 className="text-base sm:text-2xl md:text-lg font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-1 sm:mb-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors md:line-clamp-2">{product.name}</h3>
                            <p className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-zinc-500">{product.category} &mdash; ${product.price.toFixed(2)}</p>
                          </div>
                          <div className="md:hidden w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center group-hover:bg-black group-hover:dark:bg-white group-hover:border-black group-hover:dark:border-white transition-all shrink-0">
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-white group-hover:dark:text-black" />
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
  

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={openSearch}
                      className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
                    >
                      <Search className="w-4 h-4" /> Search
                    </button>
                  </div>
                <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400 mb-2 py-1">Explore</h4>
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
                    <Link 
                      to="/account"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
                    >
                      <User className="w-4 h-4" /> Account
                    </Link>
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
