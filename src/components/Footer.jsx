import { MapPin, MessageCircle, Clock } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#1B4332] text-[#FAF6F0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C85A32] text-white">
                <span className="font-display text-lg font-bold">T</span>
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
