import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://dtitanfood.vercel.app",
  trailingSlash: "never",
  vite: {
    plugins: [tailwindcss()],
  },
});
