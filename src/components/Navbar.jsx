import { ShoppingBag, MapPin } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF6F0] shadow-sm transition-transform group-hover:scale-105">
            <span className="font-display text-lg font-bold tracking-tight">T</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xl font-bold tracking-tight text-[#1B4332]">
                TitipOleh
              </span>
              <span className="hidden rounded-full bg-[#C85A32]/15 px-2 py-0.5 text-[11px] font-semibold text-[#C85A32] sm:inline-block">
                Semarang
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#5C665E]">
              Agregator Oleh-Oleh UMKM Lokal
            </p>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#3A443C] md:flex">
          <a href="#tentang" className="transition-colors hover:text-[#C85A32]">
            Keunggulan
          </a>
          <a href="#katalog" className="transition-colors hover:text-[#C85A32]">
            Katalog UMKM
          </a>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1E9DC] px-3 py-1 text-xs font-medium text-[#1B4332]">
            <MapPin className="h-3.5 w-3.5 text-[#C85A32]" />
            Tawang • Poncol • Hotel
          </span>
        </nav>

        {/* Cart Button */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label="Buka keranjang belanja"
          className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-[#FAF6F0] shadow-sm transition-all hover:bg-[#2D5A43] active:scale-[0.98]"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:inline">Keranjang</span>
          {cartCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C85A32] px-1.5 text-xs font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
