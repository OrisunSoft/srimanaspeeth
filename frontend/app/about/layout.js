import { buildPageMetadata, MAHARAJ_NAME_HI } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'हमारे बारे में (About Shri Manas Peeth) | खजुरीताल, मैहर',
  description: `श्री रामानन्दाचार्य मानसपीठ (Manas Peeth / Shree Manas Peeth), खजुरीताल, मैहर (म.प्र.) का पावन परिचय, उद्देश्य, गौ सेवा, वैदिक गुरुकुल एवं ${MAHARAJ_NAME_HI} का मार्गदर्शन।`,
  path: '/about',
  image: '/images/maharaj-pranam.png',
  keywords: ['About Shri Manas Peeth', 'Manas Peeth Khajurital History', 'श्री रामानन्दाचार्य मानसपीठ मैहर']
});

export default function AboutLayout({ children }) {
  return children;
}
