import type { ImageMetadata } from "astro";

import tumpeng from "../assets/images/catering/tumpeng.jpg";
import catering from "../assets/images/catering/catering.jpg";

export interface Service {
  slug: string;
  name: string;
  description: string;
  role: "primary" | "supporting";
  /** Null when no accurate photo exists yet (renders neutral development placeholder). */
  image: ImageMetadata | null;
  alt: string;
  placeholder: boolean;
  placeholderNote?: string;
  credit?: {
    label: string;
    href: string;
  };
}

export const services: Service[] = [
  {
    slug: "tumpeng-pesanan-acara",
    name: "Tumpeng & Pesanan Acara",
    description:
      "Tumpeng nasi kuning atau nasi uduk lengkap dengan lauk pendamping untuk syukuran, ulang tahun, peresmian, dan acara keluarga.",
    role: "primary",
    image: tumpeng,
    alt: "Ilustrasi sementara tumpeng nasi kuning dengan lauk pendamping di atas daun pisang.",
    placeholder: true,
    credit: {
      label: "Foto tumpeng: Fidii / CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Sega_Tumpeng.jpg",
    },
  },
  {
    slug: "snack-camilan",
    name: "Snack & Camilan Acara",
    description:
      "Pilihan Dimsum Keju Lumer dan Risoles untuk suguhan arisan, pengajian, rapat, serta kumpul keluarga.",
    role: "supporting",
    image: null,
    alt: "Placeholder pengembangan untuk foto asli Snack & Camilan Acara.",
    placeholder: true,
    placeholderNote: "Foto asli Dimsum Keju Lumer & Risoles menyusul",
  },
  {
    slug: "katering-acara",
    name: "Katering Acara",
    description:
      "Lauk utama seperti Ayam Taliwang dan Kari Ayam beserta paket hidangan untuk acara rumah, arisan, maupun kantor.",
    role: "supporting",
    image: catering,
    alt: "Ilustrasi sementara sajian katering untuk acara.",
    placeholder: true,
  },
];
