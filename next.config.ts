import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // One canonical host: send www to the bare domain so search engines see a single site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yuwaninternational.com" }],
        destination: "https://yuwaninternational.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
