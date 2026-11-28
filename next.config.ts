import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Allow the corporate website to be previewed from phones / other devices on
  // the local network. Without this, Next.js dev blocks the /_next assets and
  // the page loads without JavaScript or CSS (dead menu, invisible content).
  allowedDevOrigins: ['192.168.0.25', 'localhost', '127.0.0.1'],
};

export default nextConfig;
