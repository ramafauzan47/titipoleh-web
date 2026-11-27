import { Layers, MapPinned, PackageCheck } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Multi-Toko 1 Ongkir',
    description:
      'Gabungkan lumpia, wingko, tahu bakso, hingga bandeng presto dari berbagai UMKM Semarang dalam satu keranjang dengan ongkos kirim rute flat Rp 12.000.',
    accent: 'bg-[#C85A32]/12 text-[#C85A32]',
  },
  {
    icon: MapPinned,
    title: 'Titip Hotel & Stasiun',
    description:
      'Bebas macet dan buru-buru sebelum kereta berangkat. Pesanan diantar tepat waktu ke lobi hotel area Simpang Lima/Pemuda atau Stasiun Tawang & Poncol.',
    accent: 'bg-[#1B4332]/12 text-[#1B4332]',
  },
  {
    icon: PackageCheck,
    title: 'Kemasan Kabin Aman & Segar',
    description:
      'Semua produk diambil segar (produksi baru H-1) langsung dari dapur UMKM dan tersedia opsi kardus ramah kabin kereta yang rapi, tidak berbau, dan aman ditumpuk.',
    accent: 'bg-[#C85A32]/12 text-[#C85A32]',
  },
];

export default function Features() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-bold tracking-widest text-[#C85A32] uppercase">
          Tentang TitipOleh
        </span>
        <h2 className="font-display mt-2 text-2xl font-bold text-[#1B4332] sm:text-3xl">
          Belanja Oleh-Oleh Semarang Jadi Lebih Santai
        </h2>
        <p className="mt-2.5 text-sm text-[#5C665E] sm:text-base">
          Tidak perlu keliling kota dari satu toko ke toko lain. Kami kurasi UMKM
          terpercaya dengan harga asli produsen.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-[#E6DDD0] bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#C85A32]/40 hover:shadow-md"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.accent}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#1B4332]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C665E]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
