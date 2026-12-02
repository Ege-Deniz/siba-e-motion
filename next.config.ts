import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [
      {
        source: "/cdn/:path*",
        destination: "https://sibaemotion.com/:path*",
      },
    ];
  },
};

export default nextConfig;
