import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// next-intl plugin: points at the request-config module.
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  images: {
    // Proxy remote images (post covers) through Next — never load them raw in client.
    remotePatterns: [
      { protocol: "https", hostname: "lamahat.ir" },
      { protocol: "https", hostname: "**.lamahat.ir" },
      // Add CDN / storage hosts here as needed.
    ],
  },
  experimental: {
    // Server Actions are the ONLY backend channel (see src/lib/api.ts).
    serverActions: { bodySizeLimit: "2mb" },
  },
};

export default withNextIntl(nextConfig);
