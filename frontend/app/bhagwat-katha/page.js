'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, CalendarIcon, PhoneIcon, ArrowRightIcon } from '../../components/Icons';

export default function BhagwatKathaPage() {
  const { lang, t } = useLanguage();
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetch('/api/pages/bhagwat-katha')
      .then(res => res.json())
      .then(data => {
        if (data.success) setPageData(data.data);
      })
      .catch(err => console.error(err));
  }, []);

  const kathaDays = [
    {
      day: 'प्रथम दिवस (Day 1)',
      title_hi: 'भागवत महात्म्य एवं गोकर्ण उपाख्यान',
      title_en: 'Bhagwat Mahatmya & Gokarna Charitra',
      desc_hi: 'शुकदेव जी का पावन प्राकट्य, भागवत श्रवण विधि एवं धुंधुकारी मोक्ष प्रसंग।',
      desc_en: 'Advent of Sage Shukadeva, Katha vidhi and liberation of Dhundhukari.'
    },
    {
      day: 'द्वितीय दिवस (Day 2)',
      title_hi: 'सृष्टि वर्णन एवं वराह अवतार',
      title_en: 'Creation of the Universe & Varaha Avatar',
      desc_hi: 'सृष्टि का प्रादुर्भाव, हिरण्याक्ष वध एवं कर्दम-देवहूति पावन संवाद।',
      desc_en: 'Cosmic manifestation, Varaha Avatar and Kapila Gita.'
    },
    {
      day: 'तृतीय दिवस (Day 3)',
      title_hi: 'सती चरित्र एवं भक्त ध्रुव चरित्र',
      title_en: 'Sati Charitra & Bhakt Dhruva Charitra',
      desc_hi: 'सती मोह भंग, दक्ष यज्ञ विध्वंस, ध्रुव जी की अनन्य तपस्या एवं जड़ भरत उपदेश।',
      desc_en: 'Sacrifice of Sati, penance of young Dhruva and wisdom of Jada Bharata.'
    },
    {
      day: 'चतुर्थ दिवस (Day 4)',
      title_hi: 'नृसिंह अवतार एवं श्री कृष्ण जन्मोत्सव',
      title_en: 'Narasimha Avatar & Krishna Janmotsav',
      desc_hi: 'भक्त प्रह्लाद की रक्षा, गजेंद्र मोक्ष, वामन अवतार एवं भव्य नंदोत्सव जन्मोत्सव।',
      desc_en: 'Protection of Prahlada, Gajendra Moksha, and grand Krishna Janmotsav.'
    },
    {
      day: 'पंचम दिवस (Day 5)',
      title_hi: 'श्री कृष्ण बाल लीलाएं एवं गोवर्धन पूजा',
      title_en: 'Childhood Leelas & Govardhan Pooja',
      desc_hi: 'माखन चोरी, कालिया दमन, गोवर्धन धारण एवं छप्पन भोग अन्नकूट महोत्सव।',
      desc_en: 'Butter pastimes, Kaliya Daman, lifting Govardhan hill and Chhappan Bhog.'
    },
    {
      day: 'षष्ठ दिवस (Day 6)',
      title_hi: 'महारास लीला एवं रुक्मिणी विवाह महोत्सव',
      title_en: 'Maharaas & Divine Rukmini Vivah',
      desc_hi: 'गोपियों का अगाध प्रेम, मथुरा गमन, कंस वध एवं भव्य दिव्य रुक्मिणी विवाह।',
      desc_en: 'Sublime Maharaas, Kamsa Vadha, and grand Rukmini Vivah Mahotsav.'
    },
    {
      day: 'सप्तम दिवस (Day 7)',
      title_hi: 'सुदामा चरित्र, परीक्षित मोक्ष एवं पूर्णाहुति',
      title_en: 'Sudama Charitra & King Parikshit Moksha',
      desc_hi: 'सच्ची मित्रता का प्रतीक सुदामा चरित्र, राजा परीक्षित को मोक्ष प्राप्ति एवं व्यास पूजन।',
      desc_en: 'Friendship of Sudama, King Parikshit liberation, and sacred Purnahuti.'
    }
  ];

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
            {t('अमृतमयी ज्ञान महायज्ञ', 'Sacred Scripture')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {lang === 'en' && pageData?.title_en ? pageData.title_en : pageData?.title_hi || t('श्रीमद्भागवत कथा', 'Shrimad Bhagwat Katha')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {lang === 'en' && pageData?.subtitle_en ? pageData.subtitle_en : pageData?.subtitle_hi || t('कलिकाल में भवसागर पार कराने वाली कल्पवृक्ष स्वरूपा अमृत कथा', 'The Divine Nectar of Devotion & Wisdom in the Age of Kali')}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px' }}>
        {/* Banner with Poster */}
        <div className="golden-frame" style={{ marginBottom: '45px' }}>
          <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', height: '340px' }}>
            <Image
              src="/images/hero-maharaj-banner.jpg"
              alt="श्रीमद्भागवत कथा"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>

        {/* Dynamic Text Content */}
        <div style={{
          background: 'var(--white)',
          padding: '36px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-gold)',
          marginBottom: '50px',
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
        </div>

        {/* 7 Days Schedule Cards */}
        <div className="section-header">
          <span className="section-subtitle">
            <LotusIcon size={16} color="var(--saffron)" />
            {t('सप्त दिवसीय रूपरेखा', '7-Day Divine Schedule')}
          </span>
          <h2 className="section-title">
            {t('श्रीमद्भागवत कथा के सात पावन दिवस', 'The Seven Sacred Days of Katha')}
          </h2>
          <SectionDivider />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginBottom: '50px'
        }}>
          {kathaDays.map((kd, idx) => (
            <div key={idx} className="peeth-card" style={{ padding: '22px' }}>
              <div style={{
                display: 'inline-block',
                background: 'var(--saffron-light)',
                color: 'var(--saffron-dark)',
                border: '1px solid var(--saffron)',
                padding: '4px 12px',
                borderRadius: '16px',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginBottom: '10px'
              }}>
                {kd.day}
              </div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--maroon)', marginBottom: '8px' }}>
                {t(kd.title_hi, kd.title_en)}
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                {t(kd.desc_hi, kd.desc_en)}
              </p>
            </div>
          ))}
        </div>

        {/* Organizing Katha Invitation Callout */}
        <div style={{
          background: 'linear-gradient(135deg, var(--cream) 0%, var(--gold-light) 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px',
          border: '2px solid var(--gold)',
          textAlign: 'center'
        }}>
          <h3 style={{ fontSize: '1.6rem', color: 'var(--maroon)', marginBottom: '12px' }}>
            {t('क्या आप अपने नगर में श्रीमद्भागवत कथा आयोजित कराना चाहते हैं?', 'Would You Like to Host Shrimad Bhagwat Katha in Your City?')}
          </h3>
          <p style={{ maxWidth: '650px', margin: '0 auto 24px', color: 'var(--brown)', fontSize: '1rem' }}>
            {t(
              'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के सानिध्य में भागवत कथा आयोजन हेतु आश्रम कार्यालय में संपर्क करें।',
              'Connect with Shri Manas Peeth Ashram for dates and arrangements to host Bhagwat Katha.'
            )}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary">
              <PhoneIcon size={16} color="var(--white)" />
              <span>{t('कथा आयोजन संपर्क फॉर्म', 'Katha Organizing Inquiry')}</span>
            </Link>
            <a href="tel:9691290133" className="btn-secondary">
              <PhoneIcon size={16} color="var(--maroon)" />
              <span>+91 96912 90133</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
