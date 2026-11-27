export function trackAddToCart(product) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'add_to_cart', {
      currency: 'IDR',
      value: product.price,
      product_name: product.name,
      umkm_name: product.umkm,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_brand: product.umkm,
          item_category: product.category,
          price: product.price,
          quantity: 1,
        },
      ],
    });
  }
}

export function trackViewCart(itemCount, subtotal) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'view_cart', {
      currency: 'IDR',
      value: subtotal,
      item_count: itemCount,
    });
  }
}

export function trackCheckoutWhatsApp(totalValue, itemCount, deliveryPoint) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'checkout_whatsapp', {
      currency: 'IDR',
      value: totalValue,
      item_count: itemCount,
      delivery_point: deliveryPoint,
    });
  }
}
