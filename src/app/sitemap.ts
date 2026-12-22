import type { MetadataRoute } from 'next';
import { routes, path } from '../catalog';
import { siteUrl } from '../metadata';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return routes.map(slug => ({
    url:new URL(path(slug),siteUrl).href,
  }));
}
