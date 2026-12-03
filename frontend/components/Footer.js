'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from './LanguageContext';
import { 
  PhoneIcon, 
  EmailIcon, 
  MapPinIcon, 
  ClockIcon, 
  FacebookIcon, 
  InstagramIcon, 
  YoutubeIcon, 
  LockIcon,
  LotusIcon,
  ChevronRightIcon
} from './Icons';

export default function Footer({ settings }) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const phone1 = settings?.phone_1 || '+91 96912 90133';
  const phone2 = settings?.phone_2 || '+91 99813 96782';
  const phone3 = '+91 96175 37440';
  const phone4 = '+91 88781 01990';
  const email = settings?.email_1 || 'jagadgurushriramanandacharya@gmail.com';
  const addressHi = settings?.address_hi || 'श्री मानस पीठ, खजुरीताल, जिला मैहर (मध्य प्रदेश) – 485775, भारत';
  const addressEn = settings?.address_en || 'Shri Manas Peeth Khajurital, District Maihar, Madhya Pradesh – 485775, India';
  const fbUrl = settings?.facebook_url || 'https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL';
  const instaUrl = settings?.instagram_url || 'https://www.instagram.com/shri_manas_peeth';
  const ytUrl = settings?.youtube_url || 'https://www.youtube.com/@shrimanaspeeth';

  const quickLinks = [
    { href: '/', hi: 'मुख्य पृष्ठ', en: 'Home' },
    { href: '/about', hi: 'हमारे बारे में', en: 'About Us' },
    { href: '/maharaj', hi: 'पूज्य महाराज श्री', en: 'Our Maharaj' },
    { href: '/bhagwat-katha', hi: 'श्रीमद्भागवत कथा', en: 'Bhagwat Katha' },
    { href: '/bhagwat-gita', hi: 'श्रीमद्भगवद्गीता', en: 'Bhagavad Gita' },
    { href: '/events', hi: 'आगामी कार्यक्रम', en: 'Upcoming Events' },
    { href: '/notifications', hi: 'सूचना एवं समाचार', en: 'Notifications' },
    { href: '/gallery', hi: 'फोटो गैलरी', en: 'Photo Gallery' },
    { href: '/videos', hi: 'सत्संग वीडियो', en: 'Satsang Videos' },
    { href: '/seva', hi: 'सेवा प्रकल्प', en: 'Seva Initiatives' },
    { href: '/donate', hi: 'दान एवं सहयोग', en: 'Donation' },
    { href: '/contact', hi: 'संपर्क करें', en: 'Contact Us' }
  ];

  return (
    <footer style={{
      background: 'linear-gradient(180deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
      color: 'var(--cream)',
      borderTop: '4px solid var(--gold)',
      paddingTop: '60px',
      paddingBottom: '24px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          {/* Column 1: Organization Bio */}
          <div>
            <div style={{ display: 'inline-block', marginBottom: '16px' }}>
              <div style={{ position: 'relative', width: 220, height: 60 }}>
                <Image src="/images/logo.png" alt="श्री मानस पीठ" fill style={{ objectFit: 'contain' }} priority={false} />
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', lineHeight: '1.7', color: 'rgba(255, 248, 233, 0.85)', marginBottom: '18px' }}>
              {t(
                'श्री मानस पीठ सनातन संस्कृति, अध्यात्म, वैदिक गुरुकुल, गौ सेवा एवं परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के पावन सानिध्य में श्रीमद्भागवत कथा ज्ञान महायज्ञ का अलौकिक केंद्र है।',
                'Shri Manas Peeth is a divine center for Sanatan culture, spirituality, Vedic Gurukul, cow protection, and divine Shrimad Bhagwat Katha discourses by Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj.'
              )}
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href={fbUrl} target="_blank" rel="noopener noreferrer" title="Facebook" style={{ background: 'rgba(217, 165, 46, 0.2)', padding: '8px', borderRadius: '50%', color: 'var(--gold)', border: '1px solid var(--gold)', display: 'flex' }}>
                <FacebookIcon size={16} color="var(--gold)" />
              </a>
              <a href={instaUrl} target="_blank" rel="noopener noreferrer" title="Instagram" style={{ background: 'rgba(217, 165, 46, 0.2)', padding: '8px', borderRadius: '50%', color: 'var(--gold)', border: '1px solid var(--gold)', display: 'flex' }}>
                <InstagramIcon size={16} color="var(--gold)" />
              </a>
              <a href={ytUrl} target="_blank" rel="noopener noreferrer" title="YouTube" style={{ background: 'rgba(217, 165, 46, 0.2)', padding: '8px', borderRadius: '50%', color: 'var(--gold)', border: '1px solid var(--gold)', display: 'flex' }}>
                <YoutubeIcon size={16} color="#FF4444" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ color: 'var(--gold)', fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LotusIcon size={20} color="var(--gold)" />
              {t('मुख्य कड़ियाँ', 'Quick Links')}
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {quickLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.9rem',
                    color: 'rgba(255, 248, 233, 0.85)',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.color = 'var(--gold)'}
                  onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255, 248, 233, 0.85)'}
                >
                  <ChevronRightIcon size={13} color="var(--gold)" />
                  {t(link.hi, link.en)}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Darshan & Peeth Timings */}
          <div>
            <h4 style={{ color: 'var(--gold)', fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ClockIcon size={20} color="var(--gold)" />
              {t('दर्शन एवं आश्रम समय', 'Darshan & Ashram Timings')}
            </h4>
            <div style={{ fontSize: '0.9rem', color: 'rgba(255, 248, 233, 0.85)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ borderBottom: '1px solid rgba(217, 165, 46, 0.2)', paddingBottom: '8px' }}>
                <div style={{ fontWeight: 600, color: 'var(--gold-light)' }}>{t('प्रातः कालीन आरती एवं दर्शन:', 'Morning Aarti & Darshan:')}</div>
                <div>05:30 AM – 12:00 PM</div>
              </div>
              <div style={{ borderBottom: '1px solid rgba(217, 165, 46, 0.2)', paddingBottom: '8px' }}>
                <div style={{ fontWeight: 600, color: 'var(--gold-light)' }}>{t('सायंकालीन आरती एवं सत्संग:', 'Evening Aarti & Satsang:')}</div>
                <div>04:30 PM – 08:30 PM</div>
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--gold-light)' }}>{t('नित्य भंडारा (महाप्रसाद):', 'Daily Annakshetra (Mahaprasad):')}</div>
                <div>12:30 PM – 02:00 PM</div>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Address */}
          <div>
            <h4 style={{ color: 'var(--gold)', fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPinIcon size={20} color="var(--gold)" />
              {t('संपर्क सूत्र एवं पता', 'Contact & Location')}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.9rem', color: 'rgba(255, 248, 233, 0.85)' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <MapPinIcon size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{t(addressHi, addressEn)}</span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <PhoneIcon size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <a href={`tel:${phone1.replace(/\s+/g, '')}`} style={{ display: 'block', color: 'inherit' }}>{phone1}</a>
                  <a href={`tel:${phone2.replace(/\s+/g, '')}`} style={{ display: 'block', color: 'inherit' }}>{phone2}</a>
                  <a href={`tel:${phone3.replace(/\s+/g, '')}`} style={{ display: 'block', color: 'inherit' }}>{phone3}</a>
                  <a href={`tel:${phone4.replace(/\s+/g, '')}`} style={{ display: 'block', color: 'inherit' }}>{phone4}</a>
                  <Link href="/contact" style={{ display: 'inline-block', marginTop: '4px', color: 'var(--gold-light)', fontSize: '0.82rem', fontWeight: 600 }}>
                    {t('सभी कार्यालय सम्पर्क सूत्र देखें →', 'View all office contacts →')}
                  </Link>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <EmailIcon size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <a href={`mailto:${email}`} style={{ color: 'inherit', wordBreak: 'break-all' }}>{email}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Tribute & Credits Strip */}
        <div style={{
          borderTop: '1px solid rgba(217, 165, 46, 0.3)',
          marginTop: '36px',
          paddingTop: '20px',
          paddingBottom: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.9rem',
          color: 'var(--gold-light)'
        }}>
          {/* Donated By Dr. Pradeep Tiwari (Without underline) */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'rgba(255, 248, 233, 0.85)' }}>
              {t('वेबसाइट सेवा दान:', 'Donated By:')}
            </span>
            <a
              href="https://www.linkedin.com/in/prof-dr-pradeep-kumar-tiwari-smieee-phd-post-doc-8930b259/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--gold-light)',
                fontWeight: 700,
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--white)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--gold-light)'}
            >
              <span>{t('डॉ. प्रदीप तिवारी', 'Dr. Pradeep Tiwari')}</span>
            </a>
          </div>

          {/* Developed By OrisunSoft with Pure Transparent Background */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'rgba(255, 248, 233, 0.85)', fontSize: '0.86rem' }}>
              {t('तकनीकी विकास:', 'Developed By:')}
            </span>
            <a
              href="https://www.orisunsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="OrisunSoft - IT & Software Solutions"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'transparent',
                transition: 'transform 0.2s ease, opacity 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.04)';
                e.currentTarget.style.opacity = '0.92';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.opacity = '1';
              }}
            >
              <div style={{ position: 'relative', width: '84px', height: '22px' }}>
                <Image
                  src="/images/orisunsoft-logo.png"
                  alt="OrisunSoft"
                  fill
                  style={{
                    objectFit: 'contain',
                    filter: 'brightness(1.85) saturate(1.2) drop-shadow(0 0 3px rgba(255, 244, 214, 0.35)) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55))'
                  }}
                />
              </div>
            </a>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(217, 165, 46, 0.18)',
          paddingTop: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.82rem',
          color: 'rgba(255, 248, 233, 0.65)'
        }}>
          <div>
            © {new Date().getFullYear()} {t('श्री मानस पीठ (खजुरीताल, मैहर)। सर्वाधिकार सुरक्षित।', 'Shri Manas Peeth (Khajuritaal, Maihar). All Rights Reserved.')}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link href="/admin/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--gold-light)', opacity: 0.8 }}>
              <LockIcon size={13} color="var(--gold)" />
              <span>{t('व्यवस्थापक लॉगिन (Admin)', 'Admin Login')}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
