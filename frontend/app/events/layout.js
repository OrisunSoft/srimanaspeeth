import { buildPageMetadata, MAHARAJ_NAME_HI } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'आगामी कथा एवं कार्यक्रम | Upcoming Bhagwat Katha & Events',
  description: `${MAHARAJ_NAME_HI} के आगामी एवं पूर्व श्रीमद्भागवत कथा महोत्सव, धार्मिक आयोजन, तिथि, स्थान एवं समय विवरण — श्री मानस पीठ।`,
  path: '/events',
  keywords: ['Upcoming Shrimad Bhagwat Katha', 'Shri Manas Peeth Events', 'आगामी कथा एवं कार्यक्रम']
});

export default function EventsLayout({ children }) {
  return children;
}
