import { buildPageMetadata, SITE_URL } from '../../lib/seo';
import { gitaBookInfo, gitaAudioCards } from '../../data/bhagavadGitaData';

export const metadata = buildPageMetadata({
  title: 'श्रीमद्भगवद्गीता ऑडियोबुक (सम्पूर्ण १८ अध्याय) | Shrimad Bhagavad Gita & Katha Audiobook',
  description:
    'श्रीमद्भगवद्गीता [समर्पण-भाष्य] सम्पूर्ण १८ अध्याय हिंदी ऑडियोबुक एवं पीडीएफ निःशुल्क सुनें व डाउनलोड करें — श्री मानस पीठ (Shri Manas Peeth), खजुरीताल, मैहर। Shrimad Bhagavad Gita & Shrimad Bhagwat Katha Audiobook in Hindi.',
  path: '/bhagwat-gita',
  image: '/images/bhagavad-gita-cover.png',
  keywords: [
    'Shrimad Bhagwat Katha Audiobook',
    'Shrimad Bhagavad Gita Audiobook',
    'Bhagwat Gita Audiobook in Hindi',
    'Srimad Bhagavad Gita Audio Book Chapter 1 to 18',
    'Samarpan Bhashya Bhagavad Gita Audio PDF',
    'श्रीमद्भगवद्गीता ऑडियोबुक हिंदी',
    'श्रीमद्भगवद्गीता १८ अध्याय ऑडियो',
    'श्रीमद्भागवत कथा ऑडियोबुक',
    'समर्पण भाष्य गीता ऑडियो',
    'गीता ज्ञान गंगा ऑडियो'
  ]
});

const audiobookJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Book', 'Audiobook'],
  name: gitaBookInfo.title_hi,
  alternateName: [
    gitaBookInfo.title_en,
    'Shrimad Bhagavad Gita Audiobook Hindi',
    'Shrimad Bhagwat Katha & Gita Audiobook',
    'श्रीमद्भगवद्गीता ऑडियोबुक'
  ],
  author: {
    '@type': 'Person',
    name: gitaBookInfo.author_hi
  },
  publisher: {
    '@type': 'Organization',
    name: gitaBookInfo.publisher_hi
  },
  isbn: gitaBookInfo.isbn,
  inLanguage: 'hi',
  bookFormat: 'https://schema.org/AudiobookFormat',
  numberOfPages: gitaBookInfo.total_pages,
  url: `${SITE_URL}/bhagwat-gita`,
  image: `${SITE_URL}${gitaBookInfo.cover_image}`,
  description: gitaBookInfo.description_hi,
  hasPart: gitaAudioCards.map((card, index) => ({
    '@type': 'AudioObject',
    position: index + 1,
    name: `${card.title_sanskrit} - ${card.title_hi}`,
    alternateName: card.title_en,
    description: card.summary_hi,
    contentUrl: `${SITE_URL}${card.audio_url}`,
    encodingFormat: 'audio/mpeg',
    inLanguage: 'hi'
  }))
};

export default function BhagwatGitaLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(audiobookJsonLd) }}
      />
      {children}
    </>
  );
}
