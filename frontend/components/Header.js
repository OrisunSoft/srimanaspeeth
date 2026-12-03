'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from './LanguageContext';
import { 
  PhoneIcon, 
  EmailIcon, 
  MapPinIcon, 
  GlobeIcon, 
  HeartHandshakeIcon, 
  FacebookIcon, 
  InstagramIcon, 
  YoutubeIcon,
  ChevronDownIcon,
  CloseIcon,
  BellIcon,
  ImagesIcon,
  VideoIcon,
  BookOpenIcon
} from './Icons';

export default function Header({ settings }) {
  const pathname = usePathname();
  const { lang, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [siteData, setSiteData] = useState(settings || null);

  useEffect(() => {
    if (!siteData && !pathname?.startsWith('/admin')) {
      fetch('/api/settings')
        .then(res => res.json())
        .then(data => {
          if (data.success) setSiteData(data.data);
        })
        .catch(err => console.error('Failed to load settings:', err));
    }
  }, [siteData, pathname]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const primaryLinks = [
    { href: '/', hi: 'मुख्य पृष्ठ', en: 'Home' },
    { href: '/about', hi: 'हमारे बारे में', en: 'About Us' },
    { href: '/maharaj', hi: 'पूज्य महाराज श्री', en: 'Our Maharaj' },
    { href: '/bhagwat-katha', hi: 'श्रीमद्भागवत कथा', en: 'Bhagwat Katha' },
    { href: '/bhagwat-gita', hi: 'श्रीमद्भगवद्गीता', en: 'Bhagavad Gita' },
    { href: '/events', hi: 'आगामी कार्यक्रम', en: 'Events' }
  ];

  const moreDropdownLinks = [
    { href: '/notifications', hi: 'सूचना एवं समाचार', en: 'Notifications', icon: BellIcon },
    { href: '/gallery', hi: 'कथा एवं गतिविधियाँ', en: 'Gallery', icon: ImagesIcon },
    { href: '/videos', hi: 'वीडियो सत्संग', en: 'Videos', icon: VideoIcon },
    { href: '/seva', hi: 'सेवा एवं सहयोग', en: 'Seva & Support', icon: HeartHandshakeIcon }
  ];

  const contactLink = { href: '/contact', hi: 'संपर्क करें', en: 'Contact' };

  const allNavLinks = [
    ...primaryLinks,
    ...moreDropdownLinks,
    contactLink
  ];

  const isMoreActive = moreDropdownLinks.some(l => pathname === l.href);

  const phone1 = siteData?.phone_1 || '+91 96912 90133';
  const phone2 = siteData?.phone_2 || '+91 99813 96782';
  const email = siteData?.email_1 || 'jagadgurushriramanandacharya@gmail.com';
  const fbUrl = siteData?.facebook_url || 'https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL';
  const instaUrl = siteData?.instagram_url || 'https://www.instagram.com/shri_manas_peeth';
  const ytUrl = siteData?.youtube_url || 'https://www.youtube.com/@shrimanaspeeth';

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, boxShadow: 'var(--shadow-md)' }}>
      {/* 1. Top Bar */}
      <div className="top-bar-container" style={{
        background: 'var(--maroon-dark)',
        color: 'var(--gold-light)',
        fontSize: '0.82rem',
        padding: '5px 0',
        borderBottom: '1px solid rgba(217, 165, 46, 0.3)'
      }}>
        <div className="container top-bar-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'nowrap', minWidth: 0 }}>
            <span className="hide-on-mobile" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <MapPinIcon size={14} color="var(--gold)" />
              {t('खजुरीताल, मैहर (म.प्र.)', 'Khajuritaal, Maihar (M.P.)')}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', whiteSpace: 'nowrap' }}>
              <PhoneIcon size={13} color="var(--gold)" />
              <a href={`tel:${phone1.replace(/\s+/g, '')}`} style={{ color: 'var(--gold-light)', whiteSpace: 'nowrap' }}>{phone1}</a>
              <span className="hide-on-mobile" style={{ opacity: 0.5 }}>|</span>
              <a href={`tel:${phone2.replace(/\s+/g, '')}`} className="hide-on-mobile" style={{ color: 'var(--gold-light)' }}>{phone2}</a>
            </span>
            <span className="hide-on-mobile" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <EmailIcon size={14} color="var(--gold)" />
              <a href={`mailto:${email}`} style={{ color: 'var(--gold-light)' }}>{email}</a>
            </span>
          </div>

          <div className="top-bar-right" style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
            <div className="header-social-links" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <a href={fbUrl} target="_blank" rel="noopener noreferrer" title="Facebook" className="header-social-link" style={{ color: 'var(--gold-light)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '2px' }}>
                <FacebookIcon size={19} color="var(--gold)" />
              </a>
              <a href={instaUrl} target="_blank" rel="noopener noreferrer" title="Instagram" className="header-social-link" style={{ color: 'var(--gold-light)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '2px' }}>
                <InstagramIcon size={19} color="var(--gold)" />
              </a>
              <a href={ytUrl} target="_blank" rel="noopener noreferrer" title="YouTube" className="header-social-link" style={{ color: 'var(--gold-light)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '2px' }}>
                <YoutubeIcon size={21} color="#FF0000" />
              </a>
            </div>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="lang-switch-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                background: 'rgba(217, 165, 46, 0.2)',
                color: 'var(--white)',
                border: '1px solid var(--gold)',
                padding: '0 10px',
                height: '28px',
                minHeight: '28px',
                lineHeight: 1,
                borderRadius: '14px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxSizing: 'border-box',
                whiteSpace: 'nowrap'
              }}
            >
              <GlobeIcon size={12} color="var(--gold)" />
              <span>{lang === 'hi' ? 'English' : 'हिन्दी'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav className="main-nav-bar" style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFBF2 100%)',
        borderBottom: '3px solid var(--gold)',
        padding: '8px 0'
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          {/* Logo - Prominently Sized */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div className="header-logo" style={{ position: 'relative', width: 260, height: 72, maxWidth: '55vw' }}>
              <Image 
                src="/images/logo.png" 
                alt="श्री मानस पीठ" 
                fill 
                style={{ objectFit: 'contain', objectPosition: 'left center' }}
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {primaryLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    padding: '8px 12px',
                    fontSize: '0.94rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--maroon)' : 'var(--brown)',
                    borderBottom: isActive ? '2px solid var(--saffron)' : '2px solid transparent',
                    borderRadius: '4px 4px 0 0',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--saffron)';
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) e.currentTarget.style.color = 'var(--brown)';
                  }}
                >
                  {t(link.hi, link.en)}
                </Link>
              );
            })}

            {/* Dropdown for More Peeth Activities */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '8px 12px',
                  fontSize: '0.94rem',
                  fontWeight: isMoreActive ? 700 : 500,
                  color: isMoreActive ? 'var(--maroon)' : 'var(--brown)',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: isMoreActive ? '2px solid var(--saffron)' : '2px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                <span>{t('अन्य गतिविधियाँ', 'More')}</span>
                <ChevronDownIcon size={14} color={isMoreActive ? 'var(--maroon)' : 'var(--brown)'} />
              </button>

              {dropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    background: '#FFFFFF',
                    minWidth: '220px',
                    borderRadius: '8px',
                    boxShadow: '0 10px 28px rgba(73, 53, 37, 0.2)',
                    border: '1.5px solid var(--gold)',
                    padding: '8px 0',
                    zIndex: 150
                  }}
                >
                  {moreDropdownLinks.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 18px',
                          fontSize: '0.92rem',
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? 'var(--maroon)' : 'var(--brown)',
                          background: isActive ? 'var(--gold-light)' : 'transparent',
                          transition: 'background 0.2s ease',
                          whiteSpace: 'nowrap'
                        }}
                        onMouseOver={(e) => {
                          if (!isActive) e.currentTarget.style.background = 'var(--cream)';
                        }}
                        onMouseOut={(e) => {
                          if (!isActive) e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        <Icon size={16} color={isActive ? 'var(--saffron)' : 'var(--gold)'} />
                        <span>{t(item.hi, item.en)}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Contact Link */}
            <Link
              href={contactLink.href}
              style={{
                padding: '8px 12px',
                fontSize: '0.94rem',
                fontWeight: pathname === contactLink.href ? 700 : 500,
                color: pathname === contactLink.href ? 'var(--maroon)' : 'var(--brown)',
                borderBottom: pathname === contactLink.href ? '2px solid var(--saffron)' : '2px solid transparent',
                borderRadius: '4px 4px 0 0',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => {
                if (pathname !== contactLink.href) e.currentTarget.style.color = 'var(--saffron)';
              }}
              onMouseOut={(e) => {
                if (pathname !== contactLink.href) e.currentTarget.style.color = 'var(--brown)';
              }}
            >
              {t(contactLink.hi, contactLink.en)}
            </Link>
          </div>

          {/* Prominent Donate Button with Stable Width */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link 
              href="/donate" 
              className="btn-donate"
              style={{
                minWidth: '135px',
                height: '42px',
                minHeight: '42px',
                lineHeight: 1,
                justifyContent: 'center',
                textAlign: 'center',
                padding: '0 18px',
                boxSizing: 'border-box'
              }}
            >
              <HeartHandshakeIcon size={17} color="var(--maroon-dark)" />
              <span>{t('दान करें', 'Donate')}</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              className="mobile-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              style={{
                display: 'none',
                background: 'var(--maroon)',
                color: 'var(--white)',
                padding: '6px',
                borderRadius: '6px',
                border: '1.5px solid var(--gold)',
                cursor: 'pointer',
                flexShrink: 0,
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
              }}
            >
              {mobileMenuOpen ? (
                <CloseIcon size={20} color="var(--white)" />
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay Drawer (Fixed, never pushes page downward) */}
        {mobileMenuOpen && (
          <>
            <div
              onClick={() => setMobileMenuOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(20, 5, 5, 0.58)',
                zIndex: 1199,
                backdropFilter: 'blur(2px)'
              }}
            />
            <div style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 'min(310px, 85vw)',
              background: 'var(--cream)',
              borderLeft: '2.5px solid var(--gold)',
              padding: '18px 18px 28px',
              boxShadow: '-8px 0 32px rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              zIndex: 1200,
              overflowY: 'auto'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '12px',
                marginBottom: '6px',
                borderBottom: '1.5px solid var(--border-gold)'
              }}>
                <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--maroon)' }}>
                  {t('मुख्य मेनू', 'Menu')}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  style={{
                    background: 'var(--white)',
                    border: '1px solid var(--border-gold)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <CloseIcon size={18} color="var(--maroon)" />
                </button>
              </div>
              {allNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      padding: '11px 14px',
                      borderRadius: '8px',
                      fontSize: '0.98rem',
                      fontWeight: isActive ? 700 : 500,
                      background: isActive ? 'var(--gold-light)' : 'transparent',
                      color: isActive ? 'var(--maroon)' : 'var(--brown)',
                      borderLeft: isActive ? '4px solid var(--saffron)' : '4px solid transparent'
                    }}
                  >
                    {t(link.hi, link.en)}
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </nav>

      <style jsx>{`
        @media (max-width: 1160px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-hamburger {
            display: flex !important;
          }
          :global(.header-logo) {
            width: 220px !important;
            height: 62px !important;
          }
        }
        @media (max-width: 640px) {
          .hide-on-mobile {
            display: none !important;
          }
          :global(.top-bar-container) {
            padding: 4px 0 !important;
            font-size: 0.72rem !important;
          }
          :global(.top-bar-row) {
            flex-wrap: nowrap !important;
            gap: 6px !important;
          }
          :global(.top-bar-right) {
            gap: 8px !important;
          }
          :global(.header-social-links) {
            gap: 6px !important;
          }
          :global(.header-social-link) {
            padding: 1px !important;
          }
          :global(.header-social-link svg) {
            width: 16px !important;
            height: 16px !important;
          }
          :global(.lang-switch-btn) {
            height: 24px !important;
            min-height: 24px !important;
            padding: 0 8px !important;
            font-size: 0.71rem !important;
          }
          :global(.main-nav-bar) {
            padding: 6px 0 !important;
          }
          :global(.header-logo) {
            width: 180px !important;
            height: 52px !important;
          }
          :global(.btn-donate) {
            min-width: unset !important;
            height: 38px !important;
            min-height: 38px !important;
            line-height: 1 !important;
            padding: 0 14px !important;
            font-size: 0.84rem !important;
          }
        }
        @media (max-width: 380px) {
          :global(.header-logo) {
            width: 155px !important;
            height: 44px !important;
          }
          :global(.btn-donate) {
            padding: 0 10px !important;
            font-size: 0.78rem !important;
          }
        }
      `}</style>
    </header>
  );
}
