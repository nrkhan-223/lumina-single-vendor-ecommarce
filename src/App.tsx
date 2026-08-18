import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './views/pages/Layout';
import { Home } from './views/pages/Home';
import { CategoryPage } from './views/pages/CategoryPage';
import { ProductDetails } from './views/pages/ProductDetails';
import { Checkout } from './views/pages/Checkout';
import { Account } from './views/pages/Account';
import { Profile } from './views/pages/Profile';
import { PersonalInfo } from './views/pages/PersonalInfo';
import { SavedAddresses } from './views/pages/SavedAddresses';
import { Settings } from './views/pages/Settings';
import { ChangePassword } from './views/pages/ChangePassword';
import { OrderHistory } from './views/pages/OrderHistory';
import { OrderDetails } from './views/pages/OrderDetails';
import { ScrollToTop } from './views/components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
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
      </Routes>
    </BrowserRouter>
  );
}
