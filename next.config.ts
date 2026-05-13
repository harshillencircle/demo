import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./lib/storyblok/next-image-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.storyblok.com",
      },
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
