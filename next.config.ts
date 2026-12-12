import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Tự động chuyển ảnh sang AVIF/WebP và resize theo màn hình
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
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
