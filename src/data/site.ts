export const site = {
  name: "D'titans Food",
  tagline: "Masakan Rumahan & Katering",
  description:
    "Masakan rumahan dan katering untuk keluarga, syukuran, dan acara Anda. Tanyakan menu D'titans Food langsung melalui WhatsApp.",
  url: "https://dtitanfood.vercel.app",
  locale: "id_ID",
  language: "id",
  themeColor: "#F7F1E7",
  /**
   * Independent contact verification gates.
   * Each channel only renders as an active link when its own flag is true
   * and its destination value is valid.
   */
  contactVerification: {
    whatsappVerified: false,
    instagramVerified: false,
  },
  // Placeholder values — inactive until corresponding verification flag is true.
  whatsappNumber: "6281234567890",
  instagramUrl: "https://instagram.com/dtitansfood",
  // Intentionally unset until the e-book is available.
  ebookPurchaseUrl: "",
  generalMessage:
    "Halo D'titans Food, saya ingin bertanya tentang menu dan pesanan.",
  socialImage: "/og-image.jpg",
  socialImageAlt:
    "Ilustrasi sementara sajian masakan rumahan D'titans Food.",
  features: {
    /** Set false to hide Gallery if unique authentic photos are unavailable at release. */
    gallery: true,
  },
} as const;

const allNavigation = [
  { label: "Favorit", href: "#favorit" },
  { label: "Katering", href: "#katering" },
  { label: "Cerita Kami", href: "#cerita" },
  { label: "Galeri", href: "#galeri" },
  { label: "Cara Pesan", href: "#cara-pesan" },
] as const;

export const navigation = allNavigation.filter(
  (item) => item.href !== "#galeri" || site.features.gallery
);

export const foodApps = [
  {
    name: "GoFood",
    href: "#",
    logo: "/images/food-apps/gojek.svg",
    note: "Segera hadir",
  },
  {
    name: "GrabFood",
    href: "#",
    logo: "/images/food-apps/grab.svg",
    note: "Segera hadir",
  },
  {
    name: "ShopeeFood",
    href: "#",
    logo: "/images/food-apps/shopee.svg",
    note: "Segera hadir",
  },
] as const;

export function isConfiguredUrl(value: string | null | undefined): value is string {
  return typeof value === "string" && /^(https?:\/\/|mailto:)/.test(value.trim());
}

export function isWhatsAppConfigured(): boolean {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  return site.contactVerification.whatsappVerified && digits.length >= 8;
}

export function isInstagramConfigured(): boolean {
  return (
    site.contactVerification.instagramVerified &&
    isConfiguredUrl(site.instagramUrl)
  );
}

export function buildWhatsAppUrl(
  message: string = site.generalMessage
): string | null {
  if (!isWhatsAppConfigured()) return null;
  const number = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
