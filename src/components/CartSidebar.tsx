import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../stores/cartStore';

export function CartSidebar() {
  const { 
    isCartOpen, 
    closeCart, 
    cartItems, 
    updateQuantity, 
    removeItem 
  } = useCartStore();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white dark:bg-zinc-950 shadow-2xl z-50 flex flex-col transition-colors duration-300"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-8 border-b border-zinc-100 dark:border-zinc-900">
              <h2 className="text-xs font-bold tracking-widest uppercase text-zinc-900 dark:text-white">Your Cart</h2>
              <button 
                onClick={closeCart}
                className="p-2 -mr-2 rounded-full text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-8">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                  <div className="w-20 h-20 bg-zinc-50 dark:bg-zinc-900 rounded-full flex items-center justify-center text-zinc-300 dark:text-zinc-600">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-zinc-900 dark:text-white font-bold mb-2">Your cart is empty</p>
                    <p className="text-zinc-500 text-sm">Discover our curated collections.</p>
                  </div>
                  <button 
                    onClick={closeCart}
                    className="mt-4 px-8 py-3 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-6">
                      <div className="w-24 h-32 rounded-xl bg-zinc-100 dark:bg-zinc-900 overflow-hidden shrink-0">
                        <img 
                          src={item.product.imageUrl} 
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex flex-col justify-between flex-1 py-1">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="text-sm font-bold text-zinc-900 dark:text-white leading-tight pr-4">{item.product.name}</h3>
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="p-1 -mr-1 -mt-1 rounded-full text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          {(item.size || item.color) && (
                            <p className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mt-1">
                              {item.size} {item.color && `/ ${item.color}`}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-2 text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-zinc-900 dark:text-white">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-2 text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-zinc-900 dark:text-white">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-zinc-100 dark:border-zinc-900 p-8 bg-zinc-50 dark:bg-zinc-900 transition-colors duration-300">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold tracking-widest uppercase text-zinc-900 dark:text-white">Subtotal</span>
                  <span className="text-lg font-black text-zinc-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-zinc-500 mb-6 text-center">
                  Shipping & taxes calculated at checkout
                </p>
                <Link 
                  to="/checkout"
                  onClick={closeCart}
                  className="flex items-center justify-center w-full rounded-2xl bg-black dark:bg-white text-white dark:text-black px-6 py-5 text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-2xl"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
