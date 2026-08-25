import { motion } from 'motion/react';
import { DollarSign, Package, ShoppingCart, Users, ArrowUpRight } from 'lucide-react';
import { useProductStore } from '../../stores/productStore';
import { useOrderStore } from '../../stores/orderStore';
import { useCustomerStore } from '../../stores/customerStore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { name: 'Mon', revenue: 1200 },
  { name: 'Tue', revenue: 2100 },
  { name: 'Wed', revenue: 1800 },
  { name: 'Thu', revenue: 2900 },
  { name: 'Fri', revenue: 2400 },
  { name: 'Sat', revenue: 3800 },
  { name: 'Sun', revenue: 4200 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl shadow-xl">
        <p className="text-[10px] font-black tracking-widest uppercase text-zinc-500 mb-1">{label}</p>
        <p className="text-sm font-black text-zinc-900 dark:text-white">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export function AdminDashboard() {
  const products = useProductStore((state) => state.products);
  const orders = useOrderStore((state) => state.orders);
  const customers = useCustomerStore((state) => state.customers);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalCustomers = customers.length;
  
  const stats = [
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, trend: '+12.5%' },
    { label: 'Active Orders', value: totalOrders.toString(), icon: ShoppingCart, trend: '+4.2%' },
    { label: 'Total Products', value: totalProducts.toString(), icon: Package, trend: '+2' },
    { label: 'Total Customers', value: totalCustomers.toString(), icon: Users, trend: '+18.1%' },
  ];

  // Best selling products by taking top 4 and assigning sales
  const bestSellers = products.slice(0, 4).map((p, i) => ({
    ...p,
    sales: 150 - (i * 25),
  }));

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white uppercase mb-2">Overview</h1>
        <p className="text-sm font-bold tracking-widest text-zinc-500 uppercase">Welcome back, Admin</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-black dark:text-white">
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-950/30 px-2 py-1 rounded-lg">
                {stat.trend}
              </span>
            </div>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-500 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Revenue Overview</h2>
            <select className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400 bg-transparent border-none outline-none cursor-pointer">
              <option className="bg-white dark:bg-zinc-900">Last 7 Days</option>
              <option className="bg-white dark:bg-zinc-900">This Month</option>
              <option className="bg-white dark:bg-zinc-900">This Year</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#71717a" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#71717a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" className="dark:stroke-zinc-800" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#71717a' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#71717a' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#a1a1aa', strokeWidth: 1, strokeDasharray: '3 3' }} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#18181b" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  className="dark:stroke-zinc-100"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-sm font-black tracking-[0.2em] uppercase text-zinc-900 dark:text-white">Best Sellers</h2>
            <button className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-6">
            {bestSellers.map((product) => (
              <div key={product.id} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 overflow-hidden shrink-0">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white truncate mb-1">{product.name}</h4>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">{product.sales} Sales</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">${product.price.toFixed(2)}</p>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
