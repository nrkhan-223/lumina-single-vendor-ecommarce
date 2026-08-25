import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle, Clock, MapPin, CreditCard, Package, Truck, Home } from 'lucide-react';
import { useOrderStore } from '../../stores/orderStore';

const STATUS_STEPS = [
  { id: 'Placed', label: 'Order Placed', icon: Package },
  { id: 'Processing', label: 'Processing', icon: Clock },
  { id: 'Shipped', label: 'Shipped', icon: Truck },
  { id: 'Delivered', label: 'Delivered', icon: Home },
];

const getStepIndex = (status: string) => {
  if (status === 'Delivered') return 3;
  if (status === 'Shipped') return 2;
  if (status === 'Processing') return 1;
  return 0;
};

export function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const orders = useOrderStore((state) => state.orders);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black tracking-tighter uppercase mb-4">Order Not Found</h1>
        <Link to="/orders" className="text-sm font-bold uppercase tracking-widest text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
          Return to Orders
        </Link>
      </div>
    );
  }

  const currentStepIndex = getStepIndex(order.status);
  const isDelivered = order.status === 'Delivered';

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <Link 
            to="/orders"
            className="text-[10px] font-black tracking-widest uppercase text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors inline-flex items-center gap-2 mb-8"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Orders
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase mb-2">
                {order.id}
              </h1>
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-500">
                Placed on {order.date}
              </p>
            </div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase self-start sm:self-auto ${isDelivered ? 'bg-black dark:bg-white text-white dark:text-black' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'}`}>
              {isDelivered ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {order.status}
            </div>
          </div>
        </div>

        {/* Order Status Tracker */}
        <div className="mb-12 p-6 sm:p-8 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm relative overflow-hidden">
          <div className="max-w-3xl mx-auto relative z-10">
            {/* Progress Line */}
            <div className="absolute left-[10%] sm:left-[12.5%] right-[10%] sm:right-[12.5%] top-5 sm:top-6 h-1 bg-zinc-100 dark:bg-zinc-900 rounded-full -z-10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(currentStepIndex / (STATUS_STEPS.length - 1)) * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="absolute left-0 top-0 h-full bg-black dark:bg-white rounded-full shadow-[0_0_10px_rgba(0,0,0,0.2)] dark:shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              />
            </div>

            <div className="flex justify-between relative">
              {STATUS_STEPS.map((step, idx) => {
                const isPast = idx < currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                const isFuture = idx > currentStepIndex;
                const StepIcon = isPast ? CheckCircle : step.icon;

                return (
                  <div key={step.id} className="flex flex-col items-center flex-1">
                    <div className="bg-white dark:bg-zinc-950 px-2 sm:px-4">
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: isCurrent ? [1, 1.1, 1] : 1 }}
                        transition={{ 
                          delay: idx * 0.15,
                          ...(isCurrent && { repeat: Infinity, duration: 2, repeatType: "reverse" })
                        }}
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 relative ${
                          isPast
                            ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                            : isCurrent
                            ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black ring-4 ring-black/10 dark:ring-white/10 shadow-xl'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-300 dark:text-zinc-700'
                        }`}
                      >
                        <StepIcon className={`w-4 h-4 sm:w-5 sm:h-5 ${isPast || isCurrent ? 'stroke-[2.5]' : 'stroke-2'}`} />
                      </motion.div>
                    </div>
                    <div className="mt-4 sm:mt-5 text-center flex flex-col items-center gap-1.5">
                      <p className={`text-[10px] sm:text-xs font-black tracking-widest uppercase transition-colors duration-500 ${
                        isCurrent ? 'text-black dark:text-white' : isPast ? 'text-zinc-600 dark:text-zinc-400' : 'text-zinc-300 dark:text-zinc-700'
                      }`}>
                        {step.label}
                      </p>
                      {isCurrent && (
                        <motion.span 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-[9px] font-bold tracking-widest uppercase text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full"
                        >
                          Active
                        </motion.span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Main Content - Items */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-4">
              Items Ordered
            </h2>
            <div className="space-y-6">
              {order.items.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 sm:gap-6"
                >
                  <div className="w-24 h-32 sm:w-32 sm:h-40 rounded-xl bg-zinc-100 dark:bg-zinc-900 overflow-hidden shrink-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex-1 py-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white uppercase leading-tight mb-1">{item.name}</h3>
                      <p className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-500 mb-2">{item.category}</p>
                      
                      {(item.size || item.color) && (
                        <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">
                          {item.size} {item.color && `/ ${item.color}`}
                        </p>
                      )}
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="text-[10px] font-black tracking-widest uppercase text-zinc-500">Qty: {item.quantity}</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar - Summary & Details */}
          <div className="space-y-12">
            {/* Order Summary */}
            <div>
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-6">
                Summary
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold text-zinc-500">
                  <span>Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-zinc-500">
                  <span>Shipping</span>
                  <span>${order.shipping.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-between text-base font-black text-zinc-900 dark:text-white uppercase">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Details */}
            <div>
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-6 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Shipping
              </h2>
              <div className="text-sm font-bold text-zinc-500 leading-relaxed">
                <p className="text-zinc-900 dark:text-white mb-1">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            {/* Payment Details */}
            <div>
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-6 flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Payment
              </h2>
              <div className="text-sm font-bold text-zinc-500">
                <p>{order.paymentMethod.type} ending in {order.paymentMethod.last4}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
