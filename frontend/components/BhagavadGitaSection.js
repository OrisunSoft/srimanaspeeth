'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';
import { gitaAudioCards } from '../data/bhagavadGitaData';
import {
  LotusIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from './Icons';
import SectionDivider from './SectionDivider';

function formatSeconds(secs) {
  if (isNaN(secs) || secs === Infinity || secs === undefined || secs === null) return '00:00';
  const totalSecs = Math.floor(secs);
  const minutes = Math.floor(totalSecs / 60);
  const seconds = totalSecs % 60;
  return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export default function BhagavadGitaSection() {
  const { lang, t } = useLanguage();
  const [activeCardId, setActiveCardId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);
  const sliderRef = useRef(null);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => setIsPlaying(false);
    const onError = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, []);

  const handleTogglePlay = (card) => {
    const audio = audioRef.current;
    if (!audio || !card?.audio_url) return;

    if (activeCardId === card.id) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
      return;
    }

    // Stop any currently playing audio before starting the new one
    audio.pause();
    audio.currentTime = 0;
    audio.src = card.audio_url;
    audio.load();
    setActiveCardId(card.id);
    setCurrentTime(0);
    setDuration(0);
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  const handleStop = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setActiveCardId(null);
    setCurrentTime(0);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const scrollSlider = (dir) => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const getAdhyayBadge = (card) => {
    if (card.chapter_no) {
      return t(`अध्याय ${card.chapter_no}`, `Adhyay ${card.chapter_no}`);
    }
    return card.id === 1 ? t('प्रक्कथन', 'Preface') : t('उपशम', 'Epilogue');
  };

  const activeCard = gitaAudioCards.find((c) => c.id === activeCardId) || null;

  return (
    <section id="bhagavad-gita" style={{ padding: '64px 0', background: 'linear-gradient(180deg, #FFF8E9 0%, #FFFFFF 100%)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '28px' }}>
          <span className="section-subtitle">
            <LotusIcon size={16} color="var(--saffron)" />
            {t('पावन ग्रंथ', 'Sacred Scripture')}
          </span>
          <h2 className="section-title">
            {t('श्रीमद्भगवद्गीता ऑडियोबुक', 'Shrimad Bhagavad Gita Audiobook')}
          </h2>
          <SectionDivider />
        </div>

        {/* Horizontal Book Cards Slider */}
        <div style={{ position: 'relative' }}>
          {/* Left / Right Scroll Arrows */}
          <button
            type="button"
            onClick={() => scrollSlider(-1)}
            aria-label="Scroll left"
            style={{
              position: 'absolute',
              left: '-12px',
              top: '42%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--white)',
              border: '1.5px solid var(--gold)',
              boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s ease'
            }}
          >
            <ChevronLeftIcon size={18} color="var(--maroon)" />
          </button>

          <button
            type="button"
            onClick={() => scrollSlider(1)}
            aria-label="Scroll right"
            style={{
              position: 'absolute',
              right: '-12px',
              top: '42%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--white)',
              border: '1.5px solid var(--gold)',
              boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s ease'
            }}
          >
            <ChevronRightIcon size={18} color="var(--maroon)" />
          </button>

          <div
            ref={sliderRef}
            style={{
              display: 'flex',
              gap: '18px',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              scrollBehavior: 'smooth',
              padding: '10px 8px 18px',
              scrollbarWidth: 'thin'
            }}
          >
            {gitaAudioCards.map((card) => {
              const isCurrent = activeCardId === card.id;
              const playingThis = isCurrent && isPlaying;
              const adhyayLabel = getAdhyayBadge(card);
              const titleLabel = lang === 'en' ? card.title_en : card.title_hi;

              return (
                <div
                  key={card.id}
                  onClick={() => handleTogglePlay(card)}
                  className="peeth-card"
                  style={{
                    flex: '0 0 195px',
                    scrollSnapAlign: 'start',
                    cursor: 'pointer',
                    background: 'var(--white)',
                    borderRadius: '14px',
                    border: isCurrent ? '2px solid var(--saffron)' : '1.5px solid var(--border-gold)',
                    boxShadow: isCurrent ? '0 10px 26px rgba(232, 117, 22, 0.24)' : '0 4px 14px rgba(73, 53, 37, 0.08)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Full Book Cover (100% visible, no cropping, no top-left badge) */}
                  <div style={{ position: 'relative', width: '100%', height: '245px', backgroundColor: '#240707' }}>
                    <Image
                      src="/images/gita-audiobook-cover.jpg"
                      alt={titleLabel}
                      fill
                      style={{ objectFit: 'contain', padding: '6px' }}
                    />

                    {/* Play / Pause Button on Book */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTogglePlay(card);
                      }}
                      aria-label={playingThis ? 'Pause' : 'Play'}
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        right: '10px',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--saffron) 0%, var(--maroon) 100%)',
                        border: '1.5px solid var(--gold)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.45)'
                      }}
                    >
                      {playingThis ? <PauseIcon size={16} color="var(--white)" /> : <PlayIcon size={16} color="var(--white)" />}
                    </button>
                  </div>

                  {/* Adhyay Tag + Chapter Title */}
                  <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{
                      display: 'inline-block',
                      alignSelf: 'flex-start',
                      background: isCurrent ? 'var(--saffron)' : 'var(--saffron-light)',
                      color: isCurrent ? 'var(--white)' : 'var(--maroon)',
                      border: '1px solid var(--gold)',
                      padding: '2px 9px',
                      borderRadius: '12px',
                      fontSize: '0.73rem',
                      fontWeight: 700
                    }}>
                      {adhyayLabel}
                    </span>

                    <h4 style={{
                      fontSize: '0.88rem',
                      color: 'var(--maroon)',
                      lineHeight: '1.35',
                      margin: 0,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {titleLabel}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Audio Player Bar */}
        {activeCard && (
          <div style={{
            marginTop: '20px',
            background: 'linear-gradient(135deg, #491010 0%, #7A1717 100%)',
            border: '1.5px solid var(--gold)',
            borderRadius: '14px',
            padding: '14px 20px',
            color: 'var(--white)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            boxShadow: '0 8px 24px rgba(73, 16, 16, 0.25)'
          }}>
            <button
              type="button"
              onClick={() => handleTogglePlay(activeCard)}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'var(--saffron)',
                border: '1.5px solid var(--gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              {isPlaying ? <PauseIcon size={18} color="var(--white)" /> : <PlayIcon size={18} color="var(--white)" />}
            </button>

            <div style={{ flex: '1 1 220px', minWidth: 0 }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--gold-light)', fontWeight: 700 }}>
                {getAdhyayBadge(activeCard)}
              </div>
              <div style={{ fontSize: '0.96rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {lang === 'en' ? activeCard.title_en : activeCard.title_hi}
              </div>
              <div
                onClick={handleSeek}
                style={{
                  marginTop: '6px',
                  height: '6px',
                  background: 'rgba(255,255,255,0.25)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  height: '100%',
                  width: duration ? `${Math.min(100, (currentTime / duration) * 100)}%` : '0%',
                  background: 'var(--gold)'
                }} />
              </div>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--gold-light)', fontWeight: 600 }}>
              {formatSeconds(currentTime)} / {formatSeconds(duration)}
            </div>

            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(217, 165, 46, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <StopIcon size={14} color="var(--gold-light)" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
