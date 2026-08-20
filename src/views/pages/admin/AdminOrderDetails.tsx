import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle, Clock, Truck, Home, MapPin, CreditCard, Mail, Phone, Calendar } from 'lucide-react';
import { MOCK_ORDERS } from '../../../models/mockOrders';

export function AdminOrderDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Use mock order for now. In real app, fetch by ID.
  const initialOrder = MOCK_ORDERS.find(o => o.id === id);
  const [order, setOrder] = useState(initialOrder);

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h1 className="text-2xl font-black tracking-tighter uppercase mb-4 text-zinc-900 dark:text-white">Order Not Found</h1>
        <Link to="/admin/orders" className="text-sm font-bold uppercase tracking-widest text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
          Return to Orders
        </Link>
      </div>
    );
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    // In a real app, make an API call to update the status.
    // For now, just update local state.
    setOrder(prev => prev ? { ...prev, status: e.target.value } : null);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50';
      case 'Processing': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800/50';
      case 'Shipped': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800/50';
      default: return 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700';
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/orders')}
            className="p-2 text-zinc-400 hover:text-black dark:hover:text-white transition-colors rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-1">{order.id}</h1>
            <p className="text-sm font-bold tracking-widest text-zinc-500 uppercase flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Placed on {order.date}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800">
           <div className={`px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase border ${getStatusColor(order.status)}`}>
             {order.status}
           </div>
           <select 
             value={order.status}
             onChange={handleStatusChange}
             className="px-4 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
           >
             <option value="Processing">Set Processing</option>
             <option value="Shipped">Set Shipped</option>
             <option value="Delivered">Set Delivered</option>
           </select>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Order Items</h2>
            </div>
            <div className="p-6 space-y-6">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 sm:gap-6 items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-zinc-100 dark:bg-zinc-800 rounded-2xl overflow-hidden shrink-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white truncate">{item.name}</h3>
                    <p className="text-sm text-zinc-500 mt-1">
                      {item.color && <span>{item.color}</span>}
                      {item.size && <span> • {item.size}</span>}
                    </p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-300 mt-2">
                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-black text-zinc-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-950/50 p-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Subtotal</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-300">${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Shipping</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-300">
                  {order.shipping === 0 ? 'Complimentary' : `$${order.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex justify-between">
                <span className="text-sm font-black tracking-widest uppercase text-zinc-900 dark:text-white">Total</span>
                <span className="text-lg font-black text-zinc-900 dark:text-white">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Customer & Shipping */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Customer Info</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white">
                    {order.shippingAddress.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">{order.shippingAddress.name}</p>
                  <div className="flex items-center gap-2 text-sm text-zinc-500 mt-1">
                    <Mail className="w-3.5 h-3.5" />
                    <a href={`mailto:customer@example.com`} className="hover:text-black dark:hover:text-white transition-colors">
                      customer@example.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-500 mt-1">
                    <Phone className="w-3.5 h-3.5" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Shipping Address
            </h2>
            <address className="not-italic text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
              <p className="font-bold text-zinc-900 dark:text-white">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </address>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Payment Method
            </h2>
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-zinc-100 dark:bg-zinc-800 rounded flex items-center justify-center text-xs font-bold uppercase text-zinc-900 dark:text-white">
                {order.paymentMethod.type}
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900 dark:text-white">•••• {order.paymentMethod.last4}</p>
                <p className="text-xs text-zinc-500">Authorized</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
