import { useState, useRef, useEffect } from 'react';
import {
  ShoppingBag,
  MapPin,
  User,
  ChevronDown,
  History,
  LogOut,
} from 'lucide-react';

export default function Navbar({
  cartCount,
  cartBounce,
  onOpenCart,
  currentUser,
  onOpenAuth,
  onOpenOrders,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2D6C3] bg-[#FAF6F0] shadow-sm transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              aria-hidden="true"
            >
              {/* Warm Sun / Heritage Halo */}
              <circle cx="20" cy="14" r="9" fill="#C85A32" fillOpacity="0.14" />

              {/* Siluet Tugu Muda Semarang */}
              <path
                d="M20 4.5L21.8 11.5L22.4 20.5H17.6L18.2 11.5L20 4.5Z"
                fill="#1B4332"
              />
              {/* Tugu Muda Base & Pedestal */}
              <rect x="16.2" y="20.5" width="7.6" height="2.2" rx="0.6" fill="#1B4332" />
              {/* Flame/Peak Highlight */}
              <circle cx="20" cy="4.8" r="1.2" fill="#C85A32" />

              {/* Pegangan Keranjang Oleh-Oleh */}
              <path
                d="M12.5 22.5C12.5 18.2 15.8 15 20 15C24.2 15 27.5 18.2 27.5 22.5"
                stroke="#C85A32"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Badan Keranjang Oleh-Oleh */}
              <path
                d="M9.5 22.5H30.5L28.2 32.8C27.9 34 26.8 34.8 25.6 34.8H14.4C13.2 34.8 12.1 34 11.8 32.8L9.5 22.5Z"
                fill="#C85A32"
              />
              {/* Bibir Keranjang */}
              <rect x="8.2" y="21.5" width="23.6" height="2.6" rx="1.3" fill="#1B4332" />

              {/* Aksen Anyaman Keranjang */}
              <path
                d="M14.5 26.8H25.5M15.5 30.5H24.5"
                stroke="#FAF6F0"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </svg>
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

        {/* Right Actions: Auth & Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          {currentUser ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD1BE] bg-white px-3 py-2 text-xs font-semibold text-[#1B4332] shadow-2xs transition-colors hover:bg-[#F1E9DC] sm:px-3.5 sm:py-2.5 sm:text-sm"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C85A32]/15 text-[#C85A32]">
                  <User className="h-3.5 w-3.5" />
                </span>
                <span className="max-w-[85px] truncate sm:max-w-[140px]">
                  {currentUser.name}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#5C665E] transition-transform ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white py-1.5 shadow-xl"
                >
                  <div className="border-b border-[#F1E9DC] px-4 py-2.5">
                    <p className="truncate text-xs font-bold text-[#1B4332]">
                      {currentUser.name}
                    </p>
                    <p className="truncate text-[11px] text-[#5C665E]">
                      {currentUser.contact}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenOrders();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#FAF6F0]"
                  >
                    <History className="h-4 w-4 text-[#C85A32]" />
                    Riwayat Pesanan
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD1BE] bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-[#1B4332] shadow-2xs transition-colors hover:border-[#C85A32]/50 hover:bg-[#F1E9DC] sm:px-3.5 sm:py-2.5 sm:text-sm"
            >
              <User className="h-3.5 w-3.5 shrink-0 text-[#C85A32] sm:h-4 sm:w-4" />
              <span className="sm:hidden">Masuk</span>
              <span className="hidden sm:inline">Masuk / Daftar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Buka keranjang belanja"
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1B4332] px-3 py-1.5 text-sm font-semibold text-[#FAF6F0] shadow-sm transition-all hover:bg-[#2D5A43] active:scale-[0.98] sm:px-4 sm:py-2.5"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Keranjang</span>
            {cartCount > 0 && (
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C85A32] px-1.5 text-xs font-bold text-white transition-transform duration-300 ${
                  cartBounce ? 'scale-125 animate-bounce' : 'scale-100'
                }`}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
