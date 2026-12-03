'use client';
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../components/LanguageContext';
import VideoPlayerGallery from '../../components/VideoPlayerGallery';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, YoutubeIcon } from '../../components/Icons';

import { staticVideos } from '../../data/staticVideos';

export default function VideosPage() {
  const { lang, t } = useLanguage();
  const videos = staticVideos;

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
            {t('सत्संग एवं दिव्य प्रवचन', 'Sacred Discourses')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('सत्संग वीडियो संग्रह', 'Satsang Video Collection')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t(
              'आधिकारिक यूट्यूब चैनल @shrimanaspeeth से परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के पावन अमृत प्रवचन',
              'Official discourses from YouTube channel @shrimanaspeeth by Param Pujya Jagadguru Shri Ramanandacharya Swami Shri Ramlalacharya Ji Maharaj'
            )}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px' }}>
        {/* Channel Banner Callout */}
        <div style={{
          background: 'var(--white)',
          padding: '20px 28px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-gold)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '40px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#FF0000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <YoutubeIcon size={24} color="#FFF" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--maroon)', margin: 0 }}>
                Shri Manas Peeth Official YouTube
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                {t('नित्य नए धार्मिक प्रवचन एवं कथा उत्सवों के सीधे प्रसारण हेतु सब्सक्राइब करें', 'Subscribe for regular discourses and live katha broadcasts')}
              </p>
            </div>
          </div>

          <a
            href="https://www.youtube.com/@shrimanaspeeth?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ background: '#CC0000', borderColor: '#FF4444', padding: '10px 22px' }}
          >
            <YoutubeIcon size={18} color="#FFF" />
            <span>{t('चैनल सब्सक्राइब करें', 'Subscribe Channel')}</span>
          </a>
        </div>

        {/* Video Gallery with Single-Player Control */}
        <VideoPlayerGallery videos={videos} />
      </div>
    </div>
  );
}
