/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // app/global-not-found.tsx: one styled 404 for unknown URLs, needed because the app has two root layouts.
  experimental: { globalNotFound: true },
  async redirects() {
    // The English homepage is the site root.
    return [{ source: "/en", destination: "/", permanent: true }];
  },
};

module.exports = nextConfig;
