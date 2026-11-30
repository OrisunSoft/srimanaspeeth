'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import BhagavadGitaSection from '../../components/BhagavadGitaSection';
import { LotusIcon, OmIcon, BookOpenIcon, HeadphonesIcon } from '../../components/Icons';

export default function BhagwatGitaPage() {
  const { lang, t } = useLanguage();

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Page Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
        color: 'var(--cream)',
        padding: '60px 0 50px',
        borderBottom: '3px solid var(--gold)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle decorative background Om */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.05,
          pointerEvents: 'none'
        }}>
          <OmIcon size={380} color="var(--gold)" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <span className="section-subtitle" style={{ color: 'var(--gold)' }}>
            <LotusIcon size={16} color="var(--gold)" />
            {t('सनातन धर्म एवं गीता ज्ञान गंगा', 'Sanatan Dharma & Holy Gita Wisdom')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '14px', lineHeight: '1.3' }}>
            {t('श्रीमद्भगवद्गीता [समर्पण-भाष्य]', 'Shrimad Bhagavad Gita [Samarpan-Bhashya]')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '780px', margin: '0 auto', lineHeight: '1.7' }}>
            {t(
              'पदानुक्रमणिका सहित प्रामाणिक समर्पण-भाष्य — भाष्यकार: स्वामी समर्पणानन्द सरस्वती (पं० बुद्धदेव विद्यालंकार), प्रकाशक: दिल्ली संस्कृत अकादमी (राष्ट्रीय राजधानी क्षेत्र, दिल्ली सरकार)',
              'Authentic Samarpan-Bhashya with complete verse indexation — Commentary by Swami Samarpananand Saraswati, Published by Delhi Sanskrit Academy (Govt. of NCT of Delhi).'
            )}
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '25px',
            flexWrap: 'wrap'
          }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(217, 165, 46, 0.2)',
              border: '1px solid var(--gold)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.86rem',
              color: 'var(--white)'
            }}>
              <HeadphonesIcon size={14} color="var(--gold-light)" />
              {t('२० पावन ऑडियो भाग (प्रकाशन, १८ अध्याय, उपसंहार)', '20 Audio Sections (Preface, 18 Ch, Epilogue)')}
            </span>

            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(217, 165, 46, 0.2)',
              border: '1px solid var(--gold)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.86rem',
              color: 'var(--white)'
            }}>
              <OmIcon size={14} color="var(--gold-light)" />
              {t('सम्पूर्ण १८ अध्याय अमृतोपदेश', 'Complete 18 Chapters Divine Wisdom')}
            </span>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <BhagavadGitaSection showFullPageLink={false} />
    </div>
  );
}
