import { buildPageMetadata, MAHARAJ_NAME_HI } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'फोटो गैलरी (कथा एवं गतिविधियाँ) | Photo Gallery',
  description: `${MAHARAJ_NAME_HI} के पावन सानिध्य में आयोजित श्रीमद्भागवत कथाओं, गौशाला, गुरुकुल एवं उत्सवों की पावन झलकियां — श्री मानस पीठ।`,
  path: '/gallery',
  image: '/images/crowd-katha-1.png',
  keywords: ['Shri Manas Peeth Gallery', 'Bhagwat Katha Photos', 'श्री मानस पीठ फोटो गैलरी']
});

export default function GalleryLayout({ children }) {
  return children;
}
