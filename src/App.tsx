import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './views/pages/Layout';
import { Home } from './views/pages/Home';
import { CategoryPage } from './views/pages/CategoryPage';
import { ProductDetails } from './views/pages/ProductDetails';
import { Checkout } from './views/pages/Checkout';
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
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
