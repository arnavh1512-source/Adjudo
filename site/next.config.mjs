/** @type {import('next').NextConfig} */
const nextConfig = {
  // /v2 is the taste-skill redesign preview: a static page in public/v2, kept out of search (robots.txt + noindex).
  async rewrites() { return [{ source: '/v2', destination: '/v2/index.html' }]; },
  experimental: { optimizePackageImports: ['@astryxdesign/core'] },
};
export default nextConfig;
