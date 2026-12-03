'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, HeartHandshakeIcon, CheckIcon } from '../../components/Icons';

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const [pageData, setPageData] = useState(null);
  const [zoomImg, setZoomImg] = useState(null);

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
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
          gap: '36px',
          alignItems: 'flex-start'
        }}>
          {/* Left Column: Body HTML + rich static fallback */}
          <div style={{
            background: 'var(--white)',
            padding: 'clamp(20px, 4vw, 36px)',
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
              <div>
                <h2 style={{ color: 'var(--maroon)', fontSize: '1.45rem', marginBottom: '12px' }}>
                  {t('श्री मानस पीठ का परिचय एवं दिव्य संकल्प', 'Introduction to Shri Manas Peeth')}
                </h2>
                <p>
                  {t(
                    'श्री मानस पीठ, खजुरीताल (जिला मैहर, मध्य प्रदेश) सनातन धर्म, वैदिक संस्कृति और श्रीमद्भागवत महापुराण के पावन संदेश को जन-जन तक पहुँचाने हेतु समर्पित एक प्रतिष्ठित आध्यात्मिक संस्थान है।',
                    'Shri Manas Peeth, Khajurital (District Maihar, Madhya Pradesh) is a revered spiritual institution dedicated to Sanatan Dharma, Vedic culture, and Shrimad Bhagwat Mahapuran.'
                  )}
                </p>
              </div>
            )}

            <div style={{ marginTop: '30px', borderTop: '1px solid #ECE6DE', paddingTop: '24px' }}>
              <Link href="/donate" className="btn-primary">
                <HeartHandshakeIcon size={18} color="var(--white)" />
                <span>{t('आश्रम सेवा प्रकल्पों में सहयोग करें', 'Support Ashram Initiatives')}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Dynamic About Featured Frame & Ashram Core Commitments */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div
              className="golden-frame"
              style={{ cursor: 'zoom-in', maxWidth: '360px', width: '100%', margin: '0 auto' }}
              onClick={() => setZoomImg({
                src: pageData?.featured_image || '/images/krishna-conch.png',
                title: lang === 'en' && pageData?.title_en ? pageData.title_en : pageData?.title_hi || t('श्री मानस पीठ', 'Shri Manas Peeth')
              })}
            >
              <div className="golden-frame-inner" style={{ background: '#FDF7EA' }}>
                <img
                  src={pageData?.featured_image || '/images/krishna-conch.png'}
                  alt="श्री मानस पीठ"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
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

        {/* ========================================================
            AUTHENTIC KHAJURITAL LINEAGE, MANASPEETH PARICHAY & 1970 AWARD
        ======================================================== */}
        <div style={{ marginTop: '60px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('पावन इतिहास एवं गुरु परम्परा', 'Sacred Heritage & Lineage')}
            </span>
            <h2 className="section-title" style={{ marginBottom: '8px' }}>
              {t('श्री मानसपीठ, खजुरीताल — संक्षिप्त परिचय एवं गौरवशाली इतिहास', 'Shri Manas Peeth, Khajurital — Sacred History & Lineage')}
            </h2>
            <SectionDivider />
          </div>

          {/* Card 1: Manaspeeth Khajurital Parichay */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '32px',
            alignItems: 'center',
            background: 'var(--white)',
            padding: 'clamp(20px, 4vw, 36px)',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-gold)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '36px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.98rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--saffron-dark)' }}>
                || श्रीमते रामानन्दाचार्याय नमः ||
              </div>
              <h3 style={{ color: 'var(--maroon)', fontSize: '1.45rem', margin: 0, lineHeight: '1.35' }}>
                {t('श्री मानसपीठ, खजुरीताल — संक्षिप्त परिचय एवं गुरु परम्परा', 'Shri Manas Peeth, Khajurital — Brief Introduction & Guru Lineage')}
              </h3>
              <p style={{ margin: 0, fontWeight: 700, color: 'var(--brown)', fontSize: '1rem', borderBottom: '1px solid #ECE6DE', paddingBottom: '10px' }}>
                {t(
                  'सन् 1918 व 1935 से स्थापित श्री रामानन्दाचार्य मानसपीठ खजुरीताल का पावन इतिहास एवं संतों की गुरु परम्परा',
                  'Sacred history of Shri Ramanandacharya Manas Peeth Khajurital (established 1918 & 1935) and its revered lineage of saints'
                )}
              </p>
              <p style={{ margin: 0 }}>
                {t(
                  'सगुण एवं निर्गुण भक्ति का पावन केन्द्र श्री मानसपीठ खजुरीताल करोड़ों वर्षों से आस्था का केन्द्र रहा है। श्रीमद् वाल्मीकीय रामायण के अनुसार महामुनि सुतीक्ष्ण के आश्रम से चार योजन (सोलह कोस) की दूरी पर यहाँ महामुनि सुदर्शन का आश्रम था, जहाँ भगवान श्रीराम ने एक रात्रि विश्राम किया। लगभग सौ वर्ष पूर्व (सन् 1918) श्री जानकी घाट अयोध्या के अधिकारी अनन्त श्री विभूषित परम् पूज्य स्वामी 1008 श्री पुरुषोत्तम दास जी महाराज (स्वामी 1008 श्री रामवल्लभा शरण जी महाराज के प्रधान शिष्य) श्री हनुमान जी की आज्ञा से खजुरीताल पधारे, जहाँ खजुरिया तालाब से उन्हें श्री हनुमान जी के प्रत्यक्ष दर्शन व यहीं निवास करने का दिव्य आदेश प्राप्त हुआ।',
                  'According to Shri Valmiki Ramayana, sixteen kos from Mahamuni Sutikshna Ashram stood Mahamuni Sudarshan Ashram, where Lord Shri Ram rested for a night. In 1918 CE, Param Pujya Swami 1008 Shri Purushottam Das Ji Maharaj of Janki Ghat Ayodhya arrived in Khajurital upon Shri Hanuman Ji’s command and received divine darshan at Khajuriya Pond.'
                )}
              </p>
              <p style={{ margin: 0 }}>
                {t(
                  'सन् 1935 में आधुनिक तुलसी मानस मर्मज्ञ परम् पूज्य स्वामी श्री रामभूषण दास जी महाराज का आगमन हुआ। उन्होंने गुरु के पदचिह्नों पर चलकर शिक्षण, औषधालय व डाकघर के माध्यम से समाज सेवा की, भव्य मंदिर का निर्माण कर भगवान श्री सीताराम जी, राधा-कृष्ण एवं श्री खजुरीनाथ हनुमान जी को स्थापित किया तथा रामचरितमानस कथा और रामलीला द्वारा देशभर में श्रीराम भक्ति का प्रचार किया। तत्पश्चात् उनके सुयोग्य शिष्य अनन्त श्री विभूषित स्वामी श्री रामप्रिय दास जी महाराज तथा स्वामी श्री रामरतन दास जी, स्वामी श्री जगन्नाथ दास जी, स्वामी श्री रामविलास वेदान्ती जी, स्वामी श्री रामलखन दास जी, स्वामी श्री मिथिला बिहारी दास जी व स्वामी श्री कौशल किशोर दास जी जैसे तपस्वी संतों ने आश्रम को पल्लवित किया।',
                  'In 1935 CE, Tulsi Manas scholar Swami Shri Rambhushan Das Ji Maharaj became his disciple, serving society through education, a dispensary, and a post office, building the grand temple of Shri Sitaram Ji, Radha-Krishna, and Shri Khajurinath Hanuman Ji, and spreading Ram Bhakti nationwide through Katha and Ramleela. Later, Swami Shri Rampriya Das Ji Maharaj and revered ascetics nurtured this sacred tradition.'
                )}
              </p>
              <p style={{ margin: 0, background: 'var(--cream)', padding: '12px 16px', borderRadius: '8px', borderLeft: '4px solid var(--gold)', color: 'var(--maroon)', fontWeight: 600 }}>
                {t(
                  'वर्तमान में श्री मानस पीठाधीश्वर परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज जगद्गुरु रामानन्दाचार्य भगवान के सिद्धान्त “सर्वे प्रपत्तेरधिकारिणोंमताः” एवं “जाति पाति पूंछे नहि कोई, हरि को भजे सो हरि का होई” के प्रचार-प्रसार हेतु निरंतर प्रयासरत हैं।',
                  'Today, Peethadheeshwar Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj leads this Peeth, upholding Jagadguru Ramanandacharya Bhagwan’s inclusive Vedic message of universal devotion.'
                )}
              </p>
            </div>

            <div
              className="golden-frame"
              style={{ maxWidth: '460px', width: '100%', margin: '0 auto', cursor: 'zoom-in' }}
              onClick={() => setZoomImg({
                src: '/uploads/images/manaspeeth-khajurital-parichay.jpg',
                title: 'श्री मानसपीठ, खजुरीताल — संक्षिप्त परिचय एवं गुरु परम्परा'
              })}
            >
              <div className="golden-frame-inner" style={{ background: '#FDF7EA' }}>
                <img
                  src="/uploads/images/manaspeeth-khajurital-parichay.jpg"
                  alt="श्री मानसपीठ खजुरीताल संक्षिप्त परिचय एवं संतों की गुरु परम्परा"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div style={{ padding: '10px 14px', background: '#FAF0DA', borderTop: '1px solid var(--gold)', textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, color: 'var(--maroon)', fontSize: '0.92rem' }}>
                    {t('श्री मानसपीठ, खजुरीताल — संक्षिप्त परिचय एवं गुरु परम्परा', 'Shri Manas Peeth, Khajurital — Brief Introduction')}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--brown)' }}>
                    {t('सन् 1918 व 1935 से स्थापित श्री रामानन्दाचार्य मानसपीठ खजुरीताल का पावन इतिहास', 'Established since 1918 & 1935 • Tap image for full view')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Adarsh Ramleela & 1970 Rashtrapati Puraskar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '32px',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #FFFDF8 0%, var(--cream) 100%)',
            padding: 'clamp(20px, 4vw, 36px)',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-gold)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '36px'
          }}>
            <div
              className="golden-frame"
              style={{ maxWidth: '520px', width: '100%', margin: '0 auto', cursor: 'zoom-in' }}
              onClick={() => setZoomImg({
                src: '/uploads/images/adarsh-ramleela-rashtrapati-puraskar.jpg',
                title: 'आदर्श रामलीला मंडली खजुरीताल — राष्ट्रपति पुरस्कार (1970) सम्मान'
              })}
            >
              <div className="golden-frame-inner" style={{ background: '#F4EFE4' }}>
                <img
                  src="/uploads/images/adarsh-ramleela-rashtrapati-puraskar.jpg"
                  alt="पत्रिका रिपोर्ट — मैहर खजुरीताल की 71 साल पुरानी आदर्श रामलीला एवं 1970 राष्ट्रपति पुरस्कार"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div style={{ padding: '10px 14px', background: '#FAF0DA', borderTop: '1px solid var(--gold)', textAlign: 'center', fontWeight: 700, color: 'var(--maroon)', fontSize: '0.88rem' }}>
                  {t('आदर्श रामलीला खजुरीताल — राष्ट्रपति पुरस्कार (1970) समाचार लेख', 'Adarsh Ramleela Khajurital — 1970 President’s Award Feature')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.98rem', lineHeight: '1.78', color: 'var(--text-main)' }}>
              <span className="peeth-badge badge-saffron" style={{ alignSelf: 'flex-start' }}>
                {t('ऐतिहासिक गौरव • सन् 1953 से निरंतर', 'Historic Legacy • Since 1953')}
              </span>
              <h3 style={{ color: 'var(--maroon)', fontSize: '1.4rem', margin: 0 }}>
                {t('आदर्श रामलीला मंडली खजुरीताल — राष्ट्रपति पुरस्कार (1970) द्वारा राष्ट्रीय पहचान', 'Adarsh Ramleela Mandali Khajurital — Conferred President’s Award (1970)')}
              </h3>
              <p style={{ margin: 0 }}>
                {t(
                  'महंत श्री रामभूषण दास जी द्वारा खजुरीताल आश्रम में सन् 1953 में प्रथम रामलीला मंचन प्रारंभ किया गया। 71 वर्षों से यह चलित आदर्श रामलीला मंडली प्रतिवर्ष देशभर में 12 से 15 भव्य रामलीला मंचन करती आ रही है।',
                  'Founded by Mahant Shri Rambhushan Das Ji in 1953 at Khajurital Ashram, the historic travelling Adarsh Ramleela Mandali performs 12 to 15 Ramleelas across India every year.'
                )}
              </p>
              <p style={{ margin: 0 }}>
                {t(
                  'सन् 1970 में तत्कालीन प्रधानमंत्री श्रीमती इंदिरा गांधी ने उत्कृष्ट रामलीला मंचन हेतु मंडली को राष्ट्रपति पुरस्कार से सम्मानित कराया, तथा उत्तर प्रदेश, मध्य प्रदेश व छत्तीसगढ़ सरकारों द्वारा भी अनेक सम्मान प्राप्त हुए। स्वयं परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज ने 8 वर्ष की आयु से प्रभु श्रीराम के स्वरूप का मंचन प्रारंभ किया।',
                  'In 1970, then Prime Minister Indira Gandhi honored the Mandali with the President’s Award for exemplary Ramleela staging alongside multiple state honors from UP, MP, and Chhattisgarh. Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj himself began portraying Lord Shri Ram from the age of 8.'
                )}
              </p>
            </div>
          </div>

          {/* Card 3: Devotional Stuti, Aarti & Office Contact Archive Frames */}
          <div>
            <h3 style={{ color: 'var(--maroon)', fontSize: '1.35rem', textAlign: 'center', marginBottom: '20px' }}>
              {t('श्री मानसपीठ के पावन स्तुति-आरती एवं कार्यालय सम्पर्क पत्रक', 'Sacred Devotional Chants & Official Ashram Posters')}
            </h3>
            <div className="about-posters-row">
              {[
                {
                  src: '/uploads/images/shri-hari-mangal-gaan.jpg',
                  title: t('श्री हरि मंगल गान', 'Shri Hari Mangal Gaan'),
                  desc: t('ओम मंगलम् ओंकार मंगलम् — नित्य प्रातः एवं संध्या वंदना', 'Daily auspicious Mangal Gaan stuti of Shri Manas Peeth')
                },
                {
                  src: '/uploads/images/sadgurudev-bhagwan-aarti.jpg',
                  title: t('श्री सद्गुरुदेव भगवान की आरती', 'Shri Sadgurudev Bhagwan Aarti'),
                  desc: t('ओम जय सद्गुरु देवा, स्वामी जय गुरुवर देवा — मानसपीठ आरती', 'Daily Aarti dedicated to Shri Sadgurudev Bhagwan')
                },
                {
                  src: '/uploads/images/manaspeeth-contact-directory.jpg',
                  title: t('श्री मानसपीठ कार्यालय के आवश्यक सम्पर्क सूत्र', 'Official Ashram Contact Directory'),
                  desc: t('विशेष सूचना एवं सभी 8 अधिकृत सेवादारों के मोबाइल व व्हाट्सएप नम्बर', 'Special notice and all 8 official Ashram contact & WhatsApp numbers')
                }
              ].map((poster) => (
                <div
                  key={poster.src}
                  className="about-poster-card"
                  onClick={() => setZoomImg({ src: poster.src, title: poster.title })}
                >
                  <div className="about-poster-img-wrap">
                    <img src={poster.src} alt={poster.title} />
                  </div>
                  <div className="gallery-masonry-caption">
                    <div style={{ fontWeight: 700, color: 'var(--maroon)', fontSize: '0.96rem', marginBottom: '4px' }}>
                      {poster.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--brown)', lineHeight: '1.45' }}>
                      {poster.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Enlarge Lightbox on About Page */}
      {zoomImg && (
        <div
          onClick={() => setZoomImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.88)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--cream)',
              borderRadius: '12px',
              maxWidth: '900px',
              maxHeight: '92vh',
              overflow: 'auto',
              border: '2px solid var(--gold)'
            }}
          >
            <img
              src={zoomImg.src}
              alt={zoomImg.title}
              style={{ width: '100%', height: 'auto', maxHeight: '80vh', objectFit: 'contain', display: 'block', background: '#1A0808' }}
            />
            <div style={{ padding: '12px 18px', background: 'var(--maroon-dark)', color: 'var(--gold-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{zoomImg.title}</span>
              <button onClick={() => setZoomImg(null)} style={{ background: 'var(--saffron)', color: '#FFF', padding: '6px 14px', borderRadius: '18px', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                {t('बंद करें', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
