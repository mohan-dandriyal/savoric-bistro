import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [88],
  },
  outputFileTracingIncludes: {
    "/media/*": ["./assets/photos/*.jpg"],
  },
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
};

export default nextConfig;
