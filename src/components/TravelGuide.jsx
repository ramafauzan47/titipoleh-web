import { useEffect, useState } from 'react';
import {
  Clock,
  Compass,
  CheckCircle2,
  Bus,
  ArrowRight,
  ShoppingBag,
  X,
} from 'lucide-react';

const TRAVEL_GUIDES = [
  {
    id: 'kota-lama-blenduk',
    title: 'Rute Santai Pagi: Jelajah Kota Lama & Gereja Blenduk',
    tag: 'Wisata Heritage',
    duration: '1,5 – 2 Jam (07.30 – 09.30 WIB)',
    image: '/images/kota-lama.jpg',
    summary:
      'Nikmati suasana klasik Little Netherland di pagi hari sebelum terik matahari, lengkap dengan spot foto arsitektur kolonial.',
    todos: [
      'Berfoto di depan kubah ikonik Gereja Blenduk dan Taman Srigunting.',
      'Jalan santai menyusuri Jalan Letjen Suprapto yang ramah pejalan kaki.',
      'Mampir ngopi pagi atau sarapan ringan di kafe heritage sekitar Kota Lama.',
      'Singgah sebentar ke Galeri Industri Kreatif untuk melihat kerajinan lokal.',
    ],
    transportTip:
      'Hanya sekitar 5–10 menit jalan kaki atau naik ojek singkat dari Stasiun Semarang Tawang. Sangat praktis untuk rute kedatangan pagi.',
  },
  {
    id: 'sam-poo-kong',
    title: 'Wisata Sejarah & Spot Foto Ikonik di Kelenteng Sam Poo Kong',
    tag: 'Sejarah & Budaya',
    duration: '1,5 – 2 Jam (09.00 – 11.00 WIB / Sore)',
    image: '/images/sam-poo-kong.jpg',
    summary:
      'Menyusuri jejak sejarah Laksamana Cheng Ho di kompleks kelenteng megah bernuansa merah-emas khas Semarang.',
    todos: [
      'Mengagumi arsitektur gerbang utama dan pilar merah raksasa di area pelataran.',
      'Mengunjungi Gua Batu dan area sejarah pendaratan Laksamana Cheng Ho.',
      'Berfoto mengenakan busana tradisional Tionghoa yang tersedia untuk disewa.',
      'Mencicipi jajanan ringan di area kuliner sekitar kompleks kelenteng.',
    ],
    transportTip:
      'Berjarak sekitar 15 menit dengan taksi atau ojek online dari kawasan Tugu Muda maupun Jalan Pandanaran.',
  },
  {
    id: 'simpang-lima-malam',
    title: 'Kuliner Malam & Suasana Simpang Lima Sebelum Pulang Kereta',
    tag: 'Kuliner & Malam',
    duration: '1,5 – 2,5 Jam (18.00 – 20.30 WIB)',
    image: '/images/simpang-lima.jpg',
    summary:
      'Tutup liburan Anda dengan kuliner kaki lima legendaris dan gemerlap suasana malam di pusat kota Semarang.',
    todos: [
      'Mencicipi Nasi Ayam, Tahu Gimbal, atau Pecel Yu Sri di sekitar lapangan.',
      'Menikmati suasana santai sore menuju malam di Lapangan Pancasila Simpang Lima.',
      'Melihat semarak sepeda hias lampu warna-warni yang menjadi ciri khas malam hari.',
      'Bersiap menuju titik temu hotel atau stasiun tanpa perlu repot tenteng belanjaan.',
    ],
    transportTip:
      'Dari Simpang Lima menuju Stasiun Tawang atau Poncol hanya sekitar 10–15 menit naik taksi/ojek online (siapkan waktu ekstra saat akhir pekan).',
  },
];

