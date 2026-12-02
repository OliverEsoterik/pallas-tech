import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const isProd = process.env.CONTEXT === "production";

const siteUrl = isProd
  ? "https://oliveresoterik.github.io/pallas-tech"
  : "http://localhost:4321";

export default defineConfig({
  site: siteUrl,
  base: isProd ? "/pallas-tech" : "",
  trailingSlash: "never",
  integrations: [sitemap()],
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});