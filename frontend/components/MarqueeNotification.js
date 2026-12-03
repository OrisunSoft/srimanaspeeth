'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from './LanguageContext';
import { BellIcon, LotusIcon, OmIcon } from './Icons';

export default function MarqueeNotification({ initialNotifications }) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [notifications, setNotifications] = useState(initialNotifications || []);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    if (!initialNotifications || initialNotifications.length === 0) {
      fetch('/api/notifications?marquee=1')
        .then(res => res.json())
        .then(data => {
          if (data.success && data.data.length > 0) {
            setNotifications(data.data);
          }
        })
        .catch(err => console.error('Failed to load marquee notifications:', err));
    }
  }, [initialNotifications, pathname]);

  if (pathname?.startsWith('/admin') || !notifications || notifications.length === 0) {
    return null;
  }

  return (
    <div className="marquee-container" role="region" aria-label="Important Announcement">
      <div className="marquee-badge">
        <OmIcon size={14} color="var(--white)" />
        <span>{t('सूचना', 'Notice')}</span>
      </div>

      <div className="marquee-track">
        <div className="marquee-content">
          {notifications.map((item, index) => {
            const title = lang === 'en' && item.title_en ? item.title_en : item.title_hi;
            return (
              <span key={item.id || index} style={{ display: 'inline-flex', alignItems: 'center', marginRight: '60px' }}>
                <LotusIcon size={15} color="var(--gold)" style={{ marginRight: '6px' }} />
              {item.external_link ? (
                <Link 
                  href={item.external_link} 
                  style={{ color: 'var(--gold-light)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  {title}
                </Link>
              ) : (
                <span style={{ color: 'var(--gold-light)' }}>{title}</span>
              )}
            </span>
          );
        })}
        </div>
      </div>
    </div>
  );
}
