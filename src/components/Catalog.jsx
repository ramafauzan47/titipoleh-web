import { useState } from 'react';
import { Plus, Check, Store, Clock, UtensilsCrossed } from 'lucide-react';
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
    onAddToCart(product, quantity, variant);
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
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#F1E9DC]"
                >
                  <ProductImage src={product.image} alt={product.name} />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-full bg-[#1B4332]/90 px-2.5 py-1 text-[11px] font-semibold text-[#FAF6F0] backdrop-blur-sm">
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute right-3 bottom-3">
                    <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#3A443C] shadow-sm backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C85A32]">
                    <Store className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{product.umkm}</span>
                  </div>

                  <h3 className="font-display mt-1.5 text-lg leading-snug font-bold text-[#1B4332]">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="cursor-pointer text-left transition-colors hover:text-[#C85A32]"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C665E] sm:text-sm">
                    {product.description}
                  </p>

                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#5C665E]">
                    <Clock className="h-3.5 w-3.5 text-[#1B4332]" />
                    <span>{product.shelfLife}</span>
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F1E9DC] pt-4">
                    <div>
                      <span className="block text-[11px] font-medium text-[#6F7871]">
                        Harga Produsen
                      </span>
                      <span className="text-lg font-bold text-[#1B4332]">
                        {formatRupiah(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all active:scale-[0.97] sm:text-sm ${
                        isAdded
                          ? 'bg-[#1B4332] text-white'
                          : 'bg-[#C85A32] text-white hover:bg-[#A94522]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          Ditambahkan
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          Tambah ke Keranjang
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
