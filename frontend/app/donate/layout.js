import { buildPageMetadata } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'दान एवं सेवा सहयोग (Donate) | श्री मानस पीठ ट्रस्ट',
  description: 'श्री मानस पीठ ट्रस्ट (खजुरीताल, मैहर म.प्र.) के गौशाला, अन्नक्षेत्र एवं वैदिक गुरुकुल के लिए आधिकारिक बैंक खाता, UPI एवं QR कोड द्वारा दान सहयोग करें।',
  path: '/donate',
  image: '/images/donation-qr.png',
  keywords: ['Donate Shri Manas Peeth', 'Manas Peeth Trust Donation UPI', 'गौ सेवा दान']
});

export default function DonateLayout({ children }) {
  return children;
}
