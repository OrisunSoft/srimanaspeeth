'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { SettingsIcon, LotusIcon } from '../../../components/Icons';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const fetchSettings = () => {
    setLoading(true);
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setSettings(data.data);
          setLogoPreview(data.data.logo_url);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    const formData = new FormData();
    Object.keys(settings).forEach(key => {
      formData.append(key, settings[key] || '');
    });
    if (logoFile) {
      formData.append('logo', logoFile);
    }

    try {
      const res = await fetch('/api/settings', { method: 'PUT', body: formData });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        fetchSettings();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सेटिंग्स सहेजने में त्रुटि', type: 'error' });
    }
  };

  if (loading || !settings) {
    return (
      <AdminLayout title="वेबसाइट सेटिंग्स">
        <div style={{ textAlign: 'center', padding: '60px' }}>लोड हो रहा है...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="वेबसाइट सेटिंग्स (Settings)" subtitle="संस्थान का नाम, दूरभाष, ईमेल, पता एवं सोशल मीडिया लिंक">
      {msg.text && (
        <div style={{
          padding: '12px 18px',
          borderRadius: '8px',
          marginBottom: '20px',
          background: msg.type === 'success' ? '#E8F5E9' : '#FFEBEE',
          color: msg.type === 'success' ? '#2E7D32' : '#C62828',
          border: '1px solid currentColor',
          fontWeight: 600
        }}>
          {msg.text}
        </div>
      )}

      <div style={{ background: 'var(--white)', padding: '36px', borderRadius: 'var(--radius-lg)', border: '1px solid #ECE6DE', boxShadow: 'var(--shadow-sm)', maxWidth: '900px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Logo Section */}
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '8px' }}>
              संस्थान का मुख्य लोगो (Logo)
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              {logoPreview && (
                <div style={{ position: 'relative', width: 200, height: 60, border: '1px solid var(--gold)', borderRadius: '6px', background: '#FFFDF7' }}>
                  <Image src={logoPreview} alt="Logo" fill style={{ objectFit: 'contain' }} />
                </div>
              )}
              <input type="file" accept="image/*" onChange={e => {
                const f = e.target.files[0];
                if (f) {
                  setLogoFile(f);
                  setLogoPreview(URL.createObjectURL(f));
                }
              }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>संस्थान नाम (हिन्दी) *</label>
              <input type="text" required value={settings.org_name_hi} onChange={e => setSettings({ ...settings, org_name_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>Organization Name (English) *</label>
              <input type="text" required value={settings.org_name_en} onChange={e => setSettings({ ...settings, org_name_en: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>टैगलाइन (हिन्दी)</label>
              <input type="text" value={settings.tagline_hi} onChange={e => setSettings({ ...settings, tagline_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>Tagline (English)</label>
              <input type="text" value={settings.tagline_en} onChange={e => setSettings({ ...settings, tagline_en: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>दूरभाष 1 (Primary Phone) *</label>
              <input type="text" required value={settings.phone_1} onChange={e => setSettings({ ...settings, phone_1: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>दूरभाष 2 (Secondary Phone)</label>
              <input type="text" value={settings.phone_2} onChange={e => setSettings({ ...settings, phone_2: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>ईमेल (Primary Email) *</label>
              <input type="email" required value={settings.email_1} onChange={e => setSettings({ ...settings, email_1: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>व्हाट्सएप नंबर (WhatsApp Number)</label>
              <input type="text" value={settings.whatsapp_number} onChange={e => setSettings({ ...settings, whatsapp_number: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>आश्रम का पता (हिन्दी) *</label>
            <input type="text" required value={settings.address_hi} onChange={e => setSettings({ ...settings, address_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>Address (English)</label>
            <input type="text" value={settings.address_en} onChange={e => setSettings({ ...settings, address_en: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
          </div>

          <div>
            <h4 style={{ color: 'var(--maroon)', margin: '14px 0 10px 0', borderBottom: '1px solid #ECE6DE', paddingBottom: '6px' }}>
              सोशल मीडिया कड़ियाँ (Social Media Links)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--brown)', marginBottom: '4px' }}>Facebook URL</label>
                <input type="text" value={settings.facebook_url} onChange={e => setSettings({ ...settings, facebook_url: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--brown)', marginBottom: '4px' }}>Instagram URL</label>
                <input type="text" value={settings.instagram_url} onChange={e => setSettings({ ...settings, instagram_url: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--brown)', marginBottom: '4px' }}>YouTube Channel URL</label>
                <input type="text" value={settings.youtube_url} onChange={e => setSettings({ ...settings, youtube_url: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--brown)', marginBottom: '4px' }}>Twitter / X URL</label>
                <input type="text" value={settings.twitter_url} onChange={e => setSettings({ ...settings, twitter_url: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '12px 32px', marginTop: '10px' }}>
            <span>सेटिंग्स सुरक्षित करें (Save Settings)</span>
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
