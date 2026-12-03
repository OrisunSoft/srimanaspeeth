import { buildPageMetadata } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'सेवा एवं सहयोग (गौ सेवा, अन्नदान, गुरुकुल) | Seva & Volunteer',
  description: 'श्री मानस पीठ (खजुरीताल, मैहर) के गौ सेवा, नित्य अन्नदान महाप्रसाद एवं वैदिक गुरुकुल प्रकल्पों में सेवा सहयोग व स्वयंसेवक पंजीकरण करें।',
  path: '/seva',
  image: '/images/gurukul-students.jpg',
  keywords: ['Gau Seva Maihar', 'Annadan Seva', 'Vedic Gurukul Khajuritaal', 'श्री मानस पीठ सेवा']
});

export default function SevaLayout({ children }) {
  return children;
}
