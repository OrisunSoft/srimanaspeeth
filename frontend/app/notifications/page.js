'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, BellIcon, CalendarIcon, DocumentIcon, ExternalLinkIcon } from '../../components/Icons';
import { formatDate } from '../../lib/formatters';

export default function NotificationsPage() {
  const { lang, t } = useLanguage();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        if (data.success) setNotifications(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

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
            {t('आश्रम प्रेस विज्ञप्ति एवं सूचनाएं', 'Official Press & Notices')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('सूचना एवं समाचार', 'Notifications & News')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t('श्री मानस पीठ की नवीनतम घोषणाएं, उत्सव तिथियां एवं आवश्यक दिशा-निर्देश', 'Official updates and announcements from Shri Manas Peeth')}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px', maxWidth: '900px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            {t('सूचनाएं लोड हो रही हैं...', 'Loading notifications...')}
          </div>
        ) : notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
            {t('वर्तमान में कोई सूचना उपलब्ध नहीं है।', 'No notifications currently available.')}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {notifications.map((item) => {
              const displayTitle = lang === 'en' && item.title_en ? item.title_en : item.title_hi;
              const displayDesc = lang === 'en' && item.description_en ? item.description_en : item.description_hi;

              return (
                <div
                  key={item.id}
                  className="peeth-card"
                  style={{
                    padding: '24px',
                    borderLeft: item.is_important ? '5px solid var(--saffron)' : '5px solid var(--gold)',
                    background: item.is_important ? '#FFFDF7' : 'var(--white)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {item.is_important ? (
                        <span style={{
                          background: 'var(--saffron)',
                          color: 'var(--white)',
                          padding: '3px 10px',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          <BellIcon size={12} color="var(--white)" />
                          {t('विशेष सूचना', 'Important')}
                        </span>
                      ) : (
                        <span style={{
                          background: 'var(--gold-light)',
                          color: 'var(--brown)',
                          padding: '3px 10px',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}>
                          {t('समाचार', 'Notice')}
                        </span>
                      )}

                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CalendarIcon size={13} color="var(--text-muted)" />
                        {formatDate(item.created_at, lang)}
                      </span>
                    </div>

                    {item.expiry_date && (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {t('वैधता:', 'Valid until:')} {formatDate(item.expiry_date, lang)}
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.25rem', color: 'var(--maroon)', marginBottom: '10px' }}>
                    {displayTitle}
                  </h3>

                  {displayDesc && (
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '16px' }}>
                      {displayDesc}
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', borderTop: '1px solid #ECE6DE', paddingTop: '12px' }}>
                    {item.attachment_pdf && (
                      <a
                        href={item.attachment_pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--saffron-dark)',
                          fontSize: '0.88rem',
                          fontWeight: 600
                        }}
                      >
                        <DocumentIcon size={16} color="var(--saffron)" />
                        <span>{t('संलग्नक PDF डाउनलोड करें', 'Download PDF Attachment')}</span>
                      </a>
                    )}

                    {item.external_link && (
                      <Link
                        href={item.external_link}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--maroon)',
                          fontSize: '0.88rem',
                          fontWeight: 600
                        }}
                      >
                        <span>{t('विस्तृत लिंक देखें', 'Visit Related Link')}</span>
                      </Link>
                    )}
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
