/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The English homepage is the site root.
    return [{ source: "/en", destination: "/", permanent: true }];
  },
};

module.exports = nextConfig;
