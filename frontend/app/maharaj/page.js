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

        {/* ========================================================
            STUTI & AARTI SECTION (SHRI HARI MANGAL GAAN + SADGURUDEV AARTI)
        ======================================================== */}
        <div style={{ marginTop: '60px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('नित्य वंदना एवं आरती', 'Daily Stuti & Aarti')}
            </span>
            <h2 className="section-title" style={{ marginBottom: '8px' }}>
              {t('श्री हरि मंगल गान एवं श्री सद्गुरुदेव भगवान की आरती', 'Shri Hari Mangal Gaan & Shri Sadgurudev Bhagwan Aarti')}
            </h2>
            <SectionDivider />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '28px',
            alignItems: 'stretch'
          }}>
            {/* Shri Hari Mangal Gaan */}
            <div style={{
              background: 'var(--white)',
              borderRadius: 'var(--radius-lg)',
              border: '1.5px solid var(--border-gold)',
              boxShadow: 'var(--shadow-sm)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <h3 style={{ color: 'var(--maroon)', fontSize: '1.35rem', textAlign: 'center', margin: 0, borderBottom: '1px solid #ECE6DE', paddingBottom: '10px' }}>
                {t('श्री हरि मंगल गान', 'Shri Hari Mangal Gaan')}
              </h3>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '3 / 4', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--gold)', background: '#FFF9ED' }}>
                <Image
                  src="/uploads/images/shri-hari-mangal-gaan.jpg"
                  alt="श्री हरि मंगल गान — श्री मानस पीठ"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <pre style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'inherit',
                fontSize: '0.96rem',
                lineHeight: '1.85',
                color: 'var(--brown)',
                background: 'var(--cream)',
                padding: '16px',
                borderRadius: '8px',
                margin: 0,
                textAlign: 'center',
                fontWeight: 500
              }}>{`ओम मंगलम् ओंकार मंगलम्,
ओम मंगलम् ओंकार मंगलम्,
राम मंगलम् सीता राम मंगलम्,
सीता राम मंगलम् , राजाराम मंगलम्
ओम मंगलम् ओंकार मंगलम्,
श्याम मंगलम् राधेश्याम मंगलम्
राधेश्याम मंगलम् श्यामा श्याम मंगलम्,
ओम मंगलम् ओंकार मंगलम्
गुरु मंगलम् गुरु भक्ति मंगलम्,
गुरु भक्ति मंगलम् गरु पाद मंगलम्
ओम मंगलम् ओंकार मंगलम्,
शिव मंगलम् शिव शक्ति मंगलम्
शिव शक्ति मंगलम् शिव आत्म मंगलम्,
ओम मंगलम् ओंकार मंगलम्
मानस मंगलम् मानसपीठ मंगलम्,
मानस पीठ मंगलम् मानस पुंज मंगलम्
ओम मंगलम् ओंकार मंगलम्,
खजुरी मंगलम् खजुरी नाथ मंगलम्
खजुरी नाथ मंगलम् खजुरी ताल मंगलम् ,
ओम मंगलम् ओंकार मंगलम्`}</pre>
            </div>

            {/* Sadgurudev Bhagwan Ki Aarti */}
            <div style={{
              background: 'var(--white)',
              borderRadius: 'var(--radius-lg)',
              border: '1.5px solid var(--border-gold)',
              boxShadow: 'var(--shadow-sm)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <h3 style={{ color: 'var(--maroon)', fontSize: '1.35rem', textAlign: 'center', margin: 0, borderBottom: '1px solid #ECE6DE', paddingBottom: '10px' }}>
                {t('श्री सद्गुरुदेव भगवान की आरती', 'Shri Sadgurudev Bhagwan Ki Aarti')}
              </h3>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '3 / 4', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--gold)', background: '#FFFFFF' }}>
                <Image
                  src="/uploads/images/sadgurudev-bhagwan-aarti.jpg"
                  alt="श्री सद्गुरुदेव भगवान की आरती — रामानन्द जगद्गुरु स्वामी सुखकंदा"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <pre style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'inherit',
                fontSize: '0.96rem',
                lineHeight: '1.85',
                color: 'var(--brown)',
                background: 'var(--cream)',
                padding: '16px',
                borderRadius: '8px',
                margin: 0,
                textAlign: 'center',
                fontWeight: 500
              }}>{`ओम जय सद्गुरु देवा, स्वामी जय गुरुवर देवा ।।
शरणागत प्रतिपालक, जग नैया खेवा ।।
सिंहासन अति सुन्दर, चामर छत्र धरे । स्वामी.....
अरुणोदय सम पटुका, तिलक ललाट करे ।। ओम जय.....
मानसपीठ अधीश्वर, भक्तन आनन्दा । स्वामी.....
रामानन्द जगद्गुरु, स्वामी सुखकंदा ।। ओम जय.....
बोलत मिलत झरत नित, करुणा रस धारा । स्वामी....
वैष्णव वंश दिवाकर, भंजन भव कारा ।। ओम जय.....
चित्रकूट तप कीन्हों, गहन गुफा भारी । स्वामी.....
सिय रघुबर पुनि पठये, निज जन हित कारी ।। ओम जय....
अरुण कमल शुभ तरवा, त्रिपुटी महँ ध्यावे । स्वामी....
श्री गुरु कृपा प्रसादी, भक्ति बिमल पावै ।। ओम जय....
राघव सुत आचारज, आरति नित कीजै । स्वामी.....
जीवन सुफल सुरस करि, वांछित सुख लीजै ।। ओम जय.....`}</pre>
            </div>
          </div>

          {/* Cultural Recognition Highlight (Ramleela + Lineage Poster) */}
          <div style={{
            marginTop: '36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '24px',
            background: 'var(--cream)',
            padding: '24px',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-gold)'
          }}>
            <div>
              <h4 style={{ color: 'var(--maroon)', fontSize: '1.15rem', marginBottom: '10px' }}>
                {t('आदर्श रामलीला — 1970 राष्ट्रपति पुरस्कार सम्मान', 'Adarsh Ramleela — 1970 President’s Award')}
              </h4>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 10', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--gold)', background: '#F4EFE4', marginBottom: '10px' }}>
                <Image
                  src="/uploads/images/adarsh-ramleela-rashtrapati-puraskar.jpg"
                  alt="आदर्श रामलीला खजुरीताल राष्ट्रपति पुरस्कार"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--brown)', margin: 0, lineHeight: '1.65' }}>
                {t(
                  'सन् 1953 में स्थापित खजुरीताल की 71 वर्ष पुरानी आदर्श रामलीला मंडली को 1970 में राष्ट्रपति पुरस्कार प्राप्त हुआ। महाराज श्री ने 8 वर्ष की आयु से प्रभु श्रीराम का मंचन प्रारंभ किया।',
                  'Established in 1953, Khajurital’s historic Adarsh Ramleela Mandali received the President’s Award in 1970; Maharaj Shri began portraying Lord Shri Ram at age 8.'
                )}
              </p>
            </div>

            <div>
              <h4 style={{ color: 'var(--maroon)', fontSize: '1.15rem', marginBottom: '10px' }}>
                {t('श्री मानसपीठ, खजुरीताल — गुरु परम्परा परिचय', 'Shri Manas Peeth, Khajurital — Guru Lineage')}
              </h4>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 5', maxHeight: '340px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--gold)', background: '#FDF7EA', marginBottom: '10px' }}>
                <Image
                  src="/uploads/images/manaspeeth-khajurital-parichay.jpg"
                  alt="श्री मानसपीठ खजुरीताल संक्षिप्त परिचय"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--brown)', margin: 0, lineHeight: '1.65' }}>
                {t(
                  'सन् 1918 में स्वामी श्री पुरुषोत्तम दास जी महाराज एवं सन् 1935 में स्वामी श्री रामभूषण दास जी महाराज द्वारा पल्लवित श्री रामानन्दाचार्य मानसपीठ की पावन गुरु परम्परा।',
                  'Sacred Ramanandacharya Manas Peeth tradition nurtured since 1918 by Swami Shri Purushottam Das Ji Maharaj and since 1935 by Swami Shri Rambhushan Das Ji Maharaj.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
