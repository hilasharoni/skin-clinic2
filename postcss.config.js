/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Add real image hosting domains here if you serve images from a CMS or CDN.
    // Local /public images require no configuration.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
