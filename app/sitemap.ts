import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

// Single-page site: one canonical URL (section anchors are not separate pages).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: 'monthly', priority: 1 }];
}
