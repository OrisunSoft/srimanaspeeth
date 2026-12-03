export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://srimanaspeeth.org').replace(/\/+$/, '');

  let eventUrls = [];
  try {
    const pool = require('../api-core/config/database');
    const [rows] = await pool.query(
      'SELECT slug, updated_at FROM events WHERE is_published = 1 ORDER BY start_date DESC'
    );
    if (Array.isArray(rows) && rows.length > 0) {
      eventUrls = rows.map(event => ({
        url: `${baseUrl}/events/${event.slug}`,
        lastModified: new Date(event.updated_at || Date.now()),
        changeFrequency: 'weekly',
        priority: 0.85,
      }));
    }
  } catch (_) {
    try {
      const port = process.env.PORT || '5000';
      if (/^\d+$/.test(String(port))) {
        const res = await fetch(`http://127.0.0.1:${port}/api/events`, { next: { revalidate: 3600 } });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data) {
            eventUrls = data.data.map(event => ({
              url: `${baseUrl}/events/${event.slug}`,
              lastModified: new Date(event.updated_at || Date.now()),
              changeFrequency: 'weekly',
              priority: 0.85,
            }));
          }
        }
      }
    } catch (_) {
      // Expected during offline static build when DB is unavailable
    }
  }

  const staticPages = [
    { route: '', freq: 'daily', priority: 1.0 },
    { route: '/bhagwat-gita', freq: 'weekly', priority: 0.95 },
    { route: '/bhagwat-katha', freq: 'weekly', priority: 0.9 },
    { route: '/maharaj', freq: 'weekly', priority: 0.9 },
    { route: '/events', freq: 'daily', priority: 0.9 },
    { route: '/videos', freq: 'weekly', priority: 0.85 },
    { route: '/about', freq: 'monthly', priority: 0.8 },
    { route: '/seva', freq: 'weekly', priority: 0.8 },
    { route: '/donate', freq: 'monthly', priority: 0.8 },
    { route: '/notifications', freq: 'daily', priority: 0.8 },
    { route: '/gallery', freq: 'weekly', priority: 0.75 },
    { route: '/contact', freq: 'monthly', priority: 0.75 },
  ].map(({ route, freq, priority }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: freq,
    priority,
  }));

  return [...staticPages, ...eventUrls];
}
