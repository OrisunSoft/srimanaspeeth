export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shrimanaspeeth.org';

  let eventUrls = [];
  try {
    const port = process.env.PORT || '5000';
    const res = await fetch(`http://127.0.0.1:${port}/api/events`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.data) {
        eventUrls = data.data.map(event => ({
          url: `${baseUrl}/events/${event.slug}`,
          lastModified: new Date(event.updated_at || Date.now()),
          changeFrequency: 'weekly',
          priority: 0.8,
        }));
      }
    }
  } catch (_) {
    // Expected during offline static build when unified server is not running yet
  }

  const staticPages = [
    '',
    '/about',
    '/maharaj',
    '/bhagwat-katha',
    '/events',
    '/notifications',
    '/gallery',
    '/videos',
    '/seva',
    '/donate',
    '/contact',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.7,
  }));

  return [...staticPages, ...eventUrls];
}
