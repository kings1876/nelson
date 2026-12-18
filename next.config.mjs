const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  // Clickjacking, base-tag and plugin hardening. A script-src policy is omitted on purpose:
  // Next.js and JSON-LD use inline scripts, so a permissive one would add nothing.
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
];

const longCache = 'public, max-age=2592000, stale-while-revalidate=86400';

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [360, 640, 768, 1024, 1280, 1600],
    imageSizes: [96, 200, 400],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: longCache }] },
      { source: '/logo.webp', headers: [{ key: 'Cache-Control', value: longCache }] },
      { source: '/og.png', headers: [{ key: 'Cache-Control', value: longCache }] },
    ];
  },
  async redirects() {
    return [];
  },
};
export default nextConfig;
