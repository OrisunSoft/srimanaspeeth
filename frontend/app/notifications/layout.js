import { buildPageMetadata } from '../../lib/seo';

export const metadata = buildPageMetadata({
  title: 'सूचना एवं समाचार | Notifications & Announcements',
  description: 'श्री मानस पीठ (खजुरीताल, मैहर) की नवीनतम सूचनाएं, कथा समाचार, उत्सव घोषणाएं एवं आधिकारिक पत्रक पीडीएफ।',
  path: '/notifications',
  keywords: ['Shri Manas Peeth Notifications', 'Manas Peeth News', 'सूचना एवं समाचार']
});

export default function NotificationsLayout({ children }) {
  return children;
}
