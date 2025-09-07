export function buildWhatsAppLink(phoneIntl: string, text: string) {
  const p = phoneIntl.replace(/[^+\d]/g, "");
  const msg = encodeURIComponent(text);
  return `https://wa.me/${p.startsWith("+") ? p.substring(1) : p}?text=${msg}`;
}

export function openWhatsApp(phoneIntl: string, text: string) {
  const url = buildWhatsAppLink(phoneIntl, text);
  window.open(url, "_blank", "noopener,noreferrer");
}
