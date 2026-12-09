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

export function trackPurchase(totalValue, shippingCost, cartItems) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try {
      window.gtag('event', 'purchase', {
        transaction_id: `ORD-${Date.now()}`,
        currency: 'IDR',
        value: totalValue,
        shipping: shippingCost,
        items: cartItems.map((item) => ({
          item_id: item.id,
          item_name: item.variant
            ? `${item.name} (${item.variant})`
            : item.name,
          item_brand: item.umkm,
          item_category: item.category,
          price: item.price,
          quantity: item.quantity,
        })),
      });
    } catch {
      // Never block WhatsApp redirect if gtag fails
    }
  }
}
