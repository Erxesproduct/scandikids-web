import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.zochil.shop',
      },
      {
        protocol: 'https',
        hostname: 'ai-image.zochil.dev',
      },
    ],
  },
};

export default nextConfig;
