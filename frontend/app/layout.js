import '../styles/globals.css';
import { LanguageProvider } from '../components/LanguageContext';
import Header from '../components/Header';
import MarqueeNotification from '../components/MarqueeNotification';
import Footer from '../components/Footer';
import { SITE_URL, CORE_SEO_KEYWORDS, MAHARAJ_NAME_HI, MAHARAJ_NAME_EN } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `श्री मानस पीठ | ${MAHARAJ_NAME_HI} | श्रीमद्भागवत कथा एवं गीता ऑडियोबुक`,
    template: '%s | श्री मानस पीठ (Shri Manas Peeth)'
  },
  description: `श्री मानस पीठ (Manas Peeth / Shree Manas Peeth, खजुरीताल, मैहर म.प्र.) — ${MAHARAJ_NAME_HI} के पावन सानिध्य में श्रीमद्भागवत कथा, श्रीमद्भगवद्गीता ऑडियोबुक, सनातन धर्म प्रवचन, गौ सेवा एवं वैदिक गुरुकुल।`,
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: 'Shri Manas Peeth Trust' }],
  creator: 'Shri Manas Peeth Trust',
  publisher: 'Shri Manas Peeth (श्री रामानन्दाचार्य मानसपीठ)',
  alternates: {
    canonical: SITE_URL
  },
  openGraph: {
    title: `श्री मानस पीठ (Shri Manas Peeth) | ${MAHARAJ_NAME_HI}`,
    description: 'सनातन धर्म, अध्यात्म, श्रीमद्भागवत कथा एवं श्रीमद्भगवद्गीता ऑडियोबुक का पावन केंद्र — श्री मानस पीठ, खजुरीताल, मैहर (म.प्र.)।',
    url: SITE_URL,
    siteName: 'श्री मानस पीठ (Shri Manas Peeth)',
    images: [
      {
        url: '/images/hero-manas-peeth-banner.jpg',
        width: 1024,
        height: 434,
        alt: 'श्री मानस पीठ खजुरीताल — परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज'
      }
    ],
    locale: 'hi_IN',
    alternateLocale: ['en_IN'],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `श्री मानस पीठ (Shri Manas Peeth) | ${MAHARAJ_NAME_HI}`,
    description: 'श्रीमद्भागवत कथा, श्रीमद्भगवद्गीता ऑडियोबुक, गौ सेवा एवं वैदिक गुरुकुल — श्री मानस पीठ, खजुरीताल, मैहर (म.प्र.)।',
    images: ['/images/hero-manas-peeth-banner.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  }
};

export const viewport = {
  themeColor: '#7A1717',
  width: 'device-width',
  initialScale: 1
};

const globalJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ReligiousOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'श्री मानस पीठ (Shri Manas Peeth)',
      alternateName: [
        'Manas Peeth',
        'Shree Manas Peeth',
        'Sri Manas Peeth',
        'Shri Ramanandacharya Manaspeeth',
        'मानस पीठ',
        'श्री रामानन्दाचार्य मानसपीठ'
      ],
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: `${SITE_URL}/images/hero-manas-peeth-banner.jpg`,
      telephone: ['+91-96912-90133', '+91-99813-96782', '+91-88781-01990'],
      email: 'jagadgurushriramanandacharya@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'खजुरीताल, ग्राम एवं पोस्ट: खजुरीताल, तहसील: अमरपाटन',
        addressLocality: 'मैहर (सतना)',
        addressRegion: 'मध्य प्रदेश',
        postalCode: '485775',
        addressCountry: 'IN'
      },
      founder: {
        '@type': 'Person',
        '@id': `${SITE_URL}/maharaj#person`,
        name: MAHARAJ_NAME_HI,
        alternateName: [
          MAHARAJ_NAME_EN,
          'Jagatguru Ramlalacharya Ji',
          'Jagadguru Ramalalacharya Ji Maharaj',
          'Ramlalacharya Ji Maharaj',
          'जगद्गुरु श्री रामललाचार्य जी महाराज'
        ],
        url: `${SITE_URL}/maharaj`,
        image: `${SITE_URL}/images/maharaj-vyaspeeth.png`
      },
      sameAs: [
        'https://www.youtube.com/@shrimanaspeeth',
        'https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL',
        'https://www.instagram.com/shri_manas_peeth'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'श्री मानस पीठ (Shri Manas Peeth)',
      alternateName: ['Manas Peeth', 'Shree Manas Peeth', 'Sri Manas Peeth'],
      inLanguage: ['hi-IN', 'en-IN'],
      publisher: { '@id': `${SITE_URL}/#organization` }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <LanguageProvider>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <MarqueeNotification />
            <main style={{ flex: 1 }}>
              {children}
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
