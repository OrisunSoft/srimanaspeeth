import { buildPageMetadata, MAHARAJ_NAME_HI } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'श्रीमद्भागवत कथा ज्ञान महायज्ञ | Shrimad Bhagwat Katha Saptah',
  description: `${MAHARAJ_NAME_HI} के पावन श्रीमुख से सप्तदिवसीय श्रीमद्भागवत कथा ज्ञान महायज्ञ — कथा क्रम, महात्म्य एवं आयोजन संपर्क (श्री मानस पीठ, मैहर)।`,
  path: '/bhagwat-katha',
  keywords: ['Shrimad Bhagwat Katha Saptah', 'Bhagwat Katha 7 Day Schedule', 'श्रीमद्भागवत कथा ज्ञान महायज्ञ', 'भागवत कथा आयोजन']
});

export default function BhagwatKathaLayout({ children }) {
  return children;
}
