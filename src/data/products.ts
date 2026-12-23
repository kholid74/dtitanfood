import type { ImageMetadata } from "astro";

import ayamBakar from "../assets/images/products/ayam-bakar.jpg";
import ayamPan from "../assets/images/gallery/ayam-pan.jpg";

export interface Product {
  slug: string;
  name: string;
  description: string;
  tier: "primary" | "secondary" | "supporting";
  /** Null when no accurate photo exists yet (renders neutral development placeholder). */
  image: ImageMetadata | null;
  alt: string;
  placeholder: boolean;
  placeholderNote?: string;
}

export const products: Product[] = [
  {
    slug: "dimsum-keju-lumer",
    name: "Dimsum Keju Lumer",
    description:
      "Dimsum keju lumer khas D'titans Food—gurih, lembut, dan cocok untuk camilan harian maupun suguhan acara.",
    tier: "primary",
    image: null,
    alt: "Placeholder pengembangan untuk foto asli Dimsum Keju Lumer.",
    placeholder: true,
    placeholderNote: "Foto asli Dimsum Keju Lumer menyusul",
  },
  {
    slug: "risoles",
    name: "Risoles",
    description:
      "Risoles goreng renyah dengan isian gurih untuk camilan keluarga, arisan, pengajian, maupun snack box acara.",
    tier: "secondary",
    image: null,
    alt: "Placeholder pengembangan untuk foto asli Risoles.",
    placeholder: true,
    placeholderNote: "Foto asli Risoles menyusul",
  },
  {
    slug: "ayam-taliwang",
    name: "Ayam Taliwang",
    description:
      "Ayam bumbu khas Lombok dengan rasa gurih-pedas yang meresap dan aroma bakaran sedap.",
    tier: "supporting",
    image: ayamBakar,
    alt: "Ilustrasi sementara hidangan ayam bakar berbumbu.",
    placeholder: true,
  },
  {
    slug: "kari-ayam",
    name: "Kari Ayam",
    description:
      "Kari ayam berkuah santan gurih dengan rempah hangat, cocok disajikan bersama nasi atau lontong.",
    tier: "supporting",
    image: ayamPan,
    alt: "Ilustrasi sementara kari ayam berbumbu rempah.",
    placeholder: true,
  },
  {
    slug: "paket-lauk-acara",
    name: "Paket Lauk Acara",
    description:
      "Susunan lauk rumahan siap santap yang disesuaikan untuk jamuan keluarga, arisan, atau pertemuan.",
    tier: "supporting",
    image: null,
    alt: "Placeholder pengembangan untuk foto asli Paket Lauk Acara.",
    placeholder: true,
    placeholderNote: "Foto asli Paket Lauk Acara menyusul",
  },
];
