import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Store,
  MapPin,
  Clock,
  Tag,
  UtensilsCrossed,
  Snowflake,
} from 'lucide-react';
import { formatRupiah } from '../utils/format';

function QuickViewContent({ product, onClose, onAddToCart }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] ?? null
  );

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedVariant);
    onClose();
  };

  return (
    <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] shadow-2xl md:grid md:grid-cols-12">
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup detail produk"
        className="absolute top-3 right-3 z-20 cursor-pointer rounded-full border border-[#E6DDD0] bg-white/95 p-2 text-[#5C665E] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#F1E9DC] hover:text-[#1B4332]"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Left: Large Photo */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#F1E9DC] md:col-span-5 md:aspect-auto md:h-full">
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F1E9DC] to-[#E5D7C3] p-6 text-[#8C6D4F]">
            <UtensilsCrossed className="h-12 w-12 opacity-60" />
            <span className="mt-2 text-center text-xs font-medium opacity-80">
              {product.name}
            </span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        )}

        <div className="absolute top-3 left-3">
          <span className="rounded-full bg-[#1B4332]/90 px-3 py-1 text-xs font-semibold text-[#FAF6F0] backdrop-blur-sm">
            {product.badge}
          </span>
        </div>
      </div>

      {/* Right: Product Details */}
      <div className="flex flex-1 flex-col overflow-y-auto p-5 sm:p-6 md:col-span-7">
        {/* Category & Shelf Life Badges */}
        <div className="flex flex-wrap items-center gap-2 pr-8">
          <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1B4332] ring-1 ring-[#E6DDD0]">
            <Tag className="h-3 w-3 text-[#C85A32]" />
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5C665E] ring-1 ring-[#E6DDD0]">
            <Clock className="h-3 w-3 text-[#1B4332]" />
            {product.shelfLife}
          </span>
        </div>

        {/* Title & Price */}
        <h2 className="font-display mt-3 text-xl leading-snug font-bold text-[#1B4332] sm:text-2xl">
          {product.name}
        </h2>
        <p className="mt-1.5 text-xl font-bold text-[#C85A32]">
          {formatRupiah(product.price)}
        </p>

        {/* UMKM & Area */}
        <div className="mt-3 space-y-1 rounded-xl border border-[#E6DDD0] bg-white p-3 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-[#1B4332]">
            <Store className="h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
            <span>{product.umkm}</span>
          </div>
          {product.umkmArea && (
            <div className="flex items-center gap-1.5 text-[#5C665E]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1B4332]" />
              <span>{product.umkmArea}</span>
            </div>
          )}
        </div>

        {/* Full Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-[#3A443C]">
          {product.description}
        </p>

        {/* Variant Picker (when relevant) */}
        {product.variants?.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-bold text-[#1B4332]">
              {product.supportsFrozen
                ? 'Opsi Penyajian / Kemasan:'
                : 'Pilih Varian / Jenis:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const isSelected = selectedVariant === variant;
                const isFrozenChoice = variant.toLowerCase().includes('frozen');
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#1B4332] text-white shadow-xs'
                        : 'border border-[#DDD1BE] bg-white text-[#3A443C] hover:border-[#C85A32]/60 hover:text-[#C85A32]'
                    }`}
                  >
                    {isFrozenChoice && <Snowflake className="h-3.5 w-3.5" />}
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity & Add to Cart */}
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E6DDD0] pt-4">
          <div className="inline-flex items-center rounded-xl border border-[#DDD1BE] bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Kurangi jumlah"
              className="cursor-pointer p-2.5 text-[#1B4332] transition-colors hover:bg-[#F1E9DC]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-9 text-center text-sm font-bold text-[#1B4332]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Tambah jumlah"
              className="cursor-pointer p-2.5 text-[#1B4332] transition-colors hover:bg-[#F1E9DC]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C85A32] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#C85A32]/20 transition-all hover:bg-[#A94522] active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" />
            <span>
              Tambah ke Keranjang • {formatRupiah(product.price * quantity)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductQuickViewModal({
  product,
  onClose,
  onAddToCart,
}) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail produk ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-[#1B4332]/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <QuickViewContent
        key={product.id}
        product={product}
        onClose={onClose}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
