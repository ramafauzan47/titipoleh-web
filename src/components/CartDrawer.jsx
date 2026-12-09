import { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Package,
  MessageCircle,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react';
import {
  DELIVERY_FEE,
  CABIN_BOX_FEE,
  DELIVERY_POINTS,
  WHATSAPP_NUMBER,
} from '../data/products';
import { formatRupiah } from '../utils/format';
import { trackCheckoutWhatsApp, trackPurchase } from '../utils/analytics';

function CartThumbnail({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F1E9DC] to-[#E5D7C3] text-[#8C6D4F]">
        <UtensilsCrossed className="h-6 w-6 opacity-70" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-16 w-16 shrink-0 rounded-xl bg-[#F1E9DC] object-cover"
    />
  );
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  currentUser,
  onSaveOrder,
}) {
  const [useCabinBox, setUseCabinBox] = useState(true);
  const [customerName, setCustomerName] = useState(null);
  const [deliveryPoint, setDeliveryPoint] = useState(DELIVERY_POINTS[0]);
  const [locationDetail, setLocationDetail] = useState('');
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const effectiveCustomerName = customerName ?? currentUser?.name ?? '';

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingCost = cartItems.length > 0 ? DELIVERY_FEE : 0;
  const cabinBoxCost = cartItems.length > 0 && useCabinBox ? CABIN_BOX_FEE : 0;
  const totalPayment = subtotal + shippingCost + cabinBoxCost;

  const handleCheckoutWhatsApp = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    if (!effectiveCustomerName.trim() || !locationDetail.trim()) {
      setFormError('Mohon lengkapi Nama Pemesan dan Detail Lokasi & Jam pengantaran.');
      return;
    }

    setFormError('');

    // Fire GA4 custom event checkout_whatsapp & purchase
    trackCheckoutWhatsApp(totalPayment, totalItems, deliveryPoint);
    trackPurchase(totalPayment, shippingCost, cartItems);

    if (currentUser && onSaveOrder) {
      onSaveOrder({
        id: `ord_${Date.now()}`,
        userId: currentUser.id,
        createdAt: new Date().toISOString(),
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.variant ? `${item.name} (${item.variant})` : item.name,
          umkm: item.umkm,
          price: item.price,
          quantity: item.quantity,
        })),
        subtotal,
        shippingCost,
        cabinBoxCost,
        totalPayment,
        customerName: effectiveCustomerName.trim(),
        deliveryPoint,
        locationDetail: locationDetail.trim(),
      });
    }

    const itemLines = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${
            item.variant ? ` [Varian: ${item.variant}]` : ''
          } (${item.umkm}) x${item.quantity} = ${formatRupiah(
            item.price * item.quantity
          )}`
      )
      .join('\n');

    const message = [
      'Halo TitipOleh Semarang! Saya ingin pesan oleh-oleh:',
      '',
      '*Daftar Pesanan:*',
      itemLines,
      '',
      '*Rincian Biaya:*',
      `- Subtotal Produk: ${formatRupiah(subtotal)}`,
      `- Ongkos Kirim Rute: ${formatRupiah(shippingCost)}`,
      `- Kardus Kabin Travel: ${
        useCabinBox ? formatRupiah(cabinBoxCost) : 'Tidak pakai (Rp 0)'
      }`,
      `*Total Bayar: ${formatRupiah(totalPayment)}*`,
      '',
      '*Data Pengantaran:*',
      `- Nama Pemesan: ${effectiveCustomerName.trim()}`,
      `- Titik Pengantaran: ${deliveryPoint}`,
      `- Detail Lokasi & Jam: ${locationDetail.trim()}`,
      '',
      'Mohon konfirmasi ketersediaan & instruksi pembayarannya. Terima kasih!',
    ].join('\n');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja TitipOleh"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1B4332]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4332] text-white">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1B4332]">
                Keranjang TitipOleh
              </h2>
              <p className="text-xs text-[#5C665E]">
                {totalItems > 0
                  ? `${totalItems} item siap dikonsolidasi`
                  : 'Belum ada produk dipilih'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="cursor-pointer rounded-lg p-2 text-[#5C665E] transition-colors hover:bg-[#F1E9DC] hover:text-[#1B4332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1E9DC] text-[#C85A32]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-[#1B4332]">
                Keranjang Masih Kosong
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#5C665E]">
                Yuk pilih lumpia, wingko, tahu bakso, atau oleh-oleh UMKM Semarang lainnya di katalog.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 cursor-pointer rounded-xl bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A94522]"
              >
                Jelajahi Katalog
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Cart Items */}
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-[#E6DDD0] bg-white p-3.5 shadow-2xs"
                  >
                    <CartThumbnail src={item.image} alt={item.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold text-[#C85A32]">
                        {item.umkm}
                      </p>
                      <h4 className="line-clamp-1 text-sm font-bold text-[#1B4332]">
                        {item.name}
                      </h4>
                      {item.variant && (
                        <span className="mt-1 inline-block rounded-md bg-[#F1E9DC] px-2 py-0.5 text-[11px] font-semibold text-[#1B4332]">
                          Varian: {item.variant}
                        </span>
                      )}
                      <p className="mt-0.5 text-sm font-semibold text-[#3A443C]">
                        {formatRupiah(item.price)}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#E2D6C3] bg-[#FAF6F0]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                            className="cursor-pointer p-1.5 text-[#1B4332] hover:bg-[#F1E9DC]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold text-[#1B4332]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            aria-label={`Tambah jumlah ${item.name}`}
                            className="cursor-pointer p-1.5 text-[#1B4332] hover:bg-[#F1E9DC]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Hapus ${item.name}`}
                          className="cursor-pointer rounded-lg p-1.5 text-[#8A7E72] transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cabin Box Option */}
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4 transition-colors hover:border-[#C85A32]/50">
                <input
                  type="checkbox"
                  checked={useCabinBox}
                  onChange={(e) => setUseCabinBox(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#C85A32] accent-[#C85A32]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4332]">
                      <Package className="h-4 w-4 text-[#C85A32]" />
                      Kardus Kabin Travel
                    </span>
                    <span className="text-xs font-bold text-[#C85A32]">
+{formatRupiah(CABIN_BOX_FEE)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C665E]">
                    Kardus tebal standar bagasi kabin kereta dengan sekat rapi &amp; pegangan jinjing.
                  </p>
                </div>
              </label>

              {/* Delivery Form */}
              <form
                id="checkout-whatsapp-form"
                onSubmit={handleCheckoutWhatsApp}
                className="space-y-3.5 rounded-2xl border border-[#E6DDD0] bg-white p-4"
              >
                <div className="flex items-center gap-2 border-b border-[#F1E9DC] pb-2.5">
                  <MapPin className="h-4 w-4 text-[#C85A32]" />
                  <h3 className="font-display text-sm font-bold text-[#1B4332]">
                    Detail Pengantaran
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="customer-name"
                    className="mb-1 block text-xs font-semibold text-[#3A443C]"
                  >
                    Nama Pemesan <span className="text-[#C85A32]">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={effectiveCustomerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-xl border border-[#DDD1BE] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#9A9083] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-point"
                    className="mb-1 block text-xs font-semibold text-[#3A443C]"
                  >
                    Pilihan Titik Pengantaran <span className="text-[#C85A32]">*</span>
                  </label>
                  <select
                    id="delivery-point"
                    value={deliveryPoint}
                    onChange={(e) => setDeliveryPoint(e.target.value)}
                    className="w-full rounded-xl border border-[#DDD1BE] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  >
                    {DELIVERY_POINTS.map((point) => (
                      <option key={point} value={point}>
                        {point}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="location-detail"
                    className="mb-1 block text-xs font-semibold text-[#3A443C]"
                  >
                    Detail Lokasi &amp; Jam <span className="text-[#C85A32]">*</span>
                  </label>
                  <textarea
                    id="location-detail"
                    rows={2}
                    required
                    value={locationDetail}
                    onChange={(e) => setLocationDetail(e.target.value)}
                    placeholder='Misal: "Hotel Santika kamar 302, jam 11.00 WIB" atau "Kereta Argo Muria jam 16.00"'
                    className="w-full resize-none rounded-xl border border-[#DDD1BE] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#9A9083] focus:border-[#1B4332] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Summary */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#E6DDD0] bg-white px-5 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between text-[#5C665E]">
                <span>Subtotal Produk ({totalItems} item)</span>
                <span className="font-medium text-[#1F2421]">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C665E]">
                <span>Ongkos Kirim Rute</span>
                <span className="font-medium text-[#1F2421]">
                  {formatRupiah(shippingCost)}
                </span>
              </div>
              {useCabinBox && (
                <div className="flex justify-between text-[#5C665E]">
                  <span>Kardus Kabin Travel</span>
                  <span className="font-medium text-[#1F2421]">
                    {formatRupiah(cabinBoxCost)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#F1E9DC] pt-2 text-base font-bold text-[#1B4332]">
                <span>Total Bayar</span>
                <span className="text-[#C85A32]">{formatRupiah(totalPayment)}</span>
              </div>
            </div>

            <p className="mt-3 rounded-lg bg-[#FAF6F0] px-3 py-2 text-center text-[11px] leading-relaxed text-[#5C665E]">
              Metode Pembayaran: Transfer Bank / E-Wallet (Instruksi pembayaran
              dikirim otomatis via WhatsApp)
            </p>

            <button
              type="submit"
              form="checkout-whatsapp-form"
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#2D5A43] active:scale-[0.99]"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan Sekarang via WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
