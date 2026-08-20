import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Core Customer Pages (Eagerly Loaded for Immediate Shell Interaction)
import { Layout } from './views/pages/customer/Layout';
import { Home } from './views/pages/customer/Home';
import { CategoryPage } from './views/pages/customer/CategoryPage';
import { ProductDetails } from './views/pages/customer/ProductDetails';
import { Checkout } from './views/pages/customer/Checkout';
import { ScrollToTop } from './views/components/ScrollToTop';

// Secondary Customer Pages (Code-Split / Lazy Loaded)
const Account = lazy(() => import('./views/pages/customer/Account').then(m => ({ default: m.Account })));
const Profile = lazy(() => import('./views/pages/customer/Profile').then(m => ({ default: m.Profile })));
const PersonalInfo = lazy(() => import('./views/pages/customer/PersonalInfo').then(m => ({ default: m.PersonalInfo })));
const SavedAddresses = lazy(() => import('./views/pages/customer/SavedAddresses').then(m => ({ default: m.SavedAddresses })));
const Settings = lazy(() => import('./views/pages/customer/Settings').then(m => ({ default: m.Settings })));
const ChangePassword = lazy(() => import('./views/pages/customer/ChangePassword').then(m => ({ default: m.ChangePassword })));
const OrderHistory = lazy(() => import('./views/pages/customer/OrderHistory').then(m => ({ default: m.OrderHistory })));
const OrderDetails = lazy(() => import('./views/pages/customer/OrderDetails').then(m => ({ default: m.OrderDetails })));

// Admin Pages (Code-Split / Lazy Loaded to isolate heavy dashboard & analytics bundles)
const AdminLayout = lazy(() => import('./views/pages/admin/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminDashboard = lazy(() => import('./views/pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const AdminProducts = lazy(() => import('./views/pages/admin/AdminProducts').then(m => ({ default: m.AdminProducts })));
const AdminAddProduct = lazy(() => import('./views/pages/admin/AdminAddProduct').then(m => ({ default: m.AdminAddProduct })));
const AdminOrders = lazy(() => import('./views/pages/admin/AdminOrders').then(m => ({ default: m.AdminOrders })));
const AdminOrderDetails = lazy(() => import('./views/pages/admin/AdminOrderDetails').then(m => ({ default: m.AdminOrderDetails })));
const AdminCustomers = lazy(() => import('./views/pages/admin/AdminCustomers').then(m => ({ default: m.AdminCustomers })));
const AdminCustomerDetails = lazy(() => import('./views/pages/admin/AdminCustomerDetails').then(m => ({ default: m.AdminCustomerDetails })));
const AdminSettings = lazy(() => import('./views/pages/admin/AdminSettings').then(m => ({ default: m.AdminSettings })));
const AdminMessages = lazy(() => import('./views/pages/admin/AdminMessages').then(m => ({ default: m.AdminMessages })));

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
