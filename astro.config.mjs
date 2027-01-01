import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import AutoImport from "astro-auto-import";
import { defineConfig, sharpImageService } from "astro/config";

export default defineConfig({
  site: "https://ghlbangladesh.com",
  trailingSlash: "never",
  redirects: {
    "/about": "/community",
    "/contact": { status: 302, destination: "/#chapter-leader" },
    "/teams": "/community",
    "/donation": "/community",
    "/reviews": "/community",
    "/programs": "/events",
    "/blog": "/resources",
    "/events/meetup-2026": {
      status: 301,
      destination: "/meetups/meetup-2026",
    },
    "/meetup": { status: 301, destination: "/meetups" },
    "/meetup/meetup-2026": {
      status: 301,
      destination: "/meetups/meetup-2026",
    },
    "/meetups/E1": { status: 301, destination: "/meetups/E1-hasib-ashad" },
    "/meetups/E2": { status: 301, destination: "/meetups/E2-arham-abid" },
    "/meetups/e2-arham-abid": {
      status: 301,
      destination: "/meetups/E2-arham-abid",
    },
    "/meetups/e2-ahram-abid": {
      status: 301,
      destination: "/meetups/E2-arham-abid",
    },
    "/webinars": { status: 301, destination: "/meetups" },
    "/webinars/next-webinar": {
      status: 301,
      destination: "/meetups/E1-hasib-ashad",
    },
    "/meetup/getting-started-with-gohighlevel": {
      status: 301,
      destination: "/meetups/E1-hasib-ashad",
    },
    "/meetups/getting-started-with-gohighlevel": {
      status: 301,
      destination: "/meetups/E1-hasib-ashad",
    },
    "/meetups/online-meetup-2-arham-abid": {
      status: 301,
      destination: "/meetups/E2-arham-abid",
    },
  },
  image: { service: sharpImageService() },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap(),
    AutoImport({
      imports: [
        "@/shortcodes/Button",
        "@/shortcodes/Accordion",
        "@/shortcodes/Notice",
        "@/shortcodes/Video",
        "@/shortcodes/Youtube",
        "@/shortcodes/Tabs",
        "@/shortcodes/Tab",
      ],
    }),
    mdx(),
  ],
  markdown: { shikiConfig: { theme: "one-dark-pro", wrap: true } },
});
