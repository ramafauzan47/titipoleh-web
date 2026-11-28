import { useState, useMemo, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Catalog from './components/Catalog';
import TravelGuide from './components/TravelGuide';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';
import AuthModal from './components/AuthModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import { formatRupiah } from './utils/format';
import { trackAddToCart, trackViewCart } from './utils/analytics';
import {
  getCurrentUser,
  logoutUser,
  getOrdersForUser,
  saveOrder,
} from './utils/storage';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [cartBounce, setCartBounce] = useState(false);
  const toastTimerRef = useRef(null);
  const bounceTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
    };
  }, []);

  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [orders, setOrders] = useState(() =>
    getOrdersForUser(getCurrentUser()?.id)
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product, quantity = 1, variant = null) => {
    const itemId = variant ? `${product.id}__${variant}` : product.id;
    const displayLabel = variant
      ? `${product.name} (${variant})`
      : product.name;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        { ...product, id: itemId, name: product.name, variant, quantity },
      ];
    });

    // Show toast notification for 2.5s
    setToastMessage(`✓ ${displayLabel} masuk ke keranjang`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 2500);

    // Trigger bounce/scale animation on Navbar cart badge
    setCartBounce(true);
    if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
    bounceTimerRef.current = window.setTimeout(() => {
      setCartBounce(false);
    }, 600);

    // GA4 event: add_to_cart
    trackAddToCart(product);
  };

  const handleOpenCart = () => {
    setIsCartOpen(true);
    // GA4 event: view_cart
    trackViewCart(cartCount, subtotal);
  };

  const handleUpdateQty = (productId, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setOrders(getOrdersForUser(user.id));
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setOrders([]);
    setIsOrdersOpen(false);
  };

  const handleSaveOrder = (order) => {
    saveOrder(order);
    if (currentUser) {
      setOrders(getOrdersForUser(currentUser.id));
    }
  };

  const hasMobileCartBar = cartCount > 0 && !isCartOpen;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0]">
      {/* Academic Prototype Announcement Banner */}
      <div className="border-b border-[#2D5A43] bg-[#1B4332] px-4 py-1.5 text-center text-[11px] font-medium text-[#FAF6F0] sm:text-xs">
        Prototipe Simulasi E-Commerce — Tugas Akademik (Belum melayani transaksi
        komersial).
      </div>

      <Navbar
        cartCount={cartCount}
        cartBounce={cartBounce}
        onOpenCart={handleOpenCart}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onLogout={handleLogout}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed top-16 left-1/2 z-50 flex w-full max-w-md -translate-x-1/2 justify-center px-4 sm:top-20"
        >
          <div className="rounded-full border border-[#2D5A43] bg-[#1B4332] px-4 py-2.5 text-center text-xs font-semibold text-[#FAF6F0] shadow-xl shadow-[#1B4332]/25 sm:text-sm">
            {toastMessage}
          </div>
        </div>
      )}

      <main className="flex-1">
        <Hero />
        <Features />
        <Catalog onAddToCart={handleAddToCart} />
        <TravelGuide />
      </main>

      <Footer />

      {/* Floating Background Music Player */}
      <AudioPlayer hasMobileCartBar={hasMobileCartBar} />

      {/* Floating Cart Button (especially handy on mobile) */}
      {hasMobileCartBar && (
        <div className="fixed right-4 bottom-4 left-4 z-30 flex justify-center sm:right-6 sm:bottom-6 sm:left-auto">
          <button
            type="button"
            onClick={handleOpenCart}
            className="flex w-full max-w-sm cursor-pointer items-center justify-between gap-4 rounded-2xl bg-[#1B4332] px-5 py-3.5 text-white shadow-xl shadow-[#1B4332]/25 transition-all hover:bg-[#2D5A43] active:scale-[0.99] sm:w-auto"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C85A32] text-xs font-bold">
                {cartCount}
              </span>
              <span className="text-sm font-semibold">Lihat Keranjang</span>
            </div>
            <span className="text-sm font-bold text-[#F4B99B]">
              {formatRupiah(subtotal)}
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        currentUser={currentUser}
        onSaveOrder={handleSaveOrder}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <OrderHistoryModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
      />
    </div>
  );
}
