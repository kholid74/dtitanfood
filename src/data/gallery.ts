import type { ImageMetadata } from "astro";

import ayamPan from "../assets/images/gallery/ayam-pan.jpg";
import ayamBakar from "../assets/images/products/ayam-bakar.jpg";

export interface GalleryItem {
  image: ImageMetadata;
  alt: string;
  /** Temporary placeholder. Replace with real D'titans Food photography in R2-E. */
  placeholder: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    image: ayamPan,
    alt: "Ilustrasi sementara sajian olahan ayam berbumbu.",
    placeholder: true,
  },
  {
    image: ayamBakar,
    alt: "Ilustrasi sementara hidangan ayam bakar berbumbu.",
    placeholder: true,
  },
];
