'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';
import { PlayIcon, YoutubeIcon, LotusIcon, CloseIcon } from './Icons';

export default function VideoPlayerGallery({ videos = [], title, subtitle, showAllButton = false }) {
  const { lang, t } = useLanguage();
  // State for which video is currently playing. ONLY ONE can play at a time.
  const [activePlayingId, setActivePlayingId] = useState(null);

  if (!videos || videos.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
        {t('कोई वीडियो उपलब्ध नहीं है।', 'No videos available.')}
      </div>
    );
  }

  const handlePlayVideo = (videoId) => {
    // When playing a video, setting activePlayingId ensures any other video stops automatically
    setActivePlayingId(videoId);
  };

  const handleStopVideo = () => {
    setActivePlayingId(null);
  };

  const activeVideoObj = videos.find(v => v.video_id === activePlayingId);

  return (
    <div style={{ width: '100%' }}>
      {/* Video Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        {videos.map((video) => {
          const isCurrent = activePlayingId === video.video_id;
          const displayTitle = lang === 'en' && video.title_en ? video.title_en : video.title_hi;

          return (
            <div
              key={video.id || video.video_id}
              className="peeth-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: isCurrent ? '2.5px solid var(--saffron)' : '1px solid var(--border-gold)',
                background: isCurrent ? '#FFFDF8' : 'var(--white)',
                boxShadow: isCurrent ? '0 8px 24px rgba(232, 117, 22, 0.25)' : 'var(--shadow-sm)'
              }}
            >
              {/* Thumbnail or Active Inline Player */}
              {isCurrent ? (
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: '200px',
                  backgroundColor: '#000',
                  overflow: 'hidden'
                }}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.video_id}?autoplay=1&rel=0&modestbranding=1`}
                    title={displayTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none'
                    }}
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStopVideo();
                    }}
                    title={t('वीडियो बंद करें', 'Stop Video')}
                    aria-label="Close Video"
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(58, 10, 10, 0.85)',
                      color: 'var(--white)',
                      border: '1.5px solid var(--gold)',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 20,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.5)'
                    }}
                  >
                    <CloseIcon size={16} color="var(--white)" />
                  </button>
                </div>
              ) : (
                <div 
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '200px',
                    backgroundColor: '#2A1F18',
                    cursor: 'pointer',
                    overflow: 'hidden'
                  }}
                  onClick={() => handlePlayVideo(video.video_id)}
                >
                  <Image
                    src={video.thumbnail_url || `https://i.ytimg.com/vi/${video.video_id}/hqdefault.jpg`}
                    alt={displayTitle}
                    fill
                    style={{ objectFit: 'cover' }}
                  />

                  {/* Dark gradient overlay */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.2s ease'
                  }}>
                    {/* Play Button Icon */}
                    <div style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--saffron) 0%, var(--maroon) 100%)',
                      border: '2px solid var(--gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.45)',
                      transition: 'transform 0.2s ease'
                    }}>
                      <PlayIcon size={24} color="var(--white)" style={{ marginLeft: '3px' }} />
                    </div>
                  </div>

                  {/* YouTube Badge */}
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '10px',
                    background: 'rgba(0,0,0,0.8)',
                    color: '#FFF',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <YoutubeIcon size={14} color="#FF0000" />
                    <span>YouTube</span>
                  </div>
                </div>
              )}

              {/* Video Info */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{
                    fontSize: '1rem',
                    color: isCurrent ? 'var(--maroon-dark)' : 'var(--maroon)',
                    lineHeight: '1.4',
                    marginBottom: '8px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {displayTitle}
                  </h4>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    lineHeight: '1.5'
                  }}>
                    {video.description_hi || t('परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के अमृत प्रवचन', 'Discourse by Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj')}
                  </p>
                </div>

                <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <button
                    onClick={() => handlePlayVideo(video.video_id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: isCurrent ? 'var(--maroon)' : 'var(--saffron)',
                      color: 'var(--white)',
                      padding: '7px 16px',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    <PlayIcon size={14} color="var(--white)" />
                    <span>{isCurrent ? t('चल रहा है', 'Now Playing') : t('वीडियो देखें', 'Play Video')}</span>
                  </button>

                  <a
                    href={`https://www.youtube.com/watch?v=${video.video_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.8rem', color: 'var(--maroon)', textDecoration: 'underline' }}
                  >
                    {t('यूट्यूब पर देखें', 'On YouTube')}
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
