'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { LotusIcon, CloseIcon, ImagesIcon } from '../../components/Icons';

export default function GalleryPage() {
  const { lang, t } = useLanguage();
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/gallery/categories')
      .then(res => res.json())
      .then(data => {
        if (data.success) setCategories(data.data);
      });
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = '/api/gallery/images';
    if (activeCategory !== 'all') {
      url += `?category_id=${activeCategory}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success) setImages(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [activeCategory]);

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
            {t('पावन स्मृतियाँ एवं दर्शन', 'Sacred Visuals')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('कथा एवं गतिविधियाँ फोटो गैलरी', 'Katha & Events Photo Gallery')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t(
              'परम पूज्य जगद्गुरु श्री रामानंदाचार्य स्वामी श्री रामललाचार्य जी महाराज के सानिध्य में आयोजित कथाओं, उत्सवों एवं सेवा प्रकल्पों के वास्तविक छायाचित्र',
              'Authentic photographs from discourses, spiritual gatherings, and humanitarian seva initiatives'
            )}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '40px' }}>
        {/* Category Filters */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '36px'
        }}>
          <button
            onClick={() => setActiveCategory('all')}
            style={{
              padding: '8px 20px',
              borderRadius: '25px',
              fontSize: '0.92rem',
              fontWeight: 600,
              background: activeCategory === 'all' ? 'var(--maroon)' : 'var(--white)',
              color: activeCategory === 'all' ? 'var(--white)' : 'var(--brown)',
              border: activeCategory === 'all' ? '1px solid var(--gold)' : '1px solid var(--border-gold)',
              boxShadow: activeCategory === 'all' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            {t('सभी छायाचित्र (All)', 'All Photos')}
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '8px 20px',
                borderRadius: '25px',
                fontSize: '0.92rem',
                fontWeight: 600,
                background: activeCategory === cat.id ? 'var(--maroon)' : 'var(--white)',
                color: activeCategory === cat.id ? 'var(--white)' : 'var(--brown)',
                border: activeCategory === cat.id ? '1px solid var(--gold)' : '1px solid var(--border-gold)',
                boxShadow: activeCategory === cat.id ? 'var(--shadow-sm)' : 'none'
              }}
            >
              {t(cat.name_hi, cat.name_en)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            {t('तस्वीरें लोड हो रही हैं...', 'Loading photographs...')}
          </div>
        ) : images.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
            {t('इस श्रेणी में कोई छायाचित्र उपलब्ध नहीं है।', 'No images found in this category.')}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '22px'
          }}>
            {images.map((img) => (
              <div
                key={img.id}
                className="gallery-tile"
                style={{ height: '260px' }}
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
                    <h4 style={{
                      fontSize: '1.02rem',
                      fontWeight: 600,
                      color: 'var(--gold-light)',
                      marginBottom: '4px',
                      textShadow: '0 1px 4px rgba(0,0,0,0.85)',
                      lineHeight: '1.3'
                    }}>
                      {lang === 'en' && img.title_en ? img.title_en : img.title_hi}
                    </h4>
                    {img.category_name_hi && (
                      <span style={{
                        fontSize: '0.8rem',
                        color: 'var(--saffron-light)',
                        fontWeight: 600,
                        textShadow: '0 1px 3px rgba(0,0,0,0.8)'
                      }}>
                        {lang === 'en' && img.category_name_en ? img.category_name_en : img.category_name_hi}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.88)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '900px',
              width: '100%',
              background: 'var(--cream)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ position: 'relative', width: '100%', height: '520px', maxHeight: '72vh', backgroundColor: '#1A0C08' }}>
              <Image
                src={lightboxImg.image_url}
                alt={lightboxImg.title_hi}
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>

            <div style={{
              padding: '16px 24px',
              background: 'var(--maroon-dark)',
              color: 'var(--gold-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '2px solid var(--gold)'
            }}>
              <div>
                <h4 style={{ color: 'var(--gold-light)', fontSize: '1.15rem', marginBottom: '4px' }}>
                  {lang === 'en' && lightboxImg.title_en ? lightboxImg.title_en : lightboxImg.title_hi}
                </h4>
                {lightboxImg.caption_hi && (
                  <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)' }}>
                    {lang === 'en' && lightboxImg.caption_en ? lightboxImg.caption_en : lightboxImg.caption_hi}
                  </p>
                )}
              </div>

              <button
                onClick={() => setLightboxImg(null)}
                style={{
                  background: 'var(--saffron)',
                  color: 'var(--white)',
                  padding: '8px 18px',
                  borderRadius: '20px',
                  fontWeight: 600,
                  fontSize: '0.85rem'
                }}
              >
                {t('बंद करें', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
