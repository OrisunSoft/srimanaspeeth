import { buildPageMetadata, MAHARAJ_NAME_HI } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'संपर्क करें (Contact) | श्री मानस पीठ, खजुरीताल, मैहर',
  description: `श्री मानस पीठ (खजुरीताल, तहसील अमरपाटन, जिला सतना/मैहर, म.प्र. 485775) से ${MAHARAJ_NAME_HI} की कथा आयोजन, दर्शन एवं सेवा हेतु संपर्क करें।`,
  path: '/contact',
  keywords: ['Contact Shri Manas Peeth', 'Manas Peeth Khajurital Address Phone', 'संपर्क श्री मानस पीठ मैहर']
});

export default function ContactLayout({ children }) {
  return children;
}
