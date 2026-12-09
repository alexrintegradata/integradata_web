import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://integradata.cl",
  integrations: [sitemap({ filter: (page) => !page.includes("/propuesta/") }), react()],
  vite: {
    plugins: [tailwindcss()]
  },
  server: {
    host: true,
    port: 5173
  }
});
