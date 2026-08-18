import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartController } from '../../controllers/useCartController';
import { ArrowLeft, CreditCard, Lock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Checkout() {
  const { cartItems, subtotal, clearCart } = useCartController();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const shipping = 0; // Complimentary shipping
  const total = subtotal + shipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-zinc-900 p-12 rounded-3xl max-w-lg w-full text-center shadow-xl border border-zinc-100 dark:border-zinc-800"
        >
          <div className="w-20 h-20 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-white dark:text-black" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white mb-4 uppercase">Order Confirmed</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
            Thank you for your purchase. We have received your order and will send a confirmation email shortly with your tracking details.
          </p>
          <Link 
            to="/category/all" 
            className="inline-flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black px-8 py-4 text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors w-full"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
        <h2 className="text-2xl font-black tracking-widest text-zinc-900 dark:text-white mb-6 uppercase">Your cart is empty</h2>
        <Link 
          to="/category/all" 
          className="inline-flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black px-8 py-4 text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-[calc(100vh-80px)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 bg-white dark:bg-zinc-900 rounded-full text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-3xl font-black tracking-widest text-zinc-900 dark:text-white uppercase">Checkout</h1>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          
          {/* Left Column - Form */}
          <div className="w-full lg:w-3/5">
            <form onSubmit={handleCheckout} className="space-y-12">
              
              {/* Contact Info */}
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                <h3 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" placeholder="hello@example.com" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                <h3 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Shipping Address</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">First Name</label>
                      <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Last Name</label>
                      <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Street Address</label>
                    <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">City</label>
                      <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Postal Code</label>
                      <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 relative overflow-hidden">
                <div className="absolute top-8 right-8 text-zinc-300 dark:text-zinc-700">
                  <CreditCard className="w-12 h-12" />
                </div>
                <h3 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
                  <Lock className="w-4 h-4" /> Secure Payment
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Card Number</label>
                    <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors font-mono" placeholder="0000 0000 0000 0000" maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Expiry Date</label>
                      <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors font-mono" placeholder="MM/YY" maxLength={5} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">CVC</label>
                      <input required type="text" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors font-mono" placeholder="123" maxLength={4} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={isProcessing}
                className="group relative w-full rounded-2xl bg-black dark:bg-white text-white dark:text-black px-8 py-6 text-xs font-black tracking-[0.2em] uppercase overflow-hidden transition-all shadow-xl hover:shadow-2xl flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center gap-2 group-hover:text-black dark:group-hover:text-white transition-colors duration-500">
                  {isProcessing ? 'Processing Order...' : `Pay $${total.toFixed(2)}`}
                </span>
                <div className="absolute inset-0 h-full w-full bg-zinc-100 dark:bg-zinc-900 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              </button>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-2/5 lg:sticky lg:top-32">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
              <h3 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-8">Order Summary</h3>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-200 dark:[&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-track]:bg-transparent">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 rounded-lg bg-zinc-100 dark:bg-zinc-950 overflow-hidden shrink-0">
                      <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="text-xs font-bold text-zinc-900 dark:text-white leading-tight pr-2">{item.product.name}</h4>
                      {(item.size || item.color) && (
                        <p className="text-[10px] font-black tracking-widest uppercase text-zinc-400 mt-1">
                          {item.size} {item.color && `/ ${item.color}`}
                        </p>
                      )}
                      <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider">Qty: {item.quantity}</p>
                      <p className="text-xs font-bold text-zinc-900 dark:text-white mt-1">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-sm">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-zinc-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping</span>
                  <span className="font-medium text-zinc-900 dark:text-white">Complimentary</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <span className="font-black uppercase tracking-widest text-zinc-900 dark:text-white">Total</span>
                  <span className="text-2xl font-black text-zinc-900 dark:text-white">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
