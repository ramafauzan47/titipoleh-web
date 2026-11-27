import { ArrowDown, Train, Building2, CheckCircle2, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToCatalog = (e) => {
    e.preventDefault();
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-gradient-to-b from-[#FAF6F0] via-[#F5EFE4] to-[#FAF6F0]">
      {/* Subtle decorative heritage blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#C85A32]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#1B4332]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C85A32]/25 bg-[#C85A32]/10 px-3.5 py-1.5 text-xs font-semibold text-[#A94522]">
            <Sparkles className="h-3.5 w-3.5" />
            Harga Asli Produsen • 1 Ongkir Rp 12.000
          </div>

          <h1 className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#1B4332] sm:text-4xl lg:text-5xl">
            Oleh-Oleh Khas Semarang Tanpa Macet &amp; Antre
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4A554E] sm:text-lg">
            Pesan lumpia, wingko, dan tahu bakso dari berbagai UMKM lokal dalam satu
            keranjang. Diantar langsung ke lobi hotel atau titik temu Stasiun Tawang
            &amp; Poncol.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#katalog"
              onClick={scrollToCatalog}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#C85A32] px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-[#C85A32]/20 transition-all hover:bg-[#A94522] active:scale-[0.98]"
            >
              Lihat Katalog
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#tentang"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D7CBB8] bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F1E9DC]"
            >
              Cara Kerja TitipOleh
            </a>
          </div>

          {/* Trust Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#4A554E] sm:text-sm">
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
          <div className="rounded-2xl border border-[#E2D6C3] bg-white p-5 shadow-xl shadow-[#1B4332]/5 sm:p-6">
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
              <strong>Tips Kabin Kereta:</strong> Tambahkan opsi <em>Kardus Kabin Travel</em> (+Rp 10.000) agar oleh-oleh dari berbagai toko rapi dalam satu boks kokoh.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
