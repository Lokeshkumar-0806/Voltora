import React, { useEffect } from 'react';

import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom';

import {
  StoreProvider,
  useStore
} from './context/StoreContext.jsx';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { Icon } from './components/Icon.jsx';

import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Login from './pages/Login.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Account, { Orders } from './pages/Account.jsx';

import {
  Support,
  RegisterProduct,
  AMC,
  Loyalty
} from './pages/Services.jsx';

import {
  Brands,
  Info,
  NotFound
} from './pages/Info.jsx';


// Scroll to top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


// Main website layout
function Layout() {
  const { notice, setNotice } = useStore();

  return (
    <>
      <ScrollToTop />

      <Header />

      <div className="route-content">
        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Products */}
          <Route
            path="/products"
            element={<Catalog key="all" />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />

          <Route
            path="/new-products"
            element={
              <Catalog
                key="new"
                collection="new"
                title="New Products"
              />
            }
          />

          <Route
            path="/best-sellers"
            element={
              <Catalog
                key="best"
                collection="best"
                title="Best Seller"
              />
            }
          />

          <Route
            path="/offers"
            element={
              <Catalog
                key="offers"
                collection="offers"
                title="Offers"
              />
            }
          />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Login />} />

          {/* Shopping */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Customer Account */}
          <Route path="/account" element={<Account />} />
          <Route path="/orders" element={<Orders />} />

          {/* Customer Services */}
          <Route path="/support" element={<Support />} />

          <Route
            path="/register-product"
            element={<RegisterProduct />}
          />

          <Route path="/amc" element={<AMC />} />
          <Route path="/loyalty" element={<Loyalty />} />

          {/* Brands */}
          <Route path="/brands" element={<Brands />} />

          {/* Information Pages */}
          {['about', 'terms', 'privacy', 'shipping'].map(
            (type) => (
              <Route
                key={type}
                path={`/${type}`}
                element={<Info type={type} />}
              />
            )
          )}

          {/* Page Not Found */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </div>

      <Footer />

      {/* Floating Customer Support Button */}
      <Link
        className="floating-support"
        aria-label="Customer support"
        to="/support"
      >
        <Icon name="headset" size={24} />
      </Link>

      {/* Shopping Cart Notification */}
      {notice && (
        <div className="toast" role="status">

          {notice}

          <Link
            to="/cart"
            onClick={() => setNotice('')}
          >
            View cart
          </Link>

          <button
            aria-label="Dismiss"
            onClick={() => setNotice('')}
          >
            <Icon name="close" size={17} />
          </button>

        </div>
      )}

    </>
  );
}


// HashRouter for GitHub Pages deployment
export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <Layout />
      </StoreProvider>
    </HashRouter>
  );
}