'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../components/LanguageContext';
import SectionDivider from '../components/SectionDivider';
import VideoPlayerGallery from '../components/VideoPlayerGallery';
import BhagavadGitaSection from '../components/BhagavadGitaSection';
import { staticHeroBanner, staticVideos } from '../data/staticVideos';
import { formatDateRange } from '../lib/formatters';
import { 
  LotusIcon, 
  OmIcon, 
  CalendarIcon, 
  ClockIcon, 
  MapPinIcon, 
  ArrowRightIcon, 
  HeartHandshakeIcon, 
  BankIcon, 
  QrCodeIcon, 
  PhoneIcon, 
  EmailIcon, 
  CheckIcon,
  PlayIcon,
  ChevronRightIcon,
  ChevronLeftIcon
} from '../components/Icons';

export default function HomePage() {
  const { lang, t } = useLanguage();

  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [aboutPage, setAboutPage] = useState(null);
  const [maharajPage, setMaharajPage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [sevaList, setSevaList] = useState([]);
  const [donationData, setDonationData] = useState(null);
  const [settings, setSettings] = useState(null);
  const [videoCount, setVideoCount] = useState(3);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState({ loading: false, success: null, message: '' });

  // Lightbox state for gallery
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    // Fetch all homepage dynamic data concurrently
    Promise.allSettled([
      fetch('/api/events?status=upcoming&limit=3').then(res => res.json()),
      fetch('/api/pages/about').then(res => res.json()),
      fetch('/api/pages/maharaj').then(res => res.json()),
      fetch('/api/gallery/images?limit=8').then(res => res.json()),
      fetch('/api/seva').then(res => res.json()),
      fetch('/api/donation').then(res => res.json()),
      fetch('/api/settings').then(res => res.json())
    ]).then(([eRes, aRes, mRes, gRes, sRes, dRes, setRes]) => {
      if (eRes.value?.success) setUpcomingEvents(eRes.value.data);
      if (aRes.value?.success) setAboutPage(aRes.value.data);
      if (mRes.value?.success) setMaharajPage(mRes.value.data);
      if (gRes.value?.success) setGalleryImages(gRes.value.data);
      if (sRes.value?.success) setSevaList(sRes.value.data);
      if (dRes.value?.success) setDonationData(dRes.value.data);
      if (setRes.value?.success) setSettings(setRes.value.data);
    });
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus({ loading: true, success: null, message: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contactForm,
          subject: 'मुख्य पृष्ठ से संपर्क'
        })
      });
      const data = await res.json();
      if (data.success) {
        setContactStatus({ loading: false, success: true, message: data.message });
        setContactForm({ name: '', phone: '', email: '', message: '' });
      } else {
        setContactStatus({ loading: false, success: false, message: data.message });
      }
    } catch (err) {
      setContactStatus({ loading: false, success: false, message: 'संदेश भेजने में त्रुटि हुई।' });
    }
  };

  return (
    <div>
      {/* ========================================================
          1. FULL-BLEED PANORAMIC HERO BANNER SECTION
          Seamless 8:3 panoramic desktop banner & crisp 16:9 mobile poster
      ======================================================== */}
      <section style={{
        position: 'relative',
        width: '100%',
        backgroundColor: '#1E0505',
        overflow: 'hidden',
        borderBottom: '4px solid var(--gold)'
      }}>
        {/* Full-Width Majestic Hero Banner - 100% full-bleed across all screens */}
        <div className="hero-banner-wrapper">
          <picture className="hero-banner-picture">
            <source media="(max-width: 768px)" srcSet="/images/hero-manas-peeth-banner.jpg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-manas-peeth-banner.jpg"
              alt="श्री मानस पीठ खजुरीताल"
              className="hero-banner-img"
            />
          </picture>
        </div>

        {/* ========================================================
            DEVOTIONAL QUICK-ACTION RIBBON (Directly Under Full Banner)
        ======================================================== */}
        <div style={{
          background: 'linear-gradient(135deg, #491010 0%, #7A1717 50%, #580E0E 100%)',
          borderTop: '2px solid var(--gold)',
          padding: '14px 20px',
          color: 'var(--white)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.35)'
        }}>
          <div className="container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            {/* Sacred Invocation & Peeth Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: '1 1 300px' }}>
              <div style={{
                background: 'rgba(217, 165, 46, 0.25)',
                border: '1.5px solid var(--gold)',
                borderRadius: '50%',
                width: '42px',
                height: '42px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <OmIcon size={24} color="var(--gold)" />
              </div>
              <div style={{ minWidth: 0, overflowWrap: 'break-word', wordBreak: 'normal' }}>
                <div style={{ fontSize: 'clamp(0.98rem, 2.5vw, 1.15rem)', fontWeight: 700, color: 'var(--gold-light)', lineHeight: '1.3' }}>
                  {t('सनातन धर्म, अध्यात्म एवं दिव्य कथाओं का पावन केंद्र', 'Sacred Center for Sanatan Dharma, Spirituality & Divine Discourses')}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'rgba(255, 248, 233, 0.88)', marginTop: '2px' }}>
                  {t('परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज — श्री रामानन्दाचार्य मानसपीठ खजुरीताल, मैहर (म.प्र.)', 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj — Shri Manas Peeth Maihar (M.P.)')}
                </div>
              </div>
            </div>

            {/* ONLY TWO PROMINENT BUTTONS (Exact identical height in Hindi & English) */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link href="/events" className="btn-primary" style={{ height: '44px', minHeight: '44px', lineHeight: 1, padding: '0 20px', fontSize: '0.92rem', whiteSpace: 'nowrap', boxSizing: 'border-box' }}>
                <CalendarIcon size={16} color="var(--white)" />
                <span>{t('आगामी कथा एवं कार्यक्रम', 'Upcoming Katha Events')}</span>
              </Link>

              <Link href="/donate" className="btn-donate" style={{ height: '44px', minHeight: '44px', lineHeight: 1, padding: '0 20px', fontSize: '0.92rem', whiteSpace: 'nowrap', boxSizing: 'border-box' }}>
                <HeartHandshakeIcon size={16} color="var(--maroon-dark)" />
                <span>{t('दान एवं सेवा सहयोग', 'Seva & Donation')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. UPCOMING BHAGWAT KATHA & EVENTS SECTION
      ======================================================== */}
      <section style={{ padding: '70px 0', background: 'var(--cream)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('धार्मिक आयोजन', 'Religious Gatherings')}
            </span>
            <h2 className="section-title">
              {t('आगामी कथा एवं कार्यक्रम', 'Upcoming Katha & Events')}
            </h2>
            <SectionDivider />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((evt) => (
                <div key={evt.id} className="peeth-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  {/* Event Poster */}
                  <div style={{ position: 'relative', width: '100%', height: '260px', backgroundColor: '#2B0808' }}>
                    <Image
                      src={evt.poster_image || '/images/hero-manas-peeth-banner.jpg'}
                      alt={evt.title_hi}
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      background: 'var(--saffron)',
                      color: 'var(--white)',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                    }}>
                      {t('आगामी कथा', 'Upcoming Katha')}
                    </div>
                  </div>

                  {/* Event Details */}
                  <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--maroon)', lineHeight: '1.4' }}>
                        {lang === 'en' && evt.title_en ? evt.title_en : evt.title_hi}
                      </h3>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <CalendarIcon size={14} color="var(--saffron)" />
                          <span style={{ overflowWrap: 'break-word', minWidth: 0 }}><b>{t('तिथि:', 'Date:')}</b> {formatDateRange(evt.start_date, evt.end_date, lang)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <ClockIcon size={14} color="var(--saffron)" />
                          <span style={{ overflowWrap: 'break-word', minWidth: 0 }}><b>{t('समय:', 'Timing:')}</b> {lang === 'en' && evt.daily_timing_en ? evt.daily_timing_en : evt.daily_timing_hi}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <MapPinIcon size={14} color="var(--saffron)" />
                          <span style={{ overflowWrap: 'break-word', minWidth: 0 }}><b>{t('स्थल:', 'Venue:')}</b> {lang === 'en' && evt.venue_en ? evt.venue_en : evt.venue_hi}, {evt.city_hi}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid #ECE6DE', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                      <Link href={`/events/${evt.slug}`} className="btn-primary" style={{ padding: '7px 14px', fontSize: '0.85rem' }}>
                        <span>{t('कथा विवरण देखें', 'View Details')}</span>
                        <ArrowRightIcon size={13} color="var(--white)" />
                      </Link>

                      <Link href="/contact" style={{ fontSize: '0.82rem', color: 'var(--maroon)', fontWeight: 600 }}>
                        {t('आयोजन संपर्क', 'Host Inquiry')}
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
                {t('वर्तमान में कोई आगामी कार्यक्रम सूचीबद्ध नहीं है।', 'No upcoming events currently scheduled.')}
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/events" className="btn-secondary">
              <span>{t('सभी कार्यक्रम एवं पूर्व कथाएं देखें', 'View All Events & Past Kathas')}</span>
              <ChevronRightIcon size={16} color="var(--maroon)" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. ABOUT SHRI MANAS PEETH SECTION
      ======================================================== */}
      <section style={{ padding: '70px 0', background: 'var(--white)', borderTop: '1px solid var(--border-gold)', borderBottom: '1px solid var(--border-gold)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            {/* Image */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="golden-frame" style={{ boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: '380px' }}>
                <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', height: '300px' }}>
                  <Image
                    src="/images/maharaj-pranam.png"
                    alt="श्री मानस पीठ - पूज्य महाराज श्री पावन प्रणाम दर्शन"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="section-subtitle">
                <LotusIcon size={16} color="var(--saffron)" />
                {t('परिचय एवं दिव्य संकल्प', 'About Organization')}
              </span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3.2vw, 2.1rem)', color: 'var(--maroon)', marginBottom: '16px', lineHeight: '1.3' }}>
                {t('श्री रामानन्दाचार्य मानसपीठ, खजुरीताल', 'Shri Ramanandacharya Manaspeeth, Khajuritaal')}
              </h2>
              <SectionDivider className="!m-0 !mb-6" />

              <p style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: '1.8', marginBottom: '18px' }}>
                {t(
                  'श्री मानस पीठ सनातन धर्म, वैदिक संस्कृति और श्रीमद्भागवत महापुराण के पावन संदेश को जन-जन तक पहुँचाने हेतु समर्पित एक प्रतिष्ठित आध्यात्मिक संस्थान है। परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के पावन सानिध्य में यह पीठ मानव मात्र में धर्म, ज्ञान, वैराग्य और भक्ति का संचार कर रही है।',
                  'Shri Manas Peeth is a revered spiritual institution dedicated to propagating Sanatan Dharma, Vedic culture, and the sacred nectar of Shrimad Bhagwat Mahapuran. Under the divine guidance of Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj, it fosters devotion, righteousness, and spiritual wisdom.'
                )}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '24px' }}>
                {[
                  { hi: 'श्रीमद्भागवत कथा एवं सत्संग', en: 'Shrimad Bhagwat Katha' },
                  { hi: 'गौ सेवा एवं संवर्धन', en: 'Gau Seva & Cow Care' },
                  { hi: 'नित्य अन्नदान महाप्रसाद', en: 'Daily Annadan Seva' },
                  { hi: 'वैदिक गुरुकुल शिक्षण', en: 'Vedic Gurukul Education' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.92rem', fontWeight: 600, color: 'var(--brown)' }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--gold-light)', border: '1px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <CheckIcon size={13} color="var(--maroon)" />
                    </div>
                    <span>{t(item.hi, item.en)}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.92rem' }}>
                <span>{t('विस्तृत इतिहास एवं उद्देश्य पढ़ें', 'Read Complete Profile')}</span>
                <ArrowRightIcon size={16} color="var(--white)" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. PUJYA JAGADGURU MAHARAJ SHRI INTRODUCTION
      ======================================================== */}
      <section style={{ padding: '70px 0', background: 'linear-gradient(180deg, var(--cream) 0%, #FFF3DB 100%)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            {/* Bio text */}
            <div>
              <span className="section-subtitle">
                <LotusIcon size={16} color="var(--saffron)" />
                {t('पूज्य व्यासपीठ परिचय', 'Spiritual Luminary')}
              </span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3.2vw, 2.1rem)', color: 'var(--maroon)', marginBottom: '16px', lineHeight: '1.3' }}>
                {t('परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज', 'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj')}
              </h2>
              <SectionDivider className="!m-0 !mb-6" />

              <p style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: '1.8', marginBottom: '16px' }}>
                {t(
                  'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज सनातन परंपरा के परम तेजस्वी संत एवं श्रीमद्भागवत कथा के विख्यात प्रवक्ता हैं। महाराज श्री की अमृतवाणी में जब भागवत कथा का रस बहता है, तो श्रोता भगवद्-प्रेम के अलौकिक आनंद में सराबोर हो जाते हैं।',
                  'Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj is an eminent ascetic of the Vedic tradition and a widely cherished exponent of Shrimad Bhagwat Katha. His nectarine discourses convey profound spiritual truths in heartfelt, practical clarity.'
                )}
              </p>

              <blockquote style={{
                background: 'var(--white)',
                borderLeft: '4px solid var(--saffron)',
                padding: '12px 18px',
                borderRadius: '0 8px 8px 0',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: 'var(--maroon)',
                marginBottom: '22px',
                boxShadow: 'var(--shadow-sm)'
              }}>
                "{t(
                  'जीवन में कर्म करते हुए ईश्वर के श्रीचरणों में चित्त लगाना ही वास्तविक धर्म है। गौमाता और संतों की सेवा से समस्त विपत्तियां शांत हो जाती हैं।',
                  'Performing righteous duties while surrendering the heart unto the Divine is true religion. Serving mother cow and saintly souls dispels all sorrows.'
                )}"
              </blockquote>

              <Link href="/maharaj" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.92rem' }}>
                <span>{t('महाराज श्री का जीवन दर्शन', 'Explore Maharaj Shri Bio')}</span>
                <ArrowRightIcon size={16} color="var(--white)" />
              </Link>
            </div>

            {/* Maharaj photo on Vyaspeeth */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="golden-frame" style={{ boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: '380px' }}>
                <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', height: '300px', backgroundColor: '#331010' }}>
                  <Image
                    src="/images/maharaj-vyaspeeth-new.png"
                    alt="परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज व्यासपीठ पर"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(180deg, transparent 0%, rgba(73, 16, 16, 0.95) 100%)',
                    padding: '14px',
                    textAlign: 'center'
                  }}>
                    <div style={{ color: 'var(--gold-light)', fontWeight: 700, fontSize: '1rem' }}>
                      {t('व्यासपीठ पर विराजमान पूज्य महाराज श्री', 'Pujya Maharaj Shri Presiding on Vyaspeeth')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. SHRIMAD BHAGAVAD GITA SECTION (Book Reader & 20 Audios)
          Published by Delhi Sanskrit Academy (Samarpan-Bhashya)
      ======================================================== */}
      <BhagavadGitaSection showFullPageLink={true} />

      {/* ========================================================
          6. REAL BHAGWAT KATHA PHOTO GALLERY SECTION
      ======================================================== */}
      <section style={{ padding: '70px 0', background: 'var(--cream)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('पावन स्मृतियाँ', 'Sacred Glimpses')}
            </span>
            <h2 className="section-title">
              {t('श्रीमद्भागवत कथा एवं सेवा फोटो गैलरी', 'Katha & Ashram Photo Gallery')}
            </h2>
            <SectionDivider />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '18px'
          }}>
            {galleryImages.slice(0, 8).map((img) => (
              <div
                key={img.id}
                className="gallery-tile"
                style={{ height: '210px' }}
                onClick={() => setLightboxImg(img)}
              >
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  <Image
                    src={img.image_url}
                    alt={img.title_hi || 'श्री मानस पीठ'}
                    fill
                    className="gallery-tile-img"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="gallery-tile-overlay">
                    <div style={{
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      color: 'var(--gold-light)',
                      lineHeight: '1.4',
                      textShadow: '0 1px 4px rgba(0,0,0,0.85)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {lang === 'en' && img.title_en ? img.title_en : img.title_hi}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link href="/gallery" className="btn-secondary" style={{ padding: '9px 20px', fontSize: '0.9rem' }}>
              <span>{t('सम्पूर्ण फोटो गैलरी देखें', 'View Complete Gallery')}</span>
              <ChevronRightIcon size={16} color="var(--maroon)" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div style={{ position: 'relative', maxWidth: '850px', width: '100%', background: 'var(--cream)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
            <div style={{ position: 'relative', width: '100%', height: '500px', maxHeight: '70vh' }}>
              <Image src={lightboxImg.image_url} alt={lightboxImg.title_hi} fill style={{ objectFit: 'contain' }} />
            </div>
            <div style={{ padding: '16px 20px', background: 'var(--maroon-dark)', color: 'var(--gold-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ color: 'var(--gold-light)' }}>{lang === 'en' && lightboxImg.title_en ? lightboxImg.title_en : lightboxImg.title_hi}</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>{lightboxImg.caption_hi}</p>
              </div>
              <button onClick={() => setLightboxImg(null)} style={{ background: 'var(--saffron)', color: '#FFF', padding: '6px 14px', borderRadius: '4px' }}>
                {t('बंद करें', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          7. YOUTUBE VIDEOS SECTION (3 Cards initially + Load More)
      ======================================================== */}
      <section style={{ padding: '70px 0', background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('सत्संग एवं प्रवचन', 'Discourses & Pravachan')}
            </span>
            <h2 className="section-title">
              {t('पूज्य महाराज श्री के यूट्यूब सत्संग वीडियो', 'YouTube Videos by Pujya Maharaj Shri')}
            </h2>
            <SectionDivider />
            <p style={{ maxWidth: '680px', margin: '0 auto', color: 'var(--text-muted)' }}>
              {t(
                'आधिकारिक चैनल @shrimanaspeeth से प्रसारित अमृतमयी कथा, मंगल कलश यात्रा एवं जीवनोपयोगी प्रवचन। एक बार में एक वीडियो सुचारू रूप से प्रसारित होता है।',
                'Official YouTube discourses from channel @shrimanaspeeth. One video plays seamlessly at a time.'
              )}
            </p>
          </div>

          <VideoPlayerGallery videos={staticVideos.slice(0, videoCount)} />

          <div style={{ textAlign: 'center', marginTop: '36px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            {videoCount < staticVideos.length && (
              <button
                type="button"
                onClick={() => setVideoCount(prev => Math.min(prev + 3, staticVideos.length))}
                className="btn-primary"
                style={{ height: '44px', minHeight: '44px', lineHeight: 1, padding: '0 22px', fontSize: '0.92rem', cursor: 'pointer', boxSizing: 'border-box' }}
              >
                <span>{t('और ३ वीडियो देखें', 'Load 3 More Videos')}</span>
                <ChevronRightIcon size={16} color="var(--white)" />
              </button>
            )}

            <Link href="/videos" className="btn-secondary" style={{ height: '44px', minHeight: '44px', lineHeight: 1, padding: '0 22px', fontSize: '0.92rem', boxSizing: 'border-box' }}>
              <span>{t('सभी देखें', 'View All')}</span>
              <ChevronRightIcon size={16} color="var(--maroon)" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. SEVA AND SUPPORT REQUIREMENTS SECTION (Compact Cards)
      ======================================================== */}
      <section style={{ padding: '70px 0', background: 'linear-gradient(180deg, var(--cream) 0%, #FFF5E2 100%)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('पुण्य प्रकल्प', 'Sacred Causes')}
            </span>
            <h2 className="section-title">
              {t('श्री मानस पीठ के सेवा प्रकल्प एवं आवश्यकताएं', 'Seva Initiatives & Support Requirements')}
            </h2>
            <SectionDivider />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {sevaList.map((seva) => {
              const target = Number(seva.target_amount) || 0;
              const raised = Number(seva.raised_amount) || 0;
              const percentage = target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0;

              return (
                <div key={seva.id} className="peeth-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', width: '100%', height: '260px', backgroundColor: '#2B0808' }}>
                    <Image
                      src={seva.image_url || '/images/crowd-katha-1.png'}
                      alt={seva.title_hi}
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: 'var(--maroon-dark)',
                      color: 'var(--gold-light)',
                      border: '1px solid var(--gold)',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontSize: '0.72rem',
                      fontWeight: 700
                    }}>
                      {seva.category}
                    </div>
                  </div>

                  <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', color: 'var(--maroon)', marginBottom: '6px', lineHeight: '1.4' }}>
                        {lang === 'en' && seva.title_en ? seva.title_en : seva.title_hi}
                      </h3>
                      <p style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-muted)',
                        lineHeight: '1.6',
                        marginBottom: '14px',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {lang === 'en' && seva.description_en ? seva.description_en : seva.description_hi}
                      </p>

                      {target > 0 && (
                        <div style={{ marginBottom: '14px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px', fontWeight: 600 }}>
                            <span style={{ color: 'var(--maroon)' }}>{t('सहयोग प्राप्त:', 'Raised:')} ₹{raised.toLocaleString('en-IN')}</span>
                            <span style={{ color: 'var(--text-muted)' }}>{percentage}%</span>
                          </div>
                          <div style={{ width: '100%', height: '7px', background: '#E0D8CE', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${percentage}%`, height: '100%', background: 'linear-gradient(90deg, var(--saffron), var(--gold))', borderRadius: '4px' }} />
                          </div>
                        </div>
                      )}
                    </div>

                    <Link href="/donate" className="btn-primary" style={{ width: '100%', padding: '9px', fontSize: '0.88rem' }}>
                      <HeartHandshakeIcon size={15} color="var(--white)" />
                      <span>{t('इस सेवा में सहयोग करें', 'Contribute to this Seva')}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link href="/seva" className="btn-secondary" style={{ padding: '9px 20px', fontSize: '0.9rem' }}>
              <span>{t('सभी सेवा आवश्यकताएं एवं स्वयंसेवक फॉर्म देखें', 'View All Seva & Volunteer Form')}</span>
              <ChevronRightIcon size={16} color="var(--maroon)" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          9. DONATION SECTION (Bank, UPI, QR Code)
      ======================================================== */}
      <section style={{
        padding: '75px 0',
        background: 'linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%)',
        color: 'var(--cream)',
        borderTop: '3px solid var(--gold)',
        borderBottom: '3px solid var(--gold)'
      }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle" style={{ color: 'var(--gold)' }}>
              <LotusIcon size={16} color="var(--gold)" />
              {t('पावन दान एवं समर्पण', 'Sacred Contribution')}
            </span>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>
              {t('आश्रम सेवा प्रकल्पों में अपना पावन सहयोग अर्पित करें', 'Support Shri Manas Peeth Noble Initiatives')}
            </h2>
            <SectionDivider color="var(--gold)" />
            <p style={{ maxWidth: '640px', margin: '0 auto', color: 'rgba(255, 248, 233, 0.85)' }}>
              {t(
                'गौ सेवा, नित्य अन्नदान, वेद गुरुकुल एवं साधु-संत सेवा में समर्पित आपका एक-एक अंश सनातन धर्म के संवर्धन में सहायक है।',
                'Your generous contribution directly fuels Gau Seva, free food distribution, Vedic students, and care for saintly ascetics.'
              )}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            {/* Bank Details Card */}
            <div style={{
              background: '#FFFDF7',
              color: 'var(--text-main)',
              borderRadius: 'var(--radius-lg)',
              padding: '30px',
              border: '2px solid var(--gold)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <BankIcon size={24} color="var(--maroon)" />
                <h3 style={{ fontSize: '1.3rem', color: 'var(--maroon)', margin: 0 }}>
                  {t('बैंक खाता विवरण (Direct Bank Transfer)', 'Bank Account Details')}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ECE6DE', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t('खाता धारक का नाम:', 'Account Name:')}</span>
                  <span style={{ fontWeight: 700, color: 'var(--maroon)' }}>{donationData?.account_name || 'श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ECE6DE', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t('बैंक का नाम:', 'Bank Name:')}</span>
                  <span style={{ fontWeight: 600 }}>{donationData?.bank_name || 'State Bank of India'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ECE6DE', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t('खाता संख्या (A/C No):', 'Account No:')}</span>
                  <span style={{ fontWeight: 700, color: 'var(--saffron-dark)', letterSpacing: '1px' }}>{donationData?.account_number || '394857201948'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ECE6DE', paddingBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t('IFSC कोड:', 'IFSC Code:')}</span>
                  <span style={{ fontWeight: 700 }}>{donationData?.ifsc_code || 'SBIN0001234'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t('शाखा (Branch):', 'Branch:')}</span>
                  <span>{donationData?.branch_name || 'Khajuritaal, Maihar (M.P.)'}</span>
                </div>
              </div>

              <div style={{ marginTop: '20px', padding: '12px', background: 'var(--gold-light)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--brown)' }}>
                {t(
                  'RTGS / NEFT / IMPS द्वारा सीधे खाते में राशि स्थानांतरित की जा सकती है।',
                  'Direct transfers can be made via RTGS, NEFT, or IMPS.'
                )}
              </div>
            </div>

            {/* UPI & QR Code Card */}
            <div style={{
              background: '#FFFDF7',
              color: 'var(--text-main)',
              borderRadius: 'var(--radius-lg)',
              padding: '30px',
              border: '2px solid var(--gold)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              textAlign: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '16px' }}>
                <QrCodeIcon size={24} color="var(--maroon)" />
                <h3 style={{ fontSize: '1.3rem', color: 'var(--maroon)', margin: 0 }}>
                  {t('UPI QR कोड (Google Pay / PhonePe / Paytm)', 'UPI QR Code')}
                </h3>
              </div>

              <div style={{
                display: 'inline-block',
                padding: '14px',
                background: '#FFFFFF',
                border: '2.5px solid var(--gold)',
                borderRadius: '14px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                marginBottom: '16px'
              }}>
                <div style={{ position: 'relative', width: 'min(240px, 68vw)', height: 'min(240px, 68vw)', margin: '0 auto' }}>
                  <Image
                    src={donationData?.qr_code_url || '/uploads/images/donation-phonepe-qr.png'}
                    alt="श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट PhonePe UPI QR कोड (9584303150)"
                    fill
                    unoptimized
                    style={{ objectFit: 'contain', imageRendering: 'crisp-edges' }}
                  />
                </div>
                <div style={{ marginTop: '8px', fontSize: '1.05rem', fontWeight: 800, color: '#111111', letterSpacing: '1px' }}>
                  {donationData?.upi_id || '9584303150'}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{t('आधिकारिक PhonePe / UPI नंबर:', 'Official PhonePe / UPI Number:')}</div>
                <span style={{
                  background: 'var(--gold-light)',
                  color: 'var(--maroon)',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  border: '1px solid var(--gold)',
                  display: 'inline-block'
                }}>
                  {donationData?.upi_id || '9584303150'}
                </span>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '360px', margin: '0 auto' }}>
                {t(
                  'दान एवं गौ सेवा रसीद हेतु 9691290133, 9981396782, 9617537440 या 8878101990 पर संपर्क करें।',
                  'For donation / Gaushala Seva receipt, contact: 9691290133, 9981396782, 9617537440 or 8878101990.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          10. CONTACT & LOCATION SECTION
      ======================================================== */}
      <section style={{ padding: '75px 0', background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('संपर्क सूत्र', 'Get In Touch')}
            </span>
            <h2 className="section-title">
              {t('श्री मानस पीठ आश्रम से संपर्क करें', 'Contact Shri Manas Peeth Ashram')}
            </h2>
            <SectionDivider />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px'
          }}>
            {/* Contact Info Box */}
            <div style={{
              background: 'var(--cream)',
              padding: '30px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)'
            }}>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--maroon)', marginBottom: '16px' }}>
                {t('आश्रम संपर्क विवरण', 'Ashram Contact Information')}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '0.95rem' }}>
                <div style={{ display: 'flex', gap: '14px' }}>
                  <MapPinIcon size={22} color="var(--saffron)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <b style={{ display: 'block', color: 'var(--maroon)', marginBottom: '4px' }}>{t('पावन आश्रम पता:', 'Ashram Address:')}</b>
                    <span>{settings?.address_hi || 'श्री मानस पीठ, खजुरीताल, जिला मैहर (मध्य प्रदेश) – 485775, भारत'}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <PhoneIcon size={22} color="var(--saffron)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <b style={{ display: 'block', color: 'var(--maroon)', marginBottom: '4px' }}>{t('दूरभाष एवं कार्यालय सम्पर्क सूत्र:', 'Phone & Office Contacts:')}</b>
                    <a href="tel:9691290133" style={{ display: 'block', color: 'inherit' }}>+91 96912 90133 ({t('सूरज पाण्डेय', 'Suraj Pandey')})</a>
                    <a href="https://wa.me/919981396782" target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: '#1B5E20', fontWeight: 600 }}>+91 99813 96782 ({t('आश्रम व्हाट्सएप नं.', 'Ashram WhatsApp')})</a>
                    <a href="tel:9617537440" style={{ display: 'block', color: 'inherit' }}>+91 96175 37440 ({t('पुरुषोत्तम शर्मा', 'Purushottam Sharma')})</a>
                    <a href="tel:8319957027" style={{ display: 'block', color: 'inherit' }}>+91 83199 57027 ({t('राजकुमार सोनी', 'Rajkumar Soni')})</a>
                    <a href="tel:8269185669" style={{ display: 'block', color: 'inherit' }}>+91 82691 85669 ({t('दिव्य प्रकाश शर्मा', 'Divya Prakash Sharma')})</a>
                    <a href="tel:8878101990" style={{ display: 'block', color: 'inherit' }}>+91 88781 01990 ({t('शिवम सिंह चौहान', 'Shivam Singh Chauhan')})</a>
                    <a href="tel:9098973528" style={{ display: 'block', color: 'inherit' }}>+91 90989 73528 ({t('बृजेश शुक्ला', 'Brijesh Shukla')})</a>
                    <a href="tel:6263807603" style={{ display: 'block', color: 'inherit' }}>+91 62638 07603 ({t('बालकृष्ण तिवारी', 'Balkrishna Tiwari')})</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <EmailIcon size={22} color="var(--saffron)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <b style={{ display: 'block', color: 'var(--maroon)', marginBottom: '4px' }}>{t('ईमेल (Email ID):', 'Email ID:')}</b>
                    <a href="mailto:jagadgurushriramanandacharya@gmail.com" style={{ color: 'inherit' }}>
                      jagadgurushriramanandacharya@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div style={{
              background: 'var(--white)',
              padding: '30px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-gold)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--maroon)', marginBottom: '16px' }}>
                {t('हमें संदेश भेजें', 'Send Us a Message')}
              </h3>

              {contactStatus.message && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginBottom: '16px',
                  fontSize: '0.9rem',
                  background: contactStatus.success ? '#E8F5E9' : '#FFEBEE',
                  color: contactStatus.success ? '#2E7D32' : '#C62828',
                  border: `1px solid ${contactStatus.success ? '#A5D6A7' : '#EF9A9A'}`
                }}>
                  {contactStatus.message}
                </div>
              )}

              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <input
                    type="text"
                    required
                    placeholder={t('आपका शुभ नाम *', 'Your Full Name *')}
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid #D6CEBE',
                      fontSize: '0.95rem'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input
                    type="tel"
                    required
                    placeholder={t('मोबाइल नंबर *', 'Mobile Number *')}
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid #D6CEBE',
                      fontSize: '0.95rem'
                    }}
                  />
                  <input
                    type="email"
                    required
                    placeholder={t('ईमेल आईडी *', 'Email ID *')}
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid #D6CEBE',
                      fontSize: '0.95rem'
                    }}
                  />
                </div>

                <div>
                  <textarea
                    rows={4}
                    required
                    placeholder={t('आपका संदेश / कथा आयोजन का निवेदन *', 'Your message or katha invitation inquiry *')}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid #D6CEBE',
                      fontSize: '0.95rem'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactStatus.loading}
                  className="btn-primary"
                  style={{ alignSelf: 'flex-start', padding: '12px 28px' }}
                >
                  <span>{contactStatus.loading ? t('भेजा जा रहा है...', 'Sending...') : t('संदेश प्रेषित करें', 'Send Message')}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
