import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, MapPin, Package, Clock, ShoppingBag } from 'lucide-react';
import { useCustomerStore } from '../../stores/customerStore';
import { useOrderStore } from '../../stores/orderStore';

export function AdminCustomerDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const customers = useCustomerStore((state) => state.customers);
  const orders = useOrderStore((state) => state.orders);

  const customer = id ? customers.find(c => c.id === id) : undefined;
  const customerFullName = customer ? `${customer.firstName} ${customer.lastName}`.trim().toLowerCase() : '';
  const customerOrders = customer 
    ? orders.filter(o => o.shippingAddress.name.toLowerCase().includes(customerFullName)) 
    : [];


  if (!customer) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h1 className="text-2xl font-black tracking-tighter uppercase mb-4 text-zinc-900 dark:text-white">Customer Not Found</h1>
        <Link to="/admin/customers" className="text-sm font-bold uppercase tracking-widest text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
          Return to Customers
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/admin/customers')}
            className="p-2 text-zinc-400 hover:text-black dark:hover:text-white transition-colors rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center shrink-0">
              <span className="text-lg font-black text-zinc-900 dark:text-white">
                {customer.firstName[0]}{customer.lastName[0]}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-1">
                {customer.firstName} {customer.lastName}
              </h1>
              <p className="text-sm font-bold tracking-widest text-zinc-500 uppercase flex items-center gap-2">
                Customer ID: {customer.id} • Joined {customer.joinedDate}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <div className={`px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase border ${
             customer.status === 'Active' 
             ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50' 
             : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700'
           }`}>
             {customer.status} Account
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Personal Information & Addresses */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6">Personal Info</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-zinc-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Email Address</p>
                  <a href={`mailto:${customer.email}`} className="font-medium text-zinc-900 dark:text-white hover:underline">{customer.email}</a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-zinc-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Phone Number</p>
                  <p className="font-medium text-zinc-900 dark:text-white">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-zinc-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Date of Birth</p>
                  <p className="font-medium text-zinc-900 dark:text-white">{customer.dob}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Saved Addresses
            </h2>
            {customer.addresses.length > 0 ? (
              <div className="space-y-4">
                {customer.addresses.map((address) => (
                  <div key={address.id} className="p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800/50 relative">
                    {address.isDefault && (
                      <span className="absolute top-4 right-4 text-[10px] font-black tracking-widest uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-2 py-1 rounded">Default</span>
                    )}
                    <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-900 dark:text-white mb-2">{address.type}</h3>
                    <address className="not-italic text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
                      <p className="font-bold text-zinc-900 dark:text-white">{address.name}</p>
                      <p>{address.street}</p>
                      <p>{address.city}, {address.state} {address.zip}</p>
                      <p>{address.country}</p>
                    </address>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-500">No saved addresses found.</p>
            )}
          </div>
        </div>

        {/* Right Column: Order History & Metrics */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5 text-zinc-900 dark:text-white" />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Total Orders</p>
                <p className="text-2xl font-black text-zinc-900 dark:text-white">{customer.totalOrders}</p>
              </div>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                <span className="text-lg font-black text-zinc-900 dark:text-white">$</span>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">Total Spent</p>
                <p className="text-2xl font-black text-zinc-900 dark:text-white">${customer.totalSpent.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Order History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50">
                    <th className="px-6 py-4 text-xs font-bold tracking-widest uppercase text-zinc-500">Order ID</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest uppercase text-zinc-500">Date</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest uppercase text-zinc-500">Total</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest uppercase text-zinc-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {customerOrders.length > 0 ? (
                    customerOrders.map((order) => (
                      <tr key={order.id} className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <Link to={`/admin/orders/${order.id}`} className="text-sm font-bold text-zinc-900 dark:text-white hover:underline">
                            {order.id}
                          </Link>
                        </td>
                        <td className="px-6 py-4 text-sm text-zinc-500">{order.date}</td>
                        <td className="px-6 py-4 text-sm font-medium text-zinc-900 dark:text-white">${order.total.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${
                            order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                            order.status === 'Processing' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                            'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-zinc-500 text-sm">
                        This customer hasn't placed any orders yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
