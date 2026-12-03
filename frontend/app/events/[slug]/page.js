'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '../../../components/LanguageContext';
import SectionDivider from '../../../components/SectionDivider';
import { 
  CalendarIcon, 
  ClockIcon, 
  MapPinIcon, 
  PhoneIcon, 
  UserIcon, 
  LotusIcon, 
  ArrowRightIcon, 
  HeartHandshakeIcon 
} from '../../../components/Icons';
import { formatDateRange } from '../../../lib/formatters';

export default function EventDetailPage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetch(`/api/events/${slug}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) setEvent(data.data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', color: 'var(--text-muted)' }}>
        {t('कथा विवरण लोड हो रहा है...', 'Loading event details...')}
      </div>
    );
  }

  if (!event) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2 style={{ color: 'var(--maroon)' }}>{t('कार्यक्रम नहीं मिला।', 'Event not found.')}</h2>
        <div style={{ marginTop: '20px' }}>
          <Link href="/events" className="btn-primary">
            <span>{t('सभी कार्यक्रम देखें', 'Back to Events')}</span>
          </Link>
        </div>
      </div>
    );
  }

  const displayTitle = lang === 'en' && event.title_en ? event.title_en : event.title_hi;
  const displayDesc = lang === 'en' && event.description_en ? event.description_en : event.description_hi;
  const isPast = new Date(event.end_date) < new Date();

  // JSON-LD structured data for Google Search
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title_hi,
    alternateName: event.title_en,
    startDate: event.start_date,
    endDate: event.end_date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.venue_hi,
      address: {
        '@type': 'PostalAddress',
        streetAddress: event.address_hi,
        addressLocality: event.city_hi,
        addressRegion: event.state_hi,
        addressCountry: 'IN'
      }
    },
    image: [event.poster_image || '/images/hero-maharaj-banner.jpg'],
    description: event.description_hi,
    performer: {
      '@type': 'Person',
      name: event.katha_vachak_hi || 'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज'
    },
    organizer: {
      '@type': 'Organization',
      name: 'श्री मानस पीठ (Shri Manas Peeth)',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://srimanaspeeth.org'
    }
  };

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
        color: 'var(--cream)',
        padding: '50px 0',
        borderBottom: '3px solid var(--gold)'
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-light)', fontSize: '0.9rem', marginBottom: '12px' }}>
            <Link href="/" style={{ color: 'inherit' }}>{t('मुख्य पृष्ठ', 'Home')}</Link>
            <span>/</span>
            <Link href="/events" style={{ color: 'inherit' }}>{t('कार्यक्रम', 'Events')}</Link>
            <span>/</span>
            <span>{displayTitle}</span>
          </div>

          <h1 style={{ color: 'var(--white)', fontSize: '2.4rem', lineHeight: '1.3', marginBottom: '16px' }}>
            {displayTitle}
          </h1>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: '0.95rem', color: 'var(--gold-light)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CalendarIcon size={16} color="var(--gold)" />
              {formatDateRange(event.start_date, event.end_date, lang)}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPinIcon size={16} color="var(--gold)" />
              {lang === 'en' && event.venue_en ? event.venue_en : event.venue_hi}, {event.city_hi}
            </span>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '45px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'flex-start'
        }}>
          {/* Left Column: Event Body & Images */}
          <div>
            {/* Event Description */}
            <div style={{
              background: 'var(--white)',
              padding: '36px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)',
              boxShadow: 'var(--shadow-sm)',
              fontSize: '1.05rem',
              lineHeight: '1.8',
              marginBottom: '36px'
            }}>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--maroon)', marginBottom: '16px' }}>
                {t('कथा ज्ञान यज्ञ विवरण', 'About this Katha Discourse')}
              </h2>
              <div dangerouslySetInnerHTML={{ __html: displayDesc }} />
            </div>

            {/* Event Photo Gallery (if images present) */}
            {event.images && event.images.length > 0 && (
              <div style={{
                background: 'var(--white)',
                padding: '36px',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-gold)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--maroon)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <LotusIcon size={20} color="var(--gold)" />
                  {t('कथा महोत्सव छायाचित्र (Photos)', 'Katha Event Photos')}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  {event.images.map((img) => (
                    <div key={img.id} style={{ position: 'relative', width: '100%', height: '160px', borderRadius: '8px', overflow: 'hidden' }}>
                      <Image src={img.image_url} alt={img.caption_hi || 'कथा फोटो'} fill style={{ objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Key Details Sidebar Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {/* Event Poster Frame */}
            <div className="golden-frame">
              <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', height: '480px', backgroundColor: '#2B0808' }}>
                <Image
                  src={event.poster_image || '/images/hero-manas-peeth-banner.jpg'}
                  alt={displayTitle}
                  fill
                  style={{ objectFit: 'contain' }}
                  priority
                />
              </div>
            </div>

            {/* Event Info Box */}
            <div style={{
              background: 'var(--cream)',
              padding: '28px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--maroon)', marginBottom: '18px', borderBottom: '1px solid var(--border-gold)', paddingBottom: '10px' }}>
                {t('महत्वपूर्ण आयोजन विवरण', 'Event Key Details')}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.95rem' }}>
                <div>
                  <b style={{ color: 'var(--maroon)', display: 'block' }}>{t('कथा व्यास:', 'Katha Vachak:')}</b>
                  <span>{lang === 'en' && event.katha_vachak_en ? event.katha_vachak_en : event.katha_vachak_hi || 'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज'}</span>
                </div>

                <div>
                  <b style={{ color: 'var(--maroon)', display: 'block' }}>{t('कथा अवधि (Dates):', 'Discourse Dates:')}</b>
                  <span>{formatDateRange(event.start_date, event.end_date, lang)}</span>
                </div>

                <div>
                  <b style={{ color: 'var(--maroon)', display: 'block' }}>{t('दैनिक समय (Timing):', 'Daily Timings:')}</b>
                  <span>{lang === 'en' && event.daily_timing_en ? event.daily_timing_en : event.daily_timing_hi}</span>
                </div>

                <div>
                  <b style={{ color: 'var(--maroon)', display: 'block' }}>{t('आयोजन स्थल (Venue):', 'Venue Address:')}</b>
                  <span>{lang === 'en' && event.address_en ? event.address_en : event.address_hi}</span>
                </div>

                {event.contact_person && (
                  <div>
                    <b style={{ color: 'var(--maroon)', display: 'block' }}>{t('आयोजक संपर्क:', 'Contact Person:')}</b>
                    <span>{event.contact_person} {event.contact_phone && `(${event.contact_phone})`}</span>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {event.google_maps_url && (
                  <a href={event.google_maps_url} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ width: '100%' }}>
                    <MapPinIcon size={16} color="var(--maroon)" />
                    <span>{t('गूगल मैप पर स्थान देखें', 'View Location on Maps')}</span>
                  </a>
                )}

                <Link href="/contact" className="btn-primary" style={{ width: '100%' }}>
                  <PhoneIcon size={16} color="var(--white)" />
                  <span>{t('कथा से संबंधित पूछताछ करें', 'Inquire About Event')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
