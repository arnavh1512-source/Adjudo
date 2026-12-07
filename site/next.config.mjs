/** @type {import('next').NextConfig} */
const nextConfig = {
  // The homepage is a static page in public/v2 (its kit's CSS and scripts sit beside it); / serves it.
  async rewrites() { return { beforeFiles: [{ source: '/', destination: '/v2/index.html' }] }; },
  // The old preview address goes to the homepage, so the page has one URL.
  async redirects() { return [{ source: '/v2', destination: '/', permanent: true }]; },
  experimental: { optimizePackageImports: ['@astryxdesign/core'] },
};
export default nextConfig;
