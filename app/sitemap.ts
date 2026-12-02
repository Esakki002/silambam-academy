import { MetadataRoute } from 'next';
import { FALLBACK_EVENTS, FALLBACK_WEAPONS } from '@/lib/data/fallback';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://teamjsilambam.com';

  const staticRoutes = [
    '',
    '/about',
    '/weapons',
    '/gallery',
    '/events',
    '/admission',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const eventRoutes = FALLBACK_EVENTS.map((event) => ({
    url: `${baseUrl}/events/${event.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...eventRoutes];
}

