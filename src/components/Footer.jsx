import { MapPin, MessageCircle, Clock } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#1B4332] pb-24 text-[#FAF6F0] sm:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2D6C3]/40 bg-[#FAF6F0] shadow-sm">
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
              <span className="font-display text-xl font-bold tracking-tight">
                TitipOleh Semarang
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#D7E3DC]">
              Agregator oleh-oleh UMKM khas Semarang. Satu keranjang, harga asli
              produsen, diantar langsung ke hotel atau stasiun keberangkatan Anda.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-[#F4B99B] uppercase">
              Titik Pengantaran Utama
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#D7E3DC]">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#C85A32]" />
                Lobi Hotel Area Simpang Lima / Pemuda
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#C85A32]" />
                Stasiun Semarang Tawang
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#C85A32]" />
                Stasiun Semarang Poncol
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-[#F4B99B] uppercase">
              Layanan &amp; Jam Operasional
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#D7E3DC]">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#C85A32]" />
                Setiap Hari: 07.00 – 20.00 WIB
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C85A32]" />
                <a
                  href="https://wa.me/6289526513764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#C85A32]/60 underline-offset-4 hover:text-white"
                >
                  WhatsApp Admin: +62 895-2651-3764
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-[#B6C8BE]">
          &copy; {CURRENT_YEAR} TitipOleh Semarang. Dukung UMKM Lokal Kota Atlas.
        </div>
      </div>
    </footer>
  );
}
