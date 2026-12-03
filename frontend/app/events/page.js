'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { 
  CalendarIcon, 
  ClockIcon, 
  MapPinIcon, 
  SearchIcon, 
  LotusIcon, 
  ArrowRightIcon 
} from '../../components/Icons';
import { formatDateRange } from '../../lib/formatters';

export default function EventsPage() {
  const { lang, t } = useLanguage();
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all'); // all, upcoming, past
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    let url = '/api/events';
    if (filter === 'upcoming') url += '?status=upcoming';
    else if (filter === 'past') url += '?status=past';

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success) setEvents(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [filter]);

  const filteredEvents = events.filter(e => {
    const text = `${e.title_hi} ${e.title_en} ${e.city_hi} ${e.venue_hi}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
        color: 'var(--cream)',
        padding: '50px 0',
        borderBottom: '3px solid var(--gold)',
        textAlign: 'center'
      }}>
        <div className="container">
          <span className="section-subtitle" style={{ color: 'var(--gold)' }}>
            <LotusIcon size={16} color="var(--gold)" />
            {t('कथा महोत्सव एवं धार्मिक अनुष्ठान', 'Divine Schedule')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('आगामी एवं संपन्न कार्यक्रम', 'Upcoming & Past Events')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t(
              'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के पावन सानिध्य में आयोजित श्रीमद्भागवत कथा एवं उत्सव',
              'Grand Shrimad Bhagwat Katha Mahotsavs under the holy guidance of Pujya Maharaj Shri'
            )}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '40px' }}>
        {/* Controls: Search & Status Filters */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          background: 'var(--white)',
          padding: '16px 24px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-gold)',
          marginBottom: '36px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {/* Status Tabs */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { id: 'all', hi: 'सभी कार्यक्रम', en: 'All Events' },
              { id: 'upcoming', hi: 'आगामी कथाएं', en: 'Upcoming Kathas' },
              { id: 'past', hi: 'संपन्न कथाएं (Past)', en: 'Past Events' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  background: filter === tab.id ? 'var(--maroon)' : 'var(--cream)',
                  color: filter === tab.id ? 'var(--white)' : 'var(--brown)',
                  border: filter === tab.id ? '1px solid var(--gold)' : '1px solid #D6CEBE'
                }}
              >
                {t(tab.hi, tab.en)}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative', width: '280px', maxWidth: '100%' }}>
            <input
              type="text"
              placeholder={t('नगर या शीर्षक खोजें...', 'Search city or title...')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 16px 9px 36px',
                borderRadius: '20px',
                border: '1px solid #D6CEBE',
                fontSize: '0.9rem',
                backgroundColor: 'var(--cream)'
              }}
            />
            <div style={{ position: 'absolute', left: '12px', top: '10px' }}>
              <SearchIcon size={16} color="var(--text-muted)" />
            </div>
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            {t('कार्यक्रम लोड हो रहे हैं...', 'Loading events...')}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
            {t('कोई कार्यक्रम नहीं मिला।', 'No events found.')}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '30px'
          }}>
            {filteredEvents.map(evt => {
              const isPast = new Date(evt.end_date) < new Date();
              const displayTitle = lang === 'en' && evt.title_en ? evt.title_en : evt.title_hi;

              return (
                <div key={evt.id} className="peeth-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  {/* Poster */}
                  <div style={{ position: 'relative', width: '100%', height: '300px', backgroundColor: '#2B0808' }}>
                    <Image
                      src={evt.poster_image || '/images/hero-manas-peeth-banner.jpg'}
                      alt={displayTitle}
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: isPast ? 'var(--brown)' : 'var(--saffron)',
                      color: 'var(--white)',
                      padding: '4px 12px',
                      borderRadius: '16px',
                      fontSize: '0.8rem',
                      fontWeight: 700
                    }}>
                      {isPast ? t('संपन्न (Past)', 'Completed') : t('आगामी कथा', 'Upcoming')}
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--maroon)' }}>
                        {displayTitle}
                      </h3>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <CalendarIcon size={16} color="var(--saffron)" />
                          <span>{formatDateRange(evt.start_date, evt.end_date, lang)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <ClockIcon size={16} color="var(--saffron)" />
                          <span>{lang === 'en' && evt.daily_timing_en ? evt.daily_timing_en : evt.daily_timing_hi}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <MapPinIcon size={16} color="var(--saffron)" />
                          <span>{lang === 'en' && evt.venue_en ? evt.venue_en : evt.venue_hi}, {evt.city_hi}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid #ECE6DE', paddingTop: '16px' }}>
                      <Link href={`/events/${evt.slug}`} className="btn-primary" style={{ width: '100%', padding: '10px' }}>
                        <span>{t('कथा का विस्तृत विवरण देखें', 'View Detailed Info')}</span>
                        <ArrowRightIcon size={14} color="var(--white)" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
