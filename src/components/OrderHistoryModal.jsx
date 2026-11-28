import { X, History, MapPin, Package, ShoppingBag } from 'lucide-react';
import { formatRupiah } from '../utils/format';

function formatOrderDate(isoString) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export default function OrderHistoryModal({ isOpen, onClose, orders }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Riwayat Pesanan TitipOleh"
    >
      <div
        className="fixed inset-0 bg-[#1B4332]/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4332] text-white">
              <History className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1B4332]">
                Riwayat Pesanan
              </h2>
              <p className="text-xs text-[#5C665E]">
                Daftar transaksi yang pernah di-checkout via WhatsApp
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup riwayat pesanan"
            className="cursor-pointer rounded-lg p-2 text-[#5C665E] transition-colors hover:bg-[#F1E9DC] hover:text-[#1B4332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E9DC] text-[#C85A32]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-base font-bold text-[#1B4332]">
                Belum Ada Riwayat Pesanan
              </h3>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#5C665E]">
                Pesanan yang Anda checkout melalui WhatsApp saat masuk ke akun ini akan tersimpan otomatis di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1E9DC] pb-2.5">
                    <span className="text-xs font-semibold text-[#5C665E]">
                      {formatOrderDate(order.createdAt)}
                    </span>
                    <span className="rounded-full bg-[#1B4332]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#1B4332]">
                      Checkout WhatsApp
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-2 text-xs"
                      >
                        <span className="text-[#1F2421]">
                          <strong className="font-semibold">{item.name}</strong>{' '}
                          <span className="text-[#5C665E]">
                            ({item.umkm}) x{item.quantity}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold text-[#1B4332]">
                          {formatRupiah(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 space-y-1 rounded-xl bg-[#FAF6F0] p-3 text-xs text-[#3A443C]">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
                      <div>
                        <p className="font-semibold text-[#1B4332]">
                          {order.deliveryPoint}
                        </p>
                        <p className="text-[#5C665E]">
                          {order.customerName} • {order.locationDetail}
                        </p>
                      </div>
                    </div>
                    {order.cabinBoxCost > 0 && (
                      <div className="flex items-center gap-1.5 text-[#5C665E]">
                        <Package className="h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
                        <span>Termasuk Kardus Kabin Travel</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#F1E9DC] pt-2.5 text-sm font-bold">
                    <span className="text-[#1B4332]">Total Bayar</span>
                    <span className="text-[#C85A32]">
                      {formatRupiah(order.totalPayment)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
