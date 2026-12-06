/** @type {import('next').NextConfig} */
const nextConfig = {
  // NEXT_DIST_DIR lets a production build run beside the dev server without sharing its .next folder
  distDir: process.env.NEXT_DIST_DIR || ".next",
  serverExternalPackages: ["pdfkit", "pg"],
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400
  },
  async headers() {
    // Let returning visitors reuse large static media instead of re-checking it on every visit
    const cacheForAWeek = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];
    return [
      { source: "/branding/:path*", headers: cacheForAWeek }
    ];
  },
  async redirects() {
    return [
      // One address for the site: www.bsqcap.com goes to bsqcap.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bsqcap.com" }],
        destination: "https://bsqcap.com/:path*",
        permanent: true
      },
      {
        source: "/financial-services",
        destination: "/advisory",
        permanent: true
      },
      {
        source: "/reviews",
        destination: "/",
        permanent: true
      },
      {
        source: "/track-record",
        destination: "/",
        permanent: true
      }
    ];
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  }
};

export default nextConfig;
