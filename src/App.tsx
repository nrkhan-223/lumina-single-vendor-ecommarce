import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useProductStore } from './stores/productStore';

import { useOrderStore } from './stores/orderStore';

// Core Customer Pages (Eagerly Loaded for Immediate Shell Interaction)
import { Layout } from './pages/customer/Layout';
import { Home } from './pages/customer/Home';
import { CategoryPage } from './pages/customer/CategoryPage';
import { ProductDetails } from './pages/customer/ProductDetails';
import { Checkout } from './pages/customer/Checkout';
import { ScrollToTop } from './components/ScrollToTop';

// Secondary Customer Pages (Code-Split / Lazy Loaded)
const Account = lazy(() => import('./pages/customer/Account').then(m => ({ default: m.Account })));
const Profile = lazy(() => import('./pages/customer/Profile').then(m => ({ default: m.Profile })));
const PersonalInfo = lazy(() => import('./pages/customer/PersonalInfo').then(m => ({ default: m.PersonalInfo })));
const SavedAddresses = lazy(() => import('./pages/customer/SavedAddresses').then(m => ({ default: m.SavedAddresses })));
const Settings = lazy(() => import('./pages/customer/Settings').then(m => ({ default: m.Settings })));
const ChangePassword = lazy(() => import('./pages/customer/ChangePassword').then(m => ({ default: m.ChangePassword })));
const OrderHistory = lazy(() => import('./pages/customer/OrderHistory').then(m => ({ default: m.OrderHistory })));
const OrderDetails = lazy(() => import('./pages/customer/OrderDetails').then(m => ({ default: m.OrderDetails })));

// Admin Pages (Code-Split / Lazy Loaded to isolate heavy dashboard & analytics bundles)
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts').then(m => ({ default: m.AdminProducts })));
const AdminAddProduct = lazy(() => import('./pages/admin/AdminAddProduct').then(m => ({ default: m.AdminAddProduct })));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders').then(m => ({ default: m.AdminOrders })));
const AdminOrderDetails = lazy(() => import('./pages/admin/AdminOrderDetails').then(m => ({ default: m.AdminOrderDetails })));
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers').then(m => ({ default: m.AdminCustomers })));
const AdminCustomerDetails = lazy(() => import('./pages/admin/AdminCustomerDetails').then(m => ({ default: m.AdminCustomerDetails })));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings').then(m => ({ default: m.AdminSettings })));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages').then(m => ({ default: m.AdminMessages })));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin').then(m => ({ default: m.AdminLogin })));

// Minimalist Loading Fallback matching Lumina Design
function RouteLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] w-full">
      <div className="flex flex-col items-center gap-3">
        <div className="w-6 h-6 border-2 border-zinc-900 dark:border-white border-t-transparent dark:border-t-transparent rounded-full animate-spin" />
        <span className="text-[10px] font-black tracking-widest uppercase text-zinc-400">Loading</span>
      </div>
    </div>
  );
}

export default function App() {
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const fetchOrders = useOrderStore((state) => state.fetchOrders);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, [fetchProducts, fetchOrders]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          {/* Storefront Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="category/:category" element={<CategoryPage />} />
            <Route path="category/:category/:subcategory" element={<CategoryPage />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="account" element={<Account />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/info" element={<PersonalInfo />} />
            <Route path="profile/addresses" element={<SavedAddresses />} />
            <Route path="profile/settings" element={<Settings />} />
            <Route path="profile/password" element={<ChangePassword />} />
            <Route path="orders" element={<OrderHistory />} />
            <Route path="orders/:id" element={<OrderDetails />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/add" element={<AdminAddProduct />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="orders/:id" element={<AdminOrderDetails />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="customers/:id" element={<AdminCustomerDetails />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
