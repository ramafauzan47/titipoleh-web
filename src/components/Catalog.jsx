import { useState } from 'react';
import {
  Plus,
  Check,
  Store,
  Clock,
  UtensilsCrossed,
  Snowflake,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import { formatRupiah } from '../utils/format';
import ProductQuickViewModal from './ProductQuickViewModal';

function ProductImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F1E9DC] to-[#E5D7C3] p-4 text-[#8C6D4F]">
        <UtensilsCrossed className="h-10 w-10 opacity-60" />
        <span className="mt-2 text-center text-xs font-medium opacity-80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function Catalog({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    selectedCategory === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  const handleAdd = (product, quantity = 1, variant = null) => {
    const resolvedVariant =
      variant ?? (product.supportsFrozen ? product.variants?.[0] ?? null : null);
    onAddToCart(product, quantity, resolvedVariant);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 850);
  };

  return (
    <section id="katalog" className="border-t border-[#E6DDD0] bg-[#F5EFE4]/60 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#C85A32] uppercase">
              Katalog UMKM Semarang
            </span>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-[#1B4332] sm:text-3xl">
              Oleh-Oleh Autentik Harga Produsen
            </h2>
            <p className="mt-1.5 text-sm text-[#5C665E]">
              Pilih oleh-oleh favorit dari berbagai UMKM lokal, gabungkan dalam 1 keranjang.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori produk">
            {PRODUCT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#1B4332] text-white shadow-sm'
                      : 'border border-[#DDD1BE] bg-white text-[#3A443C] hover:border-[#C85A32]/50 hover:text-[#C85A32]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Image */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProduct(product)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProduct(product);
                    }
                  }}
                  aria-label={`Lihat detail ${product.name}`}
                  className="relative h-32 w-full cursor-pointer overflow-hidden bg-[#F1E9DC] sm:h-48"
                >
                  <ProductImage src={product.image} alt={product.name} />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 sm:top-3 sm:left-3">
                    <span className="rounded-full bg-[#1B4332]/90 px-2 py-0.5 text-[10px] font-semibold text-[#FAF6F0] backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute right-2 bottom-2 sm:right-3 sm:bottom-3">
                    <span className="rounded-lg bg-white/95 px-2 py-0.5 text-[10px] font-medium text-[#3A443C] shadow-sm backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C85A32] sm:text-xs">
                    <Store className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                    <span className="truncate">{product.umkm}</span>
                  </div>

                  <h3 className="font-display mt-1.5 text-sm leading-snug font-bold text-[#1B4332] sm:text-lg">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="cursor-pointer text-left transition-colors hover:text-[#C85A32]"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-2 line-clamp-2 hidden text-xs leading-relaxed text-[#5C665E] sm:block sm:text-sm">
                    {product.description}
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5C665E] sm:mt-3 sm:text-xs">
                    <Clock className="h-3 w-3 shrink-0 text-[#1B4332] sm:h-3.5 sm:w-3.5" />
                    <span className="line-clamp-1">{product.shelfLife}</span>
                  </div>

                  {product.supportsFrozen && (
                    <div className="mt-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-800 sm:text-[11px]">
                        <Snowflake className="h-3 w-3 shrink-0" />
                        Tersedia Frozen
                      </span>
                    </div>
                  )}

                  {/* Price & CTA */}
                  <div className="mt-auto flex flex-col items-stretch gap-2.5 border-t border-[#F1E9DC] pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
                    <div>
                      <span className="block text-[10px] font-medium text-[#6F7871] sm:text-[11px]">
                        Harga Produsen
                      </span>
                      <span className="text-base font-bold text-[#1B4332] sm:text-lg">
                        {formatRupiah(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-[0.97] sm:w-auto sm:px-3.5 sm:py-2.5 sm:text-sm ${
                        isAdded
                          ? 'bg-[#1B4332] text-white'
                          : 'bg-[#C85A32] text-white hover:bg-[#A94522]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          <span>Ditambahkan</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          <span className="sm:hidden">Keranjang</span>
                          <span className="hidden sm:inline">
                            Tambah ke Keranjang
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProductQuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAdd}
      />
    </section>
  );
}