export default function TravelGuide() {
  const [activeGuide, setActiveGuide] = useState(null);

  useEffect(() => {
    if (!activeGuide) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveGuide(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGuide]);

  const handleGoToCatalog = () => {
    setActiveGuide(null);
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="panduan"
      className="border-t border-[#E6DDD0] bg-[#FAF6F0] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#C85A32] uppercase">
            <Compass className="h-3.5 w-3.5" />
            Travel Mini-Guide
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-[#1B4332] sm:text-3xl">
            Panduan Singkat Liburan di Semarang
          </h2>
          <p className="mt-1.5 text-sm text-[#5C665E]">
            Inspirasi rute singkat dan daftar aktivitas seru sebelum kereta Anda berangkat.
          </p>
        </div>

        {/* 3 Guide Cards (2 top + 1 centered bottom on mobile, 3 cols on laptop) */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
          {TRAVEL_GUIDES.map((guide, index) => {
            const isThird = index === 2;
            return (
              <article
                key={guide.id}
                onClick={() => setActiveGuide(guide)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveGuide(guide);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C85A32]/50 hover:shadow-md ${
                  isThird
                    ? 'col-span-2 mx-auto w-[calc(50%-0.375rem)] md:col-span-1 md:w-full'
                    : ''
                }`}
              >
                <div className="relative h-28 w-full overflow-hidden bg-[#F1E9DC] sm:h-48">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                    <span className="rounded-full bg-[#1B4332]/90 px-2 py-0.5 text-[10px] font-semibold text-[#FAF6F0] backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
                      {guide.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-[#C85A32] sm:gap-1.5 sm:text-xs">
                    <Clock className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                    <span className="line-clamp-1">{guide.duration}</span>
                  </div>

                  <h3 className="font-display mt-1.5 text-xs leading-snug font-bold text-[#1B4332] transition-colors group-hover:text-[#C85A32] sm:mt-2 sm:text-base">
                    {guide.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 hidden text-xs leading-relaxed text-[#5C665E] sm:block sm:text-sm">
                    {guide.summary}
                  </p>

                  <div className="mt-auto pt-2.5 sm:pt-4">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1B4332] transition-colors group-hover:text-[#C85A32] sm:gap-1.5 sm:text-xs">
                      Lihat To-Do List
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Article To-Do List Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeGuide.title}
        >
          <div
            className="fixed inset-0 bg-[#1B4332]/45 backdrop-blur-xs"
            onClick={() => setActiveGuide(null)}
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              aria-label="Tutup panduan liburan"
              className="absolute top-3 right-3 z-20 cursor-pointer rounded-full border border-[#E6DDD0] bg-white/95 p-2 text-[#5C665E] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#F1E9DC] hover:text-[#1B4332]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header Image */}
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#F1E9DC]">
              <img
                src={activeGuide.image}
                alt={activeGuide.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/75 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-3 left-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#C85A32] px-2.5 py-1 text-[11px] font-semibold text-white">
                  {activeGuide.tag}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1B4332]">
                  <Clock className="h-3 w-3 text-[#C85A32]" />
                  Estimasi: {activeGuide.duration}
                </span>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
              <div>
                <h3 className="font-display text-xl leading-snug font-bold text-[#1B4332]">
                  {activeGuide.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C665E]">
                  {activeGuide.summary}
                </p>
              </div>

              {/* To-Do List */}
              <div className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
                <h4 className="font-display text-sm font-bold text-[#1B4332]">
                  To-Do List Aktivitas Seru
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeGuide.todos.map((todo) => (
                    <li
                      key={todo}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3A443C] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A32]" />
                      <span>{todo}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Transport Tip */}
              <div className="flex items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-[#F1E9DC]/70 p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1B4332] text-white">
                  <Bus className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1B4332]">
                    Tips Transportasi
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#3A443C]">
                    {activeGuide.transportTip}
                  </p>
                </div>
              </div>

              {/* Bottom CTA Box */}
              <div className="rounded-2xl border border-[#C85A32]/30 bg-gradient-to-br from-[#1B4332] to-[#2D5A43] p-4 text-[#FAF6F0] shadow-md">
                <p className="text-xs leading-relaxed font-medium sm:text-sm">
                  Lelah keliling Semarang? Titip oleh-olehnya di sini, kami antar
                  langsung ke hotel atau Stasiun Tawang!
                </p>
                <button
                  type="button"
                  onClick={handleGoToCatalog}
                  className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C85A32] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#A94522] active:scale-[0.98] sm:text-sm"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Pilih Oleh-Oleh di Katalog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
