import '../styles/globals.css';
import { LanguageProvider } from '../components/LanguageContext';
import Header from '../components/Header';
import MarqueeNotification from '../components/MarqueeNotification';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'श्री मानस पीठ | पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज | श्रीमद्भागवत कथा',
    template: '%s | श्री मानस पीठ'
  },
  description: 'श्री मानस पीठ (खजुरीताल, मैहर म.प्र.) सनातन धर्म, पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज के अमृत प्रवचन, श्रीमद्भागवत कथा, गौ सेवा, अन्नदान एवं वैदिक गुरुकुल का पावन तीर्थ।',
  keywords: [
    'श्री मानस पीठ',
    'Shri Manas Peeth',
    'पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज',
    'Jagadguru Ramalalacharya Ji Maharaj',
    'श्रीमद्भागवत कथा',
    'Shrimad Bhagwat Katha',
    'खजुरीताल मैहर',
    'Khajuritaal Maihar',
    'गौ सेवा',
    'वैदिक गुरुकुल',
    'सनातन धर्म'
  ],
  authors: [{ name: 'Shri Manas Peeth Trust' }],
  creator: 'Shri Manas Peeth Trust',
  openGraph: {
    title: 'श्री मानस पीठ | पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज',
    description: 'सनातन संस्कृति, अध्यात्म एवं श्रीमद्भागवत कथा का पावन केंद्र - श्री मानस पीठ, खजुरीताल, मैहर (म.प्र.)।',
    url: 'https://shrimanaspeeth.org',
    siteName: 'श्री मानस पीठ (Shri Manas Peeth)',
    images: [
      {
        url: '/images/hero-maharaj-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'श्रीमद्भागवत कथा - श्री मानस पीठ'
      }
    ],
    locale: 'hi_IN',
    type: 'website'
  },
  robots: {
    index: true,
    follow: true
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

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>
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
