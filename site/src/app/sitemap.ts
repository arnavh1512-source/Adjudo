import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

const routes: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/healthcare', priority: 0.9 },
  { path: '/solutions/payers', priority: 0.9 },
  { path: '/solutions/tpas', priority: 0.9 },
  { path: '/solutions/hospitals', priority: 0.9 },
  { path: '/pricing', priority: 0.8 },
  { path: '/security', priority: 0.8 },
  { path: '/about', priority: 0.7 },
  { path: '/careers', priority: 0.6 },
  { path: '/contact', priority: 0.6 },
  { path: '/legal/privacy', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({ url: `${site.url}${r.path === '/' ? '' : r.path}`, lastModified, changeFrequency: 'monthly', priority: r.priority }));
}
