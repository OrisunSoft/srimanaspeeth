export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://srimanaspeeth.org').replace(/\/+$/, '');

export const MAHARAJ_NAME_HI = 'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज';
export const MAHARAJ_NAME_EN = 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj';

export const CORE_SEO_KEYWORDS = [
  // Brand & Spelling Combinations
  'श्री मानस पीठ',
  'मानस पीठ',
  'मानसपीठ',
  'श्री रामानन्दाचार्य मानसपीठ',
  'श्री मानस पीठ खजुरीताल मैहर',
  'Manas Peeth',
  'Manaspeeth',
  'Shri Manas Peeth',
  'Shree Manas Peeth',
  'Sri Manas Peeth',
  'Srimanaspeeth',
  'Shrimanaspeeth',
  'Shri Manas Peeth Khajurital',
  'Shree Manas Peeth Maihar',
  'Manas Peeth Khajuritaal Maihar',
  // Maharaj Ji & Jagatguru Spelling Combinations
  'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज',
  'जगद्गुरु श्री रामललाचार्य जी महाराज',
  'जगद्गुरु रामललाचार्य जी',
  'रामललाचार्य जी महाराज',
  'रामानंदाचार्य जी महाराज',
  'Jagatguru',
  'Jagadguru',
  'Ramlalacharya Ji',
  'Ramalalacharya Ji',
  'Ramlalacharya Ji Maharaj',
  'Jagatguru Ramlalacharya Ji',
  'Jagadguru Ramlalacharya Ji Maharaj',
  'Jagatguru Ramlalacharya',
  'Ramanandacharya Ji Maharaj',
  'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj',
  // Shrimad Bhagwat Katha & Audiobook Combos
  'श्रीमद्भागवत कथा',
  'श्रीमद्भागवत कथा ज्ञान महायज्ञ',
  'श्रीमद्भागवत कथा सप्तह',
  'श्रीमद्भागवत कथा प्रवचन',
  'श्रीमद्भगवद्गीता ऑडियोबुक',
  'भगवद्गीता ऑडियो हिन्दी',
  'गीता समर्पण भाष्य ऑडियोबुक',
  'Shrimad Bhagwat Katha',
  'Shrimad Bhagwat Katha Audio',
  'Shrimad Bhagwat Katha Audiobook',
  'Shrimad Bhagwat Katha Videos',
  'Shrimad Bhagwat Katha Live',
  'Shrimad Bhagavad Gita Audiobook',
  'Bhagwat Gita Audiobook Hindi',
  'Bhagavad Gita Audio Book in Hindi',
  'Samarpan Bhashya Bhagavad Gita Audio',
  'Sanatan Dharma Katha Satsang',
  'खजुरीताल मैहर मध्य प्रदेश',
  'Khajuritaal Maihar Satna MP',
  'गौ सेवा',
  'वैदिक गुरुकुल',
  'अन्नदान सेवा'
];

export function buildPageMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  image = '/images/hero-manas-peeth-banner.jpg',
  noIndex = false
}) {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const ogImageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    title,
    description,
    keywords: Array.from(new Set([...keywords, ...CORE_SEO_KEYWORDS])),
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'श्री मानस पीठ (Shri Manas Peeth)',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      locale: 'hi_IN',
      alternateLocale: ['en_IN'],
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl]
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1
          }
        }
  };
}
