import { defineConfig } from "astro/config";
import alpine from "@astrojs/alpinejs";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  server: {
    port: 3000,
    host: true,
  },
  build: {
    assets: "assets",
    inlineStylesheets: "auto",
  },
  integrations: [
    alpine({
      entrypoint: "/src/entrypoint",
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    css: {
      devSourcemap: true,
    },
  },
});
