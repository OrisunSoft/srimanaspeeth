'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';
import { gitaAudioCards } from '../data/bhagavadGitaData';
import {
  LotusIcon,
  OmIcon,
  HeadphonesIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  SearchIcon,
  CloseIcon,
  VolumeIcon,
  ArrowRightIcon
} from './Icons';
import SectionDivider from './SectionDivider';

function formatSeconds(secs) {
  if (isNaN(secs) || secs === Infinity || secs === undefined || secs === null) return '00:00';
  const totalSecs = Math.floor(secs);
  const minutes = Math.floor(totalSecs / 60);
  const seconds = totalSecs % 60;
  return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export default function BhagavadGitaSection({ showFullPageLink = true }) {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllAudios, setShowAllAudios] = useState(!showFullPageLink);
  
  // Active playing audio state
  const [activeCardId, setActiveCardId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Single Master Audio Ref ensures strict single-audio playback
  const audioRef = useRef(null);

  // Initialize or handle master audio
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      setActiveCardId(null);
    };

    const onError = (e) => {
      console.error('Audio playback error:', e);
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.src = '';
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, []);

  // START / PLAY function (stops previous audio completely if other starts)
  const handlePlayCard = (card) => {
    if (!card.audio_url) return;
    const audio = audioRef.current;
    if (!audio) return;

    // If clicking the current active card
    if (activeCardId === card.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play().then(() => {
          setIsPlaying(true);
        }).catch(err => {
          console.error('Audio play failed:', err);
        });
      }
      return;
    }

    // IF OTHER START THEN PREVIOUS STOP
    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
    setDuration(0);

    // Switch to new card and start playing
    audio.src = card.audio_url;
    audio.load();
    setActiveCardId(card.id);
    
    audio.play().then(() => {
      setIsPlaying(true);
    }).catch(err => {
      console.error('Audio play error:', err);
      setIsPlaying(false);
    });
  };

  // STOP function (stops completely, resets to 00:00)
  const handleStopCard = (cardId) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (activeCardId === cardId) {
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
      setActiveCardId(null);
    }
  };

  // Global stop
  const handleGlobalStop = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveCardId(null);
  };

  // Seek / Scrub bar handler
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Filter cards
  const filteredCards = gitaAudioCards.filter(card => {
    if (activeFilter === 'intro_epilogue') {
      if (card.type !== 'prakashan' && card.type !== 'upasamhar') return false;
    } else if (activeFilter === 'karma') {
      if (!card.chapter_no || card.chapter_no < 1 || card.chapter_no > 6) return false;
    } else if (activeFilter === 'bhakti') {
      if (!card.chapter_no || card.chapter_no < 7 || card.chapter_no > 12) return false;
    } else if (activeFilter === 'jnana') {
      if (!card.chapter_no || card.chapter_no < 13 || card.chapter_no > 18) return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchSanskrit = card.title_sanskrit?.toLowerCase().includes(q);
      const matchHi = card.title_hi?.toLowerCase().includes(q);
      const matchEn = card.title_en?.toLowerCase().includes(q);
      const matchVerse = card.key_verse?.toLowerCase().includes(q);
      const matchSummary = card.summary_hi?.toLowerCase().includes(q) || card.summary_en?.toLowerCase().includes(q);
      return matchSanskrit || matchHi || matchEn || matchVerse || matchSummary;
    }

    return true;
  });

  const activeCard = gitaAudioCards.find(c => c.id === activeCardId);

  return (
    <section id="bhagavad-gita-section" style={{ padding: '70px 0', background: 'var(--white)' }}>
      <div className="container">
        
        {/* ========================================================
            SECTION TITLE & HEADER (Audio Only)
        ======================================================== */}
        <div className="section-header" style={{ marginBottom: '35px' }}>
          <span className="section-subtitle">
            <HeadphonesIcon size={16} color="var(--saffron)" />
            {t('सनातन ज्ञान अमृत • सम्पूर्ण २० भाग ऑडियो', 'Eternal Spiritual Wisdom • 20 Audio Discourses')}
          </span>
          <h2 className="section-title">
            {t('श्रीमद्भगवद्गीता ऑडियो सत्संग', 'Shrimad Bhagavad Gita Audio Discourses')}
          </h2>
          <SectionDivider />
          <p style={{
            maxWidth: '820px',
            margin: '0 auto',
            color: 'var(--brown-light)',
            fontSize: '1.05rem',
            lineHeight: '1.8'
          }}>
            {t(
              'भगवान् श्री कृष्ण द्वारा कुरुक्षेत्र के धर्मयुद्ध में अर्जुन को दिए गए दिव्य उपदेशों का सम्पूर्ण २० भागों में पावन ऑडियो सत्संग (प्रकाशन, १८ अध्याय एवं उपसंहार)। अपनी सुविधा से किसी भी अध्याय का चयन कर प्रारम्भ (Start/Play) या बन्द (Stop) करें।',
              'Divine discourse by Lord Shri Krishna to Arjuna at Kurukshetra, presented in 20 complete audio sections (Preface, 18 Chapters & Epilogue). Select any chapter to Start, Pause, or Stop at your convenience.'
            )}
          </p>
        </div>

        {/* ========================================================
            FEATURED BHAGAVAD GITA AUDIOBOOK CARD (Image 1 Cover)
        ======================================================== */}
        <div 
          className="peeth-card"
          style={{
            background: 'linear-gradient(135deg, #FFFDF9 0%, #FFF5E5 100%)',
            border: '2px solid var(--gold)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            marginBottom: '36px',
            boxShadow: '0 8px 30px rgba(73, 16, 16, 0.12)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            alignItems: 'center'
          }}
        >
          {/* Left: Book Cover Image with Divine Frame */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div 
              style={{
                position: 'relative',
                width: '180px',
                height: '265px',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 8px 25px rgba(0,0,0,0.25)',
                border: '2.5px solid var(--gold)',
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
              }}
              onClick={() => {
                setShowAllAudios(true);
                handlePlayCard(gitaAudioCards[0]);
              }}
              title={t('क्लिक कर सम्पूर्ण ऑडियो सुनें', 'Click to Listen All Audios')}
            >
              <Image
                src="/images/gita-audiobook-cover.jpg"
                alt="श्रीमद्भगवद्गीता ऑडियोबुक"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '16px',
                color: 'var(--white)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                  }}>
                    <PlayIcon size={18} color="var(--maroon-dark)" />
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--gold-light)' }}>
                    {t('क्लिक कर ऑडियो सुनें', 'Click to Listen Audio')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Audiobook Details & Expand CTA */}
          <div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <span className="peeth-badge badge-maroon" style={{ fontSize: '0.82rem' }}>
                <LotusIcon size={13} color="var(--gold)" />
                {t('पावन ऑडियोबुक संग्रह', 'Divine Audiobook Collection')}
              </span>
              <span className="peeth-badge badge-gold" style={{ fontSize: '0.82rem' }}>
                <HeadphonesIcon size={13} color="var(--maroon)" />
                {t('२० सम्पूर्ण भाग (१८ अध्याय)', '20 Parts (18 Chapters)')}
              </span>
            </div>

            <h3 style={{ fontSize: '1.9rem', color: 'var(--maroon)', marginBottom: '10px', lineHeight: '1.3' }}>
              {t('श्रीमद्भगवद्गीता सम्पूर्ण ऑडियोबुक', 'Shrimad Bhagavad Gita Complete Audiobook')}
            </h3>

            <p style={{ fontSize: '0.96rem', color: 'var(--brown)', lineHeight: '1.7', marginBottom: '20px' }}>
              {t(
                'भगवान् श्री कृष्ण द्वारा अर्जुन को कुरुक्षेत्र के पावन रणक्षेत्र में दिया गया आत्मज्ञान और निष्काम कर्मयोग का दिव्य सार्वभौमिक अमृत-उपदेश। प्राक्कथन, सम्पूर्ण १८ अध्याय एवं उपसंहार के पावन ऑडियो का लाभ लें।',
                'The eternal divine teachings of self-realization and Nishkama Karma Yoga by Lord Shri Krishna to Arjuna at Kurukshetra. Listen to all 20 divine audio chapters including Preface, Chapters 1-18, and Epilogue.'
              )}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '24px' }}>
              <div style={{ background: 'var(--white)', padding: '10px 14px', borderRadius: '6px', border: '1px solid #ECE3D4', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(217, 165, 46, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <OmIcon size={16} color="var(--maroon)" />
                </div>
                <span style={{ fontSize: '0.86rem', color: 'var(--brown)', fontWeight: 600 }}>
                  {t('कर्म, भक्ति एवं ज्ञान योग', 'Karma, Bhakti & Jnana Yoga')}
                </span>
              </div>

              <div style={{ background: 'var(--white)', padding: '10px 14px', borderRadius: '6px', border: '1px solid #ECE3D4', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(217, 165, 46, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <VolumeIcon size={16} color="var(--maroon)" />
                </div>
                <span style={{ fontSize: '0.86rem', color: 'var(--brown)', fontWeight: 600 }}>
                  {t('स्पष्ट एवं शुद्ध उच्चारण', 'Pristine Pure Audio')}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => setShowAllAudios(!showAllAudios)}
                className="btn-primary"
                style={{ height: '44px', minHeight: '44px', lineHeight: 1, padding: '0 22px', fontSize: '0.95rem', cursor: 'pointer', boxSizing: 'border-box' }}
              >
                <HeadphonesIcon size={18} color="var(--white)" />
                <span>
                  {showAllAudios
                    ? t('ऑडियो सूची समेटें (Hide Audios)', 'Collapse Audio List')
                    : t('सभी २० अध्याय ऑडियो खोलें (Listen All Audios)', 'Listen All 20 Audios')}
                </span>
              </button>

              <Link
                href="/bhagwat-gita"
                className="btn-secondary"
                style={{ height: '44px', minHeight: '44px', lineHeight: 1, padding: '0 20px', fontSize: '0.92rem', boxSizing: 'border-box' }}
              >
                <span>{t('गीता पृष्ठ पर जाएं', 'Go to Gita Page')}</span>
                <ArrowRightIcon size={16} color="var(--maroon)" />
              </Link>
            </div>
          </div>
        </div>

        {/* ========================================================
            20 AUDIO CHAPTER CARDS (Expandable on Homepage, Always on Gita Page)
        ======================================================== */}
        {showAllAudios && (
          <div id="all-audio-list" style={{ animation: 'fadeIn 0.3s ease' }}>
            {/* AUDIO FILTER & SEARCH BAR */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '28px',
              borderBottom: '2px solid var(--border-gold)',
              paddingBottom: '18px'
            }}>
          {/* Chapter Category Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { key: 'all', hi: 'सम्पूर्ण २० भाग', en: 'All 20 Parts' },
              { key: 'intro_epilogue', hi: 'प्रकाशन व उपसंहार', en: 'Preface & Epilogue' },
              { key: 'karma', hi: 'अध्याय १-६ (कर्म)', en: 'Ch 1-6 (Karma)' },
              { key: 'bhakti', hi: 'अध्याय ७-१२ (भक्ति)', en: 'Ch 7-12 (Bhakti)' },
              { key: 'jnana', hi: 'अध्याय १३-१८ (ज्ञान)', en: 'Ch 13-18 (Jnana)' }
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid var(--gold)',
                  background: activeFilter === f.key ? 'var(--maroon)' : 'rgba(255, 255, 255, 0.9)',
                  color: activeFilter === f.key ? 'var(--gold-light)' : 'var(--maroon)',
                  transition: 'all 0.2s ease',
                  boxShadow: activeFilter === f.key ? '0 2px 8px rgba(74, 14, 14, 0.2)' : 'none'
                }}
              >
                {t(f.hi, f.en)}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div style={{
            minWidth: '240px',
            maxWidth: '360px',
            position: 'relative'
          }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('अध्याय, श्लोक या विषय खोजें...', 'Search chapter or verse...')}
              style={{
                width: '100%',
                padding: '8px 14px 8px 38px',
                borderRadius: '24px',
                border: '1.5px solid var(--border-gold)',
                fontSize: '0.88rem',
                outline: 'none',
                background: '#FFFDF7'
              }}
            />
            <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
              <SearchIcon size={16} color="var(--gold-dark)" />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--brown-light)'
                }}
              >
                <CloseIcon size={14} />
              </button>
            )}
          </div>
        </div>

        {/* ========================================================
            20 AUDIO CARDS GRID
        ======================================================== */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {filteredCards.map((card) => {
            const isCardActive = activeCardId === card.id;
            const isCardPlaying = isCardActive && isPlaying;
            const cardCurrentTime = isCardActive ? currentTime : 0;
            const cardDuration = isCardActive && duration ? duration : 0;
            const progressPercent = cardDuration > 0 ? (cardCurrentTime / cardDuration) * 100 : 0;

            return (
              <div
                key={card.id}
                className="peeth-card"
                style={{
                  background: '#FFFFFF',
                  borderRadius: '12px',
                  border: isCardActive ? '2px solid var(--gold)' : '1px solid var(--border-gold)',
                  boxShadow: isCardActive ? '0 10px 28px rgba(217, 165, 46, 0.3)' : 'var(--shadow-sm)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Card Header Top Bar */}
                <div style={{
                  background: isCardActive
                    ? 'linear-gradient(135deg, #7A1717 0%, #A02626 100%)'
                    : card.type === 'prakashan' || card.type === 'upasamhar'
                    ? 'linear-gradient(135deg, #3A0A0A 0%, #5B1414 100%)'
                    : 'linear-gradient(135deg, #4A0E0E 0%, #701A1A 100%)',
                  padding: '14px 18px',
                  color: 'var(--white)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      background: 'var(--gold)',
                      color: 'var(--maroon-dark)',
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.85rem',
                      fontWeight: 700
                    }}>
                      {card.cardNumber}
                    </span>
                    <span style={{ fontSize: '0.88rem', color: 'var(--gold-light)', fontWeight: 600 }}>
                      {card.type === 'prakashan'
                        ? t('प्रकाशन एवं भूमिका', 'Preface')
                        : card.type === 'upasamhar'
                        ? t('उपसंहार एवं सूची', 'Epilogue')
                        : `${t('अध्याय', 'Chapter')} ${card.chapter_no}`}
                    </span>
                  </div>

                  <span style={{
                    fontSize: '0.78rem',
                    background: 'rgba(255, 255, 255, 0.15)',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    color: 'var(--gold-light)'
                  }}>
                    {card.shlokas_count}
                  </span>
                </div>

                {/* Card Body */}
                <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h4 style={{
                    color: 'var(--maroon)',
                    fontSize: '1.08rem',
                    marginBottom: '4px',
                    lineHeight: '1.35'
                  }}>
                    {t(card.title_hi, card.title_en)}
                  </h4>

                  <div style={{
                    fontSize: '0.8rem',
                    color: 'var(--saffron-dark)',
                    marginBottom: '10px',
                    fontWeight: 600
                  }}>
                    {card.title_sanskrit}
                  </div>

                  {/* Key Shloka Quote */}
                  <div style={{
                    background: 'var(--cream)',
                    borderLeft: '3px solid var(--gold)',
                    padding: '8px 10px',
                    borderRadius: '0 6px 6px 0',
                    marginBottom: '10px',
                    fontSize: '0.82rem',
                    fontStyle: 'italic',
                    color: 'var(--maroon-dark)',
                    lineHeight: '1.5'
                  }}>
                    {card.key_verse}
                  </div>

                  {/* Summary */}
                  <p style={{
                    fontSize: '0.84rem',
                    color: 'var(--brown)',
                    lineHeight: '1.5',
                    marginBottom: '12px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {t(card.summary_hi, card.summary_en)}
                  </p>

                  {/* Audio Player Controls Box */}
                  <div style={{
                    background: isCardActive ? '#FFF8E7' : '#FFFDF9',
                    border: isCardActive ? '1.5px solid var(--gold)' : '1px solid var(--border-gold)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    marginTop: 'auto'
                  }}>
                    {/* Top status & timing row */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.78rem',
                      color: 'var(--brown-light)',
                      marginBottom: '8px'
                    }}>
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: isCardPlaying ? 'var(--saffron-dark)' : 'var(--brown)',
                        fontWeight: isCardPlaying ? 700 : 500
                      }}>
                        <VolumeIcon size={13} color={isCardPlaying ? 'var(--saffron-dark)' : 'var(--gold-dark)'} />
                        {isCardPlaying
                          ? t('ऑडियो चल रहा है...', 'Playing audio...')
                          : isCardActive
                          ? t('ऑडियो रुका हुआ है', 'Paused')
                          : t('ऑडियो तैयार', 'Ready to listen')}
                      </span>
                      
                      <span style={{ fontFamily: 'monospace', fontWeight: 600, color: 'var(--maroon)' }}>
                        {isCardActive && cardDuration > 0
                          ? `${formatSeconds(cardCurrentTime)} / ${formatSeconds(cardDuration)}`
                          : card.duration}
                      </span>
                    </div>

                    {/* Scrubber track */}
                    {isCardActive && cardDuration > 0 ? (
                      <div style={{ marginBottom: '10px' }}>
                        <input
                          type="range"
                          min="0"
                          max={cardDuration}
                          step="0.1"
                          value={cardCurrentTime}
                          onChange={handleSeek}
                          style={{
                            width: '100%',
                            accentColor: 'var(--gold)',
                            cursor: 'pointer'
                          }}
                        />
                      </div>
                    ) : (
                      <div style={{
                        width: '100%',
                        height: '5px',
                        backgroundColor: '#EAE2D5',
                        borderRadius: '3px',
                        overflow: 'hidden',
                        marginBottom: '10px'
                      }}>
                        <div style={{
                          width: `${progressPercent}%`,
                          height: '100%',
                          backgroundColor: 'var(--gold)',
                          transition: 'width 0.2s ease'
                        }} />
                      </div>
                    )}

                    {/* Control buttons: START / PAUSE and STOP */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {/* Play / Pause Toggle Button */}
                        <button
                          onClick={() => handlePlayCard(card)}
                          aria-label={isCardPlaying ? "Pause Audio" : "Play Audio"}
                          style={{
                            padding: '7px 16px',
                            borderRadius: '20px',
                            background: isCardPlaying ? 'var(--gold)' : 'var(--maroon)',
                            border: 'none',
                            color: isCardPlaying ? 'var(--maroon-dark)' : 'var(--white)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          {isCardPlaying ? (
                            <>
                              <PauseIcon size={14} color="var(--maroon-dark)" />
                              <span>{t('रोकें (Pause)', 'Pause')}</span>
                            </>
                          ) : (
                            <>
                              <PlayIcon size={14} color="var(--white)" />
                              <span>{t('प्रारम्भ करें (Play)', 'Play Audio')}</span>
                            </>
                          )}
                        </button>

                        {/* STOP Button (resets to 0) */}
                        {isCardActive && (
                          <button
                            onClick={() => handleStopCard(card.id)}
                            aria-label="Stop Audio"
                            title={t('पूर्णतः बन्द करें (Stop)', 'Stop Audio')}
                            style={{
                              padding: '7px 12px',
                              borderRadius: '20px',
                              background: '#E53E3E',
                              border: 'none',
                              color: 'var(--white)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              fontSize: '0.82rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            <StopIcon size={12} color="var(--white)" />
                            <span>{t('बन्द करें (Stop)', 'Stop')}</span>
                          </button>
                        )}
                      </div>

                      {/* File Size / Duration Indicator */}
                      <span style={{ fontSize: '0.74rem', color: 'var(--brown-light)' }}>
                        {card.file_size}
                      </span>
                    </div>

                    {/* Devotee Info Badge */}
                    <div style={{
                      marginTop: '10px',
                      paddingTop: '8px',
                      borderTop: '1px dashed #EDE5D8',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.74rem',
                      color: 'var(--brown-light)'
                    }}>
                      <span>{t('वक्ता:', 'Speaker:')} {t(card.speaker_hi, card.speaker_en)}</span>
                      <span style={{
                        background: 'rgba(217, 165, 46, 0.15)',
                        color: 'var(--maroon)',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontWeight: 600
                      }}>
                        {card.pages}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCards.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            background: 'var(--cream)',
            borderRadius: '8px',
            border: '1px solid var(--border-gold)',
            marginTop: '20px'
          }}>
            <p style={{ color: 'var(--maroon)', fontSize: '1.05rem', margin: 0 }}>
              {t('कोई अध्याय या भाग प्राप्त नहीं हुआ। कृपया अन्य शब्द खोजें।', 'No chapter or section matched your search. Please try another query.')}
            </p>
          </div>
        )}
          </div>
        )}

        {/* Dedicated Bhagavad Gita Page Link */}
        {showFullPageLink && (
          <div style={{
            textAlign: 'center',
            marginTop: '45px',
            padding: '24px',
            background: 'linear-gradient(135deg, #FFF9ED 0%, #FFF3DC 100%)',
            borderRadius: '12px',
            border: '1px solid var(--border-gold)'
          }}>
            <p style={{
              fontSize: '1.05rem',
              color: 'var(--maroon)',
              marginBottom: '14px',
              fontWeight: 600
            }}>
              {t(
                '॥ यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः । तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥',
                'Wherever there is Krishna, the Lord of Yoga, and Arjuna, the supreme archer, there will certainly be victory, fortune, and righteousness.'
              )}
            </p>
            <Link
              href="/bhagwat-gita"
              className="btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                fontSize: '1rem',
                textDecoration: 'none'
              }}
            >
              <HeadphonesIcon size={18} color="var(--white)" />
              <span>{t('सम्पूर्ण श्रीमद्भगवद्गीता ऑडियो पृष्ठ पर जाएँ', 'Visit Complete Bhagavad Gita Audio Page')}</span>
            </Link>
          </div>
        )}

      </div>

      {/* ========================================================
          FLOATING STICKY ACTIVE AUDIO BAR (When Playing)
      ======================================================== */}
      {activeCard && (
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 99,
          background: 'linear-gradient(180deg, #3A0A0A 0%, #200404 100%)',
          borderTop: '3px solid var(--gold)',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.4)',
          padding: '12px 0',
          color: 'var(--white)',
          animation: 'slideUp 0.3s ease'
        }}>
          <div className="container" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            {/* Left: Active Track Details */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '220px' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'var(--gold)',
                color: 'var(--maroon)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <HeadphonesIcon size={20} color="var(--maroon)" />
              </div>
              <div>
                <div style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--gold-light)' }}>
                  {t(activeCard.title_hi, activeCard.title_en)}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>
                  {activeCard.title_sanskrit}
                </div>
              </div>
            </div>

            {/* Middle: Controls & Scrub Bar */}
            <div style={{
              flex: 1,
              maxWidth: '560px',
              minWidth: '260px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
                {/* Play / Pause */}
                <button
                  onClick={() => handlePlayCard(activeCard)}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'var(--gold)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
                  }}
                >
                  {isPlaying ? (
                    <PauseIcon size={18} color="var(--maroon-dark)" />
                  ) : (
                    <PlayIcon size={18} color="var(--maroon-dark)" />
                  )}
                </button>

                {/* Stop button */}
                <button
                  onClick={handleGlobalStop}
                  aria-label="Stop playback"
                  title="Stop"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#E53E3E',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <StopIcon size={14} color="#FFFFFF" />
                </button>

                {/* Time Display */}
                <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'var(--gold-light)', minWidth: '95px' }}>
                  {formatSeconds(currentTime)} / {duration > 0 ? formatSeconds(duration) : activeCard.duration}
                </span>
              </div>

              {/* Progress Slider */}
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                style={{
                  width: '100%',
                  accentColor: 'var(--gold)',
                  cursor: 'pointer',
                  height: '4px'
                }}
              />
            </div>

            {/* Right: Close Bar */}
            <div>
              <button
                onClick={handleGlobalStop}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'var(--gold-light)',
                  padding: '6px 12px',
                  borderRadius: '16px',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <CloseIcon size={14} color="var(--gold-light)" />
                <span>{t('बन्द करें', 'Close')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
