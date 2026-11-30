'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  DashboardIcon, 
  ImagesIcon, 
  CalendarIcon, 
  BellIcon, 
  VideoIcon, 
  DocumentIcon, 
  HeartHandshakeIcon, 
  BankIcon, 
  EmailIcon, 
  SettingsIcon, 
  LockIcon, 
  LogoutIcon, 
  UserIcon, 
  ChevronRightIcon, 
  CloseIcon, 
  LotusIcon,
  GlobeIcon
} from './Icons';

export default function AdminLayout({ children, title, subtitle }) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminLang, setAdminLang] = useState('hi');

  useEffect(() => {
    // Load saved admin language
    const saved = localStorage.getItem('admin_lang');
    if (saved === 'en' || saved === 'hi') {
      setAdminLang(saved);
    }

    // Verify admin session
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.authenticated && data.admin) {
          setAdmin(data.admin);
          setLoading(false);
        } else {
          router.push('/admin/login');
        }
      })
      .catch(() => {
        router.push('/admin/login');
      });
  }, [router]);

  const toggleAdminLang = () => {
    const next = adminLang === 'hi' ? 'en' : 'hi';
    setAdminLang(next);
    localStorage.setItem('admin_lang', next);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (err) {
      router.push('/admin/login');
    }
  };

  // Static navigation items with both Hindi and English labels
  // Removed hero-banners and videos from admin per instructions
  const navItems = [
    { href: '/admin/dashboard', hi: 'डैशबोर्ड', en: 'Dashboard', icon: DashboardIcon },
    { href: '/admin/events', hi: 'कार्यक्रम प्रबंधन', en: 'Events Management', icon: CalendarIcon },
    { href: '/admin/notifications', hi: 'सूचना प्रबंधन', en: 'Notifications', icon: BellIcon },
    { href: '/admin/gallery', hi: 'फोटो गैलरी', en: 'Photo Gallery', icon: ImagesIcon },
    { href: '/admin/pages', hi: 'पृष्ठ सामग्री', en: 'Pages Content', icon: DocumentIcon },
    { href: '/admin/seva', hi: 'सेवा एवं आवश्यकताएँ', en: 'Seva Initiatives', icon: HeartHandshakeIcon },
    { href: '/admin/donation', hi: 'दान खाता एवं QR', en: 'Donation & Bank QR', icon: BankIcon },
    { href: '/admin/messages', hi: 'संपर्क संदेश', en: 'Contact Messages', icon: EmailIcon },
    { href: '/admin/settings', hi: 'वेबसाइट सेटिंग्स', en: 'Website Settings', icon: SettingsIcon },
    { href: '/admin/activity-logs', hi: 'गतिविधि लॉग', en: 'Activity Logs', icon: DocumentIcon },
    { href: '/admin/change-password', hi: 'पासवर्ड बदलें', en: 'Change Password', icon: LockIcon }
  ];

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F4F6F9', color: 'var(--maroon)' }}>
        <div style={{ textAlign: 'center' }}>
          <LotusIcon size={40} color="var(--gold)" />
          <p style={{ marginTop: '12px', fontWeight: 600 }}>सत्र सत्यापन हो रहा है (Authenticating)...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Sidebar Navigation */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(217, 165, 46, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/admin/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LotusIcon size={26} color="var(--gold)" />
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gold-light)' }}>श्री मानस पीठ</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,248,233,0.7)' }}>व्यवस्थापक पैनल (Admin)</div>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="hide-on-desktop" style={{ background: 'transparent', color: '#FFF' }}>
            <CloseIcon size={20} color="#FFF" />
          </button>
        </div>

        {/* Admin Info Badge */}
        <div style={{ padding: '16px 20px', background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(217,165,46,0.15)' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <UserIcon size={18} color="var(--maroon-dark)" />
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--white)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {admin?.full_name || 'Admin'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gold-light)' }}>@{admin?.username}</div>
          </div>
        </div>

        {/* Nav Links */}
        <nav style={{ padding: '16px 10px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  fontSize: '0.92rem',
                  fontWeight: isActive ? 700 : 500,
                  background: isActive ? 'var(--saffron)' : 'transparent',
                  color: isActive ? 'var(--white)' : 'var(--cream)',
                  transition: 'background 0.2s ease'
                }}
              >
                <Icon size={18} color={isActive ? 'var(--white)' : 'var(--gold)'} />
                <span>{adminLang === 'en' ? item.en : item.hi}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(217, 165, 46, 0.2)' }}>
          <Link
            href="/"
            target="_blank"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              color: 'var(--gold-light)',
              marginBottom: '10px'
            }}
          >
            <span>वेबसाइट लाइव देखें</span>
            <ChevronRightIcon size={13} color="var(--gold)" />
          </Link>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              background: 'rgba(255, 68, 68, 0.2)',
              color: '#FF8888',
              border: '1px solid rgba(255, 68, 68, 0.4)',
              padding: '8px',
              borderRadius: '6px',
              fontSize: '0.88rem',
              fontWeight: 600
            }}
          >
            <LogoutIcon size={16} color="#FF8888" />
            <span>लॉगआउट करें</span>
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop hide-on-desktop"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998,
            backdropFilter: 'blur(3px)'
          }}
        />
      )}

      {/* Main Admin Content */}
      <div className="admin-content">
        {/* Top Header */}
        <header style={{
          background: 'var(--white)',
          padding: '14px 20px',
          borderBottom: '1px solid #ECE6DE',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hide-on-desktop"
              aria-label="Toggle admin menu"
              style={{
                display: 'none',
                background: 'var(--maroon)',
                color: 'var(--white)',
                border: '1.5px solid var(--gold)',
                padding: '8px',
                borderRadius: '6px',
                cursor: 'pointer',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <h1 style={{ fontSize: '1.3rem', color: 'var(--maroon)', margin: 0 }}>{title || 'एडमिन डैशबोर्ड'}</h1>
              {subtitle && <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>{subtitle}</p>}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={toggleAdminLang}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                background: 'var(--cream)',
                color: 'var(--maroon)',
                border: '1px solid var(--gold)',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
              title="एडमिन मेनू की भाषा बदलें (Toggle Admin Language)"
            >
              <GlobeIcon size={14} color="var(--maroon)" />
              <span>{adminLang === 'hi' ? 'English' : 'हिन्दी'}</span>
            </button>
            <Link href="/" target="_blank" className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
              {adminLang === 'en' ? 'View Live Site' : 'वेबसाइट देखें'}
            </Link>
          </div>
        </header>

        {/* Body Container */}
        <div style={{ padding: '24px 20px', flex: 1, maxWidth: '100%', overflowX: 'auto' }}>
          {children}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .admin-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: -280px;
            width: 270px;
            z-index: 999;
            transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 4px 0 25px rgba(0,0,0,0.5);
          }
          .admin-sidebar.open {
            left: 0;
          }
          .hide-on-desktop {
            display: flex !important;
          }
        }
        @media (min-width: 901px) {
          .hide-on-desktop {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
