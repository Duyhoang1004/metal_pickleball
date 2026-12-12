import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75, 85],
  },
  // Tiếng Việt là ngôn ngữ mặc định và nằm ở "/", tiếng Anh ở "/en".
  async redirects() {
    return [{ source: "/vi", destination: "/", permanent: true }];
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/vi" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
