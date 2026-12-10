import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/data/site.ts";

export default defineConfig({
  site: site.url,
  scopedStyleStrategy: "where",
  integrations: [sitemap()],
  // inline the small CSS so the first paint doesn't wait on extra requests
  build: { inlineStylesheets: "always" },
  vite: {
    build: {
      // Vite's "baseline widely available" browsers. Without it the CSS minifier
      // has no targets and drops the -webkit-backdrop-filter Safari < 18 needs.
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox114",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
