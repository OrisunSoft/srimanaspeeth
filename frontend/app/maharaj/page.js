'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, PlayIcon, ArrowRightIcon, CalendarIcon } from '../../components/Icons';

export default function MaharajPage() {
  const { lang, t } = useLanguage();
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetch('/api/pages/maharaj')
      .then(res => res.json())
      .then(data => {
        if (data.success) setPageData(data.data);
      })
      .catch(err => console.error(err));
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
            {t('पूज्य व्यासपीठ परिचय', 'Spiritual Master')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {lang === 'en' && pageData?.title_en ? pageData.title_en : pageData?.title_hi || t('परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज', 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {lang === 'en' && pageData?.subtitle_en ? pageData.subtitle_en : pageData?.subtitle_hi || t('श्रीमद्भागवत के प्रकाण्ड विद्वान एवं करुणामयी संत', 'Eminent Vedic Scholar and Katha Exponent')}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '50px',
          alignItems: 'flex-start'
        }}>
          {/* Maharaj Discourse Photo & Video Callout */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="golden-frame">
              <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', height: '460px', backgroundColor: '#331010' }}>
                <Image
                  src="/images/maharaj-vyaspeeth.png"
                  alt="परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज व्यासपीठ पर"
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
            </div>

            <div style={{
              background: 'var(--cream)',
              padding: '24px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)',
              textAlign: 'center'
            }}>
              <h4 style={{ color: 'var(--maroon)', fontSize: '1.1rem', marginBottom: '10px' }}>
                {t('महाराज श्री के अमृत प्रवचन सुनें', 'Listen to Maharaj Shri Discourses')}
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                {t('यूट्यूब चैनल @shrimanaspeeth पर नित्य सत्संग वीडियो उपलब्ध हैं।', 'Daily satsang videos are available on our YouTube channel.')}
              </p>
              <Link href="/videos" className="btn-primary" style={{ padding: '10px 22px' }}>
                <PlayIcon size={16} color="var(--white)" />
                <span>{t('सत्संग वीडियो देखें', 'Watch Discourses')}</span>
              </Link>
            </div>
          </div>

          {/* Biography Content */}
          <div style={{
            background: 'var(--white)',
            padding: '36px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-gold)',
            boxShadow: 'var(--shadow-sm)',
            fontSize: '1.05rem',
            lineHeight: '1.8'
          }}>
            {pageData ? (
              <div 
                dangerouslySetInnerHTML={{ 
                  __html: lang === 'en' && pageData.content_en ? pageData.content_en : pageData.content_hi 
                }} 
              />
            ) : (
              <p>{t('सामग्री लोड हो रही है...', 'Loading...')}</p>
            )}

            <div style={{ marginTop: '30px', borderTop: '1px solid #ECE6DE', paddingTop: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link href="/events" className="btn-primary">
                <CalendarIcon size={16} color="var(--white)" />
                <span>{t('आगामी कथा में पधारें', 'Attend Upcoming Katha')}</span>
              </Link>

              <Link href="/contact" className="btn-secondary">
                <span>{t('कथा आयोजन हेतु संपर्क करें', 'Invite for Katha')}</span>
                <ArrowRightIcon size={14} color="var(--maroon)" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
