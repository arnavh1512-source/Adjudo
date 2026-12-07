import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// Search and AI-search crawlers are welcome; everything on this site is public marketing content.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/v2'] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
