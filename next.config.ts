import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false, // single Lenis instance in dev (matches prod)
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
