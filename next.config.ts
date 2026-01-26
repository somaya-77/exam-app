import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    // domains: ['exam.elevateegy.com'], 
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'exam.elevateegy.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
