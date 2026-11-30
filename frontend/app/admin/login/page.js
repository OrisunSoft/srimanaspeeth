'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { LotusIcon, LockIcon, UserIcon, EyeIcon, EyeOffIcon, ArrowRightIcon } from '../../../components/Icons';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (data.success) {
        router.push('/admin/dashboard');
      } else {
        setError(data.message || 'लॉगिन विफल रहा। कृपया विवरण जांचें।');
        setLoading(false);
      }
    } catch (err) {
      setError('सर्वर से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।');
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #380C0C 0%, #681212 50%, #8A2010 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '440px',
        width: '100%',
        background: '#FFFDF7',
        borderRadius: '16px',
        padding: '36px 32px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
        border: '2px solid var(--gold)'
      }}>
        {/* Logo & Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{ display: 'inline-block', position: 'relative', width: 220, height: 65, marginBottom: '12px' }}>
            <Image src="/images/logo.png" alt="श्री मानस पीठ" fill style={{ objectFit: 'contain' }} priority />
          </div>
          <h2 style={{ fontSize: '1.4rem', color: 'var(--maroon)', margin: '0 0 6px 0' }}>
            व्यवस्थापक प्रवेश (Admin Login)
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
            श्री मानस पीठ वेबसाइट प्रबंधन नियंत्रण कक्ष
          </p>
        </div>

        {error && (
          <div style={{
            background: '#FFEBEE',
            color: '#C62828',
            padding: '12px 14px',
            borderRadius: '6px',
            fontSize: '0.88rem',
            marginBottom: '20px',
            border: '1px solid #EF9A9A'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '6px' }}>
              उपयोगकर्ता नाम अथवा ईमेल (Username / Email)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 38px',
                  borderRadius: '8px',
                  border: '1px solid #D6CEBE',
                  fontSize: '0.95rem'
                }}
              />
              <div style={{ position: 'absolute', left: '12px', top: '13px' }}>
                <UserIcon size={18} color="var(--text-muted)" />
              </div>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '6px' }}>
              पासवर्ड (Password)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 40px 12px 38px',
                  borderRadius: '8px',
                  border: '1px solid #D6CEBE',
                  fontSize: '0.95rem'
                }}
              />
              <div style={{ position: 'absolute', left: '12px', top: '13px' }}>
                <LockIcon size={18} color="var(--text-muted)" />
              </div>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '12px', background: 'transparent' }}
              >
                {showPassword ? <EyeOffIcon size={18} color="var(--text-muted)" /> : <EyeIcon size={18} color="var(--text-muted)" />}
              </button>
            </div>
          </div>

          <div style={{ background: 'var(--gold-light)', padding: '10px 12px', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--brown)' }}>
            डिफ़ॉल्ट लॉगिन: <b>admin</b> | पासवर्ड: <b>admin123</b>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', padding: '12px', fontSize: '1rem', marginTop: '4px' }}
          >
            <span>{loading ? 'सत्यापन हो रहा है...' : 'सुरक्षित लॉगिन करें'}</span>
            <ArrowRightIcon size={16} color="var(--white)" />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', borderTop: '1px solid #ECE6DE', paddingTop: '16px' }}>
          <Link href="/" style={{ fontSize: '0.85rem', color: 'var(--maroon)', fontWeight: 600 }}>
            ← मुख्य वेबसाइट पर वापस जाएं
          </Link>
        </div>
      </div>
    </div>
  );
}
