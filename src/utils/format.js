export function formatCurrency(value) {
  if (value === null || value === undefined || value === '' || Number.isNaN(Number(value))) {
    return '—';
  }
  return `₹${Number(value).toFixed(2)}`;
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return '—';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function getGoogleMapsUrl(shop) {
  const query = encodeURIComponent(`${shop.name}, ${shop.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getWhatsAppUrl(shop, customText = '') {
  const digits = (shop.whatsapp || shop.phone || '919919691818').replace(/[^0-9]/g, '');
  const normalized = digits.length === 10 ? `91${digits}` : digits.startsWith('0') ? `91${digits.slice(1)}` : digits;
  const base = `https://wa.me/${normalized}`;
  if (!customText) return base;
  return `${base}?text=${encodeURIComponent(customText)}`;
}

export function getTelHref(phone) {
  const cleaned = String(phone || '9919691818').replace(/[^0-9+]/g, '');
  return `tel:${cleaned}`;
}
