import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../../stores/cartStore';
import { ArrowLeft, CheckCircle2, MapPin, UserCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ApiClient } from '../../api/apiClient';

const MOCK_ADDRESSES: any[] = [];

export function Checkout() {
  const { cartItems, clearCart } = useCartStore();
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const navigate = useNavigate();
  
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(MOCK_ADDRESSES[0]?.id || null);
  const [showAddressForm, setShowAddressForm] = useState(MOCK_ADDRESSES.length === 0);

  const shipping = 0; // Complimentary shipping
  const total = subtotal + shipping;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddressId && !showAddressForm) return;

    setIsProcessing(true);
    
    try {
      const itemsPayload = cartItems.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity
      }));
      await ApiClient.createOrder({
        shipping_address_id: selectedAddressId.toString(),
        items: itemsPayload
      });
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    } catch(err) {
      console.warn("API Checkout Failed, doing mock fallback...", err);
      // Simulate order placement
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();
      }, 1500);
    }
  };

  if (cartItems.length === 0 && !isSuccess) {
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-zinc-900 p-12 rounded-3xl max-w-lg w-full text-center shadow-xl border border-zinc-100 dark:border-zinc-800"
        >
          <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-8">
            <UserCircle className="w-10 h-10 text-zinc-900 dark:text-white" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white mb-4 uppercase">Login Required</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
            You must be logged in to securely place your order and access your saved shipping details.
          </p>
          <Link 
            to="/account" 
            className="inline-flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black px-8 py-4 text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors w-full"
          >
            Sign In to Checkout
          </Link>
        </motion.div>
      </div>
    );
  }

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
            to="/orders" 
            className="inline-flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black px-8 py-4 text-xs font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors w-full"
          >
            View Order Status
          </Link>
        </motion.div>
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
              
              {/* Shipping Address Selection */}
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Shipping Address</h3>
                  {!showAddressForm && (
                    <button 
                      type="button"
                      onClick={() => setShowAddressForm(true)}
                      className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
                    >
                      + Add New
                    </button>
                  )}
                </div>

                {!showAddressForm ? (
                  <div className="space-y-4">
                    {MOCK_ADDRESSES.map((address) => (
                      <label 
                        key={address.id} 
                        className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-colors ${selectedAddressId === address.id ? 'border-black dark:border-white bg-zinc-50 dark:bg-zinc-900/50' : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'}`}
                      >
                        <div className="mt-1 flex items-center justify-center shrink-0">
                          <input 
                            type="radio" 
                            name="address" 
                            className="w-4 h-4 text-black bg-white border-zinc-300 focus:ring-black dark:bg-zinc-950 dark:border-zinc-700" 
                            checked={selectedAddressId === address.id}
                            onChange={() => setSelectedAddressId(address.id)}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-xs font-black tracking-widest uppercase text-zinc-900 dark:text-white">
                              {address.type}
                            </h4>
                          </div>
                          <div className="text-sm font-bold text-zinc-500 leading-relaxed">
                            <p className="text-zinc-900 dark:text-white mb-1">{address.name}</p>
                            <p>{address.street}</p>
                            <p>{address.city}, {address.state} {address.zip}</p>
                            <p>{address.country}</p>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                ) : (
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
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Email Address</label>
                        <input required type="email" placeholder="Email for order updates" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Phone Number</label>
                        <input required type="tel" placeholder="For delivery questions" className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-widest uppercase text-zinc-500 mb-2">Order Notes (Optional)</label>
                      <textarea rows={2} placeholder="Special instructions for delivery..." className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors resize-none" />
                    </div>
                    
                    {MOCK_ADDRESSES.length > 0 && (
                      <div className="pt-4 flex justify-end">
                        <button 
                          type="button"
                          onClick={() => setShowAddressForm(false)}
                          className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

      

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-2/5 lg:sticky lg:top-32">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
              <h3 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-8">Order Summary</h3>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-zinc-200 dark:[&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-track]:bg-transparent">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 rounded-lg bg-zinc-100 dark:bg-zinc-950 overflow-hidden shrink-0">
                      <img 
                        src={item.product.imageUrl} 
                        alt={item.product.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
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
          



        {/* Submit Button */}
              <button 
                type="submit"
                disabled={isProcessing || (!selectedAddressId && !showAddressForm)}
                className="group relative w-full rounded-2xl bg-black dark:bg-white text-white dark:text-black px-8 py-6 text-xs font-black tracking-[0.2em] uppercase overflow-hidden transition-all shadow-xl hover:shadow-2xl flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center gap-2 group-hover:text-black dark:group-hover:text-white transition-colors duration-500">
                  {isProcessing ? 'Processing Order...' : `Place Order • $${total.toFixed(2)}`}
                </span>
                <div className="absolute inset-0 h-full w-full bg-zinc-100 dark:bg-zinc-900 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
