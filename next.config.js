/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    // Using local images from /public/images
    unoptimized: false,
  },

  eslint: {
    // Prevent ESLint from failing the production build
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
