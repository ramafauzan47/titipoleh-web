import { useState, useEffect } from 'react';
import { MapPin, MessageCircle, Clock, X, ShieldCheck, RefreshCw } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const POLICIES = {
  privacy: {
    title: 'Kebijakan Privasi',
    icon: ShieldCheck,
    paragraphs: [
      'TitipOleh Semarang menghargai privasi Anda dan menjaga kerahasiaan seluruh data pemesan (nama, nomor WhatsApp, serta detail lokasi pengantaran di hotel atau stasiun).',
      'Data yang Anda masukkan hanya digunakan untuk keperluan koordinasi pengadaan produk dari UMKM mitra, pengemasan, serta konfirmasi serah terima pesanan melalui WhatsApp.',
      'Kami tidak pernah menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga di luar kebutuhan pengiriman pesanan Anda.',
    ],
  },
  returns: {
    title: 'Kebijakan Pengembalian',
    icon: RefreshCw,
    paragraphs: [
      'Seluruh produk oleh-oleh diproduksi segar H-1 dan diperiksa kelayakannya sebelum diserahkan kepada kurir pengantaran.',
      'Jika saat serah terima di lobi hotel maupun Stasiun Tawang/Poncol ditemukan produk rusak, kemasan bocor, atau basi, kami memberikan garansi ganti baru atau pengembalian dana sesuai nilai produk.',
      'Mohon sertakan foto atau video singkat kondisi produk saat serah terima dan hubungi admin WhatsApp TitipOleh maksimal 2 jam setelah pesanan diterima.',
    ],
  },
};

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null);

  useEffect(() => {
    if (!activePolicy) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePolicy(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolicy]);

  const policy = activePolicy ? POLICIES[activePolicy] : null;
  const PolicyIcon = policy?.icon;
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

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-xs text-[#B6C8BE] sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} TitipOleh Semarang. Dukung UMKM Lokal Kota Atlas.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="cursor-pointer underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('returns')}
              className="cursor-pointer underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Kebijakan Pengembalian
            </button>
          </div>
        </div>
      </div>

      {policy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={policy.title}
        >
          <div
            className="fixed inset-0 bg-[#1B4332]/50 backdrop-blur-xs"
            onClick={() => setActivePolicy(null)}
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] text-[#1F2421] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B4332] text-white">
                  <PolicyIcon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-bold text-[#1B4332]">
                  {policy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label={`Tutup ${policy.title}`}
                className="cursor-pointer rounded-lg p-1.5 text-[#5C665E] transition-colors hover:bg-[#F1E9DC] hover:text-[#1B4332]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 p-5 text-xs leading-relaxed text-[#3A443C] sm:text-sm">
              {policy.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
