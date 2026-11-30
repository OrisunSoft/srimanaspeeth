'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, HeartHandshakeIcon, CheckIcon, ArrowRightIcon } from '../../components/Icons';

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetch('/api/pages/about')
      .then(res => res.json())
      .then(data => {
        if (data.success) setPageData(data.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Page Hero Header */}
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
            {t('आध्यात्मिक संस्थान परिचय', 'Spiritual Heritage')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {lang === 'en' && pageData?.title_en ? pageData.title_en : pageData?.title_hi || t('हमारे बारे में', 'About Shri Manas Peeth')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {lang === 'en' && pageData?.subtitle_en ? pageData.subtitle_en : pageData?.subtitle_hi || t('सनातन धर्म, वैदिक संस्कृति और लोक-कल्याण को समर्पित', 'Dedicated to Sanatan Dharma, Vedic Culture and Spiritual Upliftment')}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ marginTop: '50px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '50px',
          alignItems: 'flex-start'
        }}>
          {/* Left Column: Body HTML */}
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
              <p>{t('सामग्री लोड हो रही है...', 'Loading content...')}</p>
            )}

            <div style={{ marginTop: '30px', borderTop: '1px solid #ECE6DE', paddingTop: '24px' }}>
              <Link href="/donate" className="btn-primary">
                <HeartHandshakeIcon size={18} color="var(--white)" />
                <span>{t('आश्रम सेवा प्रकल्पों में सहयोग करें', 'Support Ashram Initiatives')}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Visual highlights & Ashram features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="golden-frame">
              <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', height: '360px' }}>
                <Image
                  src={pageData?.featured_image || '/images/maharaj-vyaspeeth.png'}
                  alt="श्री मानस पीठ"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Core Values Card */}
            <div style={{
              background: 'var(--cream)',
              padding: '28px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)'
            }}>
              <h3 style={{ color: 'var(--maroon)', fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <LotusIcon size={20} color="var(--gold)" />
                {t('हमारे प्रमुख संकल्प', 'Our Sacred Commitments')}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.95rem' }}>
                {[
                  { hi: 'श्रीमद्भागवत कथा का देश-विदेश में प्रचार-प्रसार', en: 'Promoting Shrimad Bhagwat Katha globally' },
                  { hi: 'गौमाता की सुरक्षा, आश्रय एवं निःस्वार्थ सेवा', en: 'Protection and lifelong care for cows' },
                  { hi: 'नित्य अन्नक्षेत्र द्वारा साधु-संत एवं निर्धन सेवा', en: 'Daily Annakshetra feeding sadhus and the needy' },
                  { hi: 'युवा बालकों को पारंपरिक वैदिक गुरुकुल शिक्षा', en: 'Vedic scriptural training for students' },
                  { hi: 'सनातन संस्कारों एवं नैतिक मूल्यों की पुनर्प्रतिष्ठा', en: 'Restoring Vedic cultural values in society' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                      <CheckIcon size={12} color="var(--white)" />
                    </div>
                    <span style={{ color: 'var(--brown)', fontWeight: 500 }}>{t(item.hi, item.en)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
