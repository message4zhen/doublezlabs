import type { NextConfig } from "next";

/**
 * Fully static build: `next build` writes prerendered HTML to ./out,
 * which Wrangler serves as Workers static assets (see wrangler.jsonc).
 *
 * To add server features later (API routes, a contact form), remove
 * `output: "export"` and adopt @opennextjs/cloudflare — see README.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // No image optimisation server in a static export.
    unoptimized: true,
  },
};

export default nextConfig;
