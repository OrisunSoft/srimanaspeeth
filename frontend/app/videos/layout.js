import { buildPageMetadata, MAHARAJ_NAME_HI } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'वीडियो सत्संग एवं प्रवचन | Bhagwat Katha Satsang Videos',
  description: `${MAHARAJ_NAME_HI} के आधिकारिक यूट्यूब चैनल @shrimanaspeeth के दिव्य अमृत प्रवचन, श्रीमद्भागवत कथा वीडियो एवं भजन सत्संग सुनें व देखें।`,
  path: '/videos',
  keywords: ['Shrimad Bhagwat Katha Videos', 'Jagatguru Ramlalacharya Ji Pravachan', 'Satsang Videos @shrimanaspeeth']
});

export default function VideosLayout({ children }) {
  return children;
}
