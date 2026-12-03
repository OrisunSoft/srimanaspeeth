import { buildPageMetadata, SITE_URL, MAHARAJ_NAME_HI } from '../../../lib/seo';

export async function generateMetadata({ params }) {
  const slug = params?.slug || '';
  let title = 'श्रीमद्भागवत कथा कार्यक्रम विवरण';
  let description = `${MAHARAJ_NAME_HI} के पावन सानिध्य में आयोजित श्रीमद्भागवत कथा एवं धार्मिक उत्सव — श्री मानस पीठ।`;
  let image = '/images/hero-manas-peeth-banner.jpg';

  try {
    const pool = require('../../../api-core/config/database');
    const [rows] = await pool.query(
      'SELECT title_hi, title_en, description_hi, poster_image, city_hi FROM events WHERE slug = ? AND is_published = 1 LIMIT 1',
      [slug]
    );
    if (rows.length > 0) {
      const evt = rows[0];
      title = evt.title_hi || evt.title_en || title;
      const plainDesc = (evt.description_hi || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      description = plainDesc ? plainDesc.slice(0, 160) : `${title} (${evt.city_hi || ''}) — ${MAHARAJ_NAME_HI}`;
      if (evt.poster_image) image = evt.poster_image;
    }
  } catch (_) {
    // Fallback metadata if DB unavailable at build time
  }

  return buildPageMetadata({
    title,
    description,
    path: `/events/${slug}`,
    image,
    keywords: [title, `${SITE_URL}/events/${slug}`]
  });
}

export default function EventSlugLayout({ children }) {
  return children;
}
