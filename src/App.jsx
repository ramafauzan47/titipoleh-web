import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Catalog from './components/Catalog';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { formatRupiah } from './utils/format';
import { trackAddToCart, trackViewCart } from './utils/analytics';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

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

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0]">
      <Navbar cartCount={cartCount} onOpenCart={handleOpenCart} />

      <main className="flex-1">
        <Hero />
        <Features />
        <Catalog onAddToCart={handleAddToCart} />
      </main>

      <Footer />

      {/* Floating Cart Button (especially handy on mobile) */}
      {cartCount > 0 && !isCartOpen && (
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
      />
    </div>
  );
}
