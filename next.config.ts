import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  compress: true,
  allowedDevOrigins: ['*.trycloudflare.com', 'localhost:3000', '192.168.1.2:3000'],
  images: {
    unoptimized: true,
    localPatterns: [
      {
        pathname: '/images/**',
      },
    ],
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
