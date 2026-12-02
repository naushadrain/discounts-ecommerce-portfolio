import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  reactStrictMode: true,
};

export default nextConfig;
