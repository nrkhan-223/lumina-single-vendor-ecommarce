import { motion } from 'motion/react';
import { Package, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useOrderStore } from '../../stores/orderStore';

export function OrderHistory() {
  const orders = useOrderStore((state) => state.orders);
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-4">
              Order History
            </h1>
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
              Track and manage your recent purchases
            </p>
          </div>
          <Link 
            to="/profile"
            className="text-[10px] font-black tracking-widest uppercase text-zinc-900 dark:text-white hover:text-zinc-500 transition-colors border-b-2 border-black dark:border-white pb-1 inline-flex items-center gap-2 self-start sm:self-auto"
          >
            Back to Profile <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="space-y-8">
          {orders.map((order, idx) => {
            const isDelivered = order.status === 'Delivered';
            
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/70 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/50 dark:border-zinc-800/50 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.3)] transition-shadow duration-500"
              >
                {/* Order Header */}
                <div className="p-5 sm:p-6 bg-white/40 dark:bg-zinc-950/40 border-b border-zinc-200/50 dark:border-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-y-4">
                  <div className="grid grid-cols-2 sm:flex sm:gap-10 gap-x-4">
                    <div>
                      <p className="text-[9px] font-black tracking-widest uppercase text-zinc-500 mb-1">Order Number</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black tracking-widest uppercase text-zinc-500 mb-1">Date Placed</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{order.date}</p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-[9px] font-black tracking-widest uppercase text-zinc-500 mb-1">Total Amount</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 sm:pt-0 border-t border-zinc-200/50 dark:border-zinc-800/50 sm:border-0">
                    <div className="sm:hidden block">
                      <p className="text-[9px] font-black tracking-widest uppercase text-zinc-500 mb-1">Total Amount</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">${order.total.toFixed(2)}</p>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest uppercase ${isDelivered ? 'bg-green-500/10 text-green-700 dark:text-green-400' : 'bg-blue-500/10 text-blue-700 dark:text-blue-400'}`}>
                      {isDelivered ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {order.status}
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4">
                    {order.items.map((item, i) => (
                      <div 
                        key={i} 
                        className="flex items-center gap-4 pb-4 border-b border-zinc-200/50 dark:border-zinc-800/50 last:border-0 last:pb-0"
                      >
                        <div className="w-12 h-12 bg-white dark:bg-zinc-950 rounded-xl overflow-hidden shrink-0 shadow-sm border border-zinc-100 dark:border-zinc-800">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <div className="flex-1 min-w-0 py-0.5">
                          <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase truncate mb-0.5">{item.name}</h4>
                          <div className="flex items-center gap-2 text-[9px] font-black tracking-widest uppercase text-zinc-500">
                            <span>{item.category}</span>
                            {item.quantity > 1 && (
                              <>
                                <span>&bull;</span>
                                <span>Qty {item.quantity}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-bold text-zinc-900 dark:text-white">${item.price?.toFixed(2) || '0.00'}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-zinc-200/50 dark:border-zinc-800/50 flex justify-end">
                    <Link to={`/orders/${order.id}`} className="w-full sm:w-auto px-6 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black text-[10px] font-black tracking-widest uppercase hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors text-center shadow-md hover:shadow-lg">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
