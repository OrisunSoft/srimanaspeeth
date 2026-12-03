'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminLayout from '../../../components/AdminLayout';
import { 
  CalendarIcon, 
  BellIcon, 
  ImagesIcon, 
  VideoIcon, 
  HeartHandshakeIcon, 
  EmailIcon, 
  PlusIcon, 
  BankIcon, 
  LotusIcon, 
  ChevronRightIcon 
} from '../../../components/Icons';
import { formatAdminDateTime } from '../../../lib/formatters';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats/dashboard')
      .then(res => res.json())
      .then(resData => {
        if (resData.success) setData(resData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const stats = data?.stats || {
    total_events: 0,
    upcoming_events: 0,
    past_events: 0,
    active_notifications: 0,
    gallery_images: 0,
    youtube_videos: 0,
    active_seva: 0,
    unread_messages: 0
  };

  const statCards = [
    { title: 'कुल कार्यक्रम (Events)', count: stats.total_events, icon: CalendarIcon, color: 'var(--maroon)', link: '/admin/events' },
    { title: 'आगामी कथाएं (Upcoming)', count: stats.upcoming_events, icon: CalendarIcon, color: 'var(--saffron)', link: '/admin/events' },
    { title: 'संपन्न कथाएं (Past)', count: stats.past_events, icon: CalendarIcon, color: 'var(--brown)', link: '/admin/events' },
    { title: 'सक्रिय सूचनाएं (Notices)', count: stats.active_notifications, icon: BellIcon, color: '#C25B08', link: '/admin/notifications' },
    { title: 'फोटो गैलरी (Images)', count: stats.gallery_images, icon: ImagesIcon, color: '#2E7D32', link: '/admin/gallery' },
    { title: 'सेवा आवश्यकताएं (Seva)', count: stats.active_seva, icon: HeartHandshakeIcon, color: '#7B1FA2', link: '/admin/seva' },
    { title: 'नए संपर्क संदेश (Messages)', count: stats.unread_messages, icon: EmailIcon, color: '#0288D1', link: '/admin/messages' }
  ];

  const quickActions = [
    { label: 'नया कार्यक्रम जोड़ें', icon: PlusIcon, link: '/admin/events?action=new', bg: 'var(--saffron)' },
    { label: 'नई सूचना प्रकाशित करें', icon: BellIcon, link: '/admin/notifications?action=new', bg: 'var(--maroon)' },
    { label: 'फोटो अपलोड करें', icon: ImagesIcon, link: '/admin/gallery?action=upload', bg: '#2E7D32' },
    { label: 'नई सेवा आवश्यकता जोड़ें', icon: HeartHandshakeIcon, link: '/admin/seva?action=new', bg: '#7B1FA2' },
    { label: 'दान विवरण बदलें', icon: BankIcon, link: '/admin/donation', bg: 'var(--gold-dark)' }
  ];

  return (
    <AdminLayout title="मुख्य डैशबोर्ड (Overview)" subtitle="श्री मानस पीठ वेबसाइट का सरल एवं सुव्यवस्थित प्रबंधन">
      {/* Simple Admin Guide Banner */}
      <div className="admin-guide-banner">
        <div>
          <strong style={{ color: 'var(--maroon)', fontSize: '0.98rem', display: 'block', marginBottom: '2px' }}>
            सरल मार्गदर्शन (Quick Guide)
          </strong>
          <span style={{ fontSize: '0.86rem', color: 'var(--brown)' }}>
            सभी फॉर्म में <b>En → हिं</b>, <b>हिं → En</b> और <b>Hinglish → हिं</b> बटन उपलब्ध हैं। कोई भी तस्वीर चुनने पर <b>फ्रेम/क्रॉप टूल</b> स्वतः खुलता है ताकि कार्ड सही अनुपात में दिखें।
          </span>
        </div>
      </div>

      {/* 7 Statistic Cards */}
      <div className="admin-stats-grid">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              href={card.link}
              style={{
                background: 'var(--white)',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid #ECE6DE',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  {card.title}
                </span>
                <span style={{ fontSize: '1.9rem', fontWeight: 800, color: card.color }}>
                  {loading ? '...' : card.count}
                </span>
              </div>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(0,0,0,0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Icon size={24} color={card.color} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions Row */}
      <div style={{
        background: 'var(--white)',
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-gold)',
        marginBottom: '35px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <h3 style={{ fontSize: '1.15rem', color: 'var(--maroon)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <LotusIcon size={18} color="var(--gold)" />
          <span>त्वरित प्रशासनिक क्रियाएं (Quick Actions)</span>
        </h3>

        <div className="admin-quick-grid">
          {quickActions.map((qa, i) => {
            const Icon = qa.icon;
            return (
              <Link
                key={i}
                href={qa.link}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'var(--cream)',
                  border: '1px solid #E2D9CC',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--brown)',
                  transition: 'background 0.2s ease'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.background = 'var(--gold-light)';
                  e.currentTarget.style.borderColor = 'var(--gold)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.background = 'var(--cream)';
                  e.currentTarget.style.borderColor = '#E2D9CC';
                }}
              >
                <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: qa.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={15} color="#FFF" />
                </div>
                <span>{qa.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Two Columns: Recent Events & Recent Contact Messages */}
      <div className="admin-two-col">
        {/* Recent Events Table */}
        <div style={{
          background: 'var(--white)',
          padding: '24px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid #ECE6DE',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--maroon)', margin: 0 }}>नवीनतम कार्यक्रम (Events)</h3>
            <Link href="/admin/events" style={{ fontSize: '0.85rem', color: 'var(--saffron-dark)', fontWeight: 600 }}>
              सभी देखें →
            </Link>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>कार्यक्रम शीर्षक</th>
                  <th>स्थान</th>
                  <th>तिथियां</th>
                  <th>स्थिति</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentEvents && data.recentEvents.length > 0 ? (
                  data.recentEvents.map(evt => (
                    <tr key={evt.id}>
                      <td style={{ fontWeight: 600 }}>{evt.title_hi}</td>
                      <td>{evt.city_hi}</td>
                      <td>{evt.start_date}</td>
                      <td>
                        <span className={`peeth-badge ${evt.is_published ? 'badge-gold' : 'badge-maroon'}`}>
                          {evt.is_published ? 'प्रकाशित' : 'अप्रकाशित'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>कोई कार्यक्रम नहीं है।</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Contact Messages */}
        <div style={{
          background: 'var(--white)',
          padding: '24px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid #ECE6DE',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--maroon)', margin: 0 }}>नवीनतम संपर्क संदेश (Messages)</h3>
            <Link href="/admin/messages" style={{ fontSize: '0.85rem', color: 'var(--saffron-dark)', fontWeight: 600 }}>
              सभी देखें →
            </Link>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>प्रेषक</th>
                  <th>मोबाइल</th>
                  <th>विषय</th>
                  <th>स्थिति</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentMessages && data.recentMessages.length > 0 ? (
                  data.recentMessages.map(msg => (
                    <tr key={msg.id}>
                      <td style={{ fontWeight: 600 }}>{msg.name}</td>
                      <td>{msg.phone || '—'}</td>
                      <td>{msg.subject}</td>
                      <td>
                        <span className={`peeth-badge ${msg.is_read ? 'badge-gold' : 'badge-saffron'}`}>
                          {msg.is_read ? 'पढ़ा हुआ' : 'नया'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>कोई नया संदेश नहीं है।</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Admin Activity Logs */}
      <div style={{
        background: 'var(--white)',
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid #ECE6DE',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--maroon)', margin: 0 }}>हाल की प्रशासनिक गतिविधियां (Activity Logs)</h3>
          <Link href="/admin/activity-logs" style={{ fontSize: '0.85rem', color: 'var(--saffron-dark)', fontWeight: 600 }}>
            संपूर्ण लॉग देखें →
          </Link>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>समय (Timestamp)</th>
                <th>व्यवस्थापक</th>
                <th>क्रिया (Action)</th>
                <th>विवरण (Details)</th>
                <th>IP पता</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentLogs && data.recentLogs.length > 0 ? (
                data.recentLogs.map(log => (
                  <tr key={log.id}>
                    <td>{formatAdminDateTime(log.created_at)}</td>
                    <td style={{ fontWeight: 600 }}>{log.admin_username}</td>
                    <td>
                      <span className="peeth-badge badge-maroon">{log.action}</span>
                    </td>
                    <td>{log.details}</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{log.ip_address || '—'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>कोई हालिया गतिविधि नहीं।</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
