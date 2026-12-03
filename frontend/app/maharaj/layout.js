import { buildPageMetadata, SITE_URL, MAHARAJ_NAME_HI, MAHARAJ_NAME_EN } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: `${MAHARAJ_NAME_HI} | जीवन परिचय एवं प्रवचन`,
  description: `${MAHARAJ_NAME_HI} (${MAHARAJ_NAME_EN}) — श्री मानस पीठ खजुरीताल, मैहर के पीठाधीश्वर, श्रीमद्भागवत कथा के विख्यात प्रवक्ता एवं सनातन संस्कृति के संवाहक।`,
  path: '/maharaj',
  image: '/images/maharaj-vyaspeeth.png',
  keywords: [
    MAHARAJ_NAME_HI,
    MAHARAJ_NAME_EN,
    'Jagatguru Ramlalacharya Ji',
    'Jagadguru Ramalalacharya Ji Maharaj',
    'Pujya Maharaj Shri Khajurital Maihar',
    'जगद्गुरु रामललाचार्य जी महाराज जीवन परिचय'
  ]
});

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: MAHARAJ_NAME_HI,
  alternateName: [
    MAHARAJ_NAME_EN,
    'Jagatguru Ramlalacharya Ji',
    'Jagadguru Ramlalacharya Ji Maharaj',
    'जगद्गुरु श्री रामललाचार्य जी महाराज'
  ],
  jobTitle: 'पीठाधीश्वर एवं कथा व्यास (Spiritual Master & Shrimad Bhagwat Katha Exponent)',
  affiliation: {
    '@type': 'ReligiousOrganization',
    name: 'श्री मानस पीठ (Shri Manas Peeth)',
    url: SITE_URL
  },
  image: `${SITE_URL}/images/maharaj-vyaspeeth.png`,
  url: `${SITE_URL}/maharaj`,
  sameAs: [
    'https://www.youtube.com/@shrimanaspeeth',
    'https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL',
    'https://www.instagram.com/shri_manas_peeth'
  ]
};

export default function MaharajLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {children}
    </>
  );
}
