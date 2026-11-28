import { useState, useEffect } from 'react';
import { ArrowDown, Train, Building2, CheckCircle2, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  {
    src: '/images/simpang-lima.jpg',
    alt: 'Kawasan Simpang Lima Semarang',
    positionClass: 'object-[50%_40%] lg:object-center',
  },
  {
    src: '/images/lawang-sewu.jpg',
    alt: 'Gedung Bersejarah Lawang Sewu Semarang',
    positionClass: 'object-[50%_30%] lg:object-center',
  },
  {
    src: '/images/kota-lama.jpg',
    alt: 'Kawasan Heritage Kota Lama Semarang',
    positionClass: 'object-[50%_35%] lg:object-center',
  },
  {
    src: '/images/sam-poo-kong.jpg',
    alt: 'Klenteng Sam Poo Kong Semarang',
    positionClass: 'object-[50%_35%] lg:object-center',
  },
  {
    src: '/images/stasiun-tawang.jpg',
    alt: 'Stasiun Semarang Tawang',
    positionClass: 'object-[50%_40%] lg:object-center',
  },
  {
    src: '/images/gereja-blenduk.jpg',
    alt: 'Gereja Blenduk Kota Lama Semarang',
    positionClass: 'object-[50%_30%] lg:object-center',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  const scrollToCatalog = (e) => {
    e.preventDefault();
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-[#FAF6F0]">
      {/* Background Slideshow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[300px] sm:h-[390px] lg:inset-0 lg:h-full"
      >
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
              slide.positionClass
            } ${index === activeSlide ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}

        {/* Warm Cream Transparent Gradient Overlays (lighter for sharper photos) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F0]/55 via-[#FAF6F0]/45 to-[#FAF6F0]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F0]/15 via-[#FAF6F0]/30 to-[#FAF6F0] lg:from-[#FAF6F0]/20 lg:via-transparent lg:to-[#FAF6F0]/45" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-7 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C85A32]/30 bg-[#FAF6F0]/90 px-3.5 py-1.5 text-xs font-semibold text-[#A94522] shadow-2xs backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Harga Asli Produsen • 1 Ongkir Rp 12.000
          </div>

          <h1 className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#1B4332] drop-shadow-[0_2px_10px_rgba(250,246,240,0.95)] sm:text-4xl lg:text-5xl">
            Oleh-Oleh Khas Semarang Tanpa Macet &amp; Antre
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-[#1F2421] drop-shadow-[0_1px_8px_rgba(250,246,240,0.95)] sm:text-lg">
            Pesan lumpia, wingko, dan tahu bakso dari berbagai UMKM lokal dalam satu
            keranjang. Diantar langsung ke lobi hotel atau titik temu Stasiun Tawang
            &amp; Poncol.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <a
              href="#katalog"
              onClick={scrollToCatalog}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C85A32] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#C85A32]/25 transition-all hover:bg-[#A94522] active:scale-[0.98] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-base"
            >
              Lihat Katalog
              <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </a>

            <a
              href="#tentang"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D7CBB8] bg-[#FAF6F0]/90 px-4 py-2.5 text-xs font-semibold text-[#1B4332] backdrop-blur-xs transition-colors hover:bg-[#F1E9DC] sm:px-5 sm:py-3.5 sm:text-sm"
            >
              Cara Kerja TitipOleh
            </a>
          </div>

          {/* Trust Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-[#2F3A33] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1B4332]" />
              6+ UMKM Legendaris Semarang
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1B4332]" />
              Produksi Segar H-1
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#1B4332]" />
              Checkout Cepat via WhatsApp
            </span>
          </div>
        </div>

        {/* Right Visual Summary Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2D6C3] bg-white/95 p-5 shadow-xl shadow-[#1B4332]/10 backdrop-blur-sm sm:p-6">
            <div className="flex items-center justify-between border-b border-[#F1E9DC] pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C85A32] uppercase">
                  Rute Pengantaran Harian
                </p>
                <h2 className="font-display mt-0.5 text-lg font-bold text-[#1B4332]">
                  Titik Temu Praktis Traveler
                </h2>
              </div>
              <span className="rounded-lg bg-[#1B4332]/10 px-2.5 py-1 text-xs font-bold text-[#1B4332]">
                Flat Rp 12rb
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3 rounded-xl bg-[#FAF6F0] p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B4332] text-white">
                  <Train className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1B4332]">
                    Stasiun Semarang Tawang &amp; Poncol
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C665E]">
                    Serah terima di pintu masuk/lobi stasiun sebelum jadwal kereta Anda berangkat.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-[#FAF6F0] p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C85A32] text-white">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1B4332]">
                    Lobi Hotel Area Simpang Lima &amp; Pemuda
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C665E]">
                    Titip langsung ke resepsionis atau terima di lobi hotel sesuai jam pilihan Anda.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-dashed border-[#C85A32]/40 bg-[#C85A32]/5 px-4 py-3 text-xs text-[#6B321C]">
              <strong>Tips Kabin Kereta:</strong> Tambahkan opsi <em>Kardus Kabin Travel</em>{' '}(+Rp 10.000) agar oleh-oleh dari berbagai toko rapi dalam satu boks kokoh.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
