import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Cart } from './pages/Cart';
import { Contact } from './pages/Contact';
import { Support } from './pages/Support';
import { Wishlist } from './pages/Wishlist';
import { ProductDetails } from './pages/ProductDetails';
import { Payment } from './pages/Payment';

// ScrollToTop component to reset scroll position on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <WishlistProvider>
        <ToastProvider>
          <HashRouter>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/support" element={<Support />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/payment/:orderId" element={<Payment />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </HashRouter>
        </ToastProvider>
      </WishlistProvider>
    </CartProvider>
  );
};

export default App;