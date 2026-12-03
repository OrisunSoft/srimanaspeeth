'use client';
import React, { useState } from 'react';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { 
  LotusIcon, 
  MapPinIcon, 
  PhoneIcon, 
  EmailIcon, 
  WhatsAppIcon, 
  FacebookIcon, 
  InstagramIcon, 
  YoutubeIcon 
} from '../../components/Icons';

export default function ContactPage() {
  const { lang, t } = useLanguage();

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null, message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, message: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ loading: false, success: true, message: data.message });
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus({ loading: false, success: false, message: data.message });
      }
    } catch (err) {
      setStatus({ loading: false, success: false, message: 'संदेश भेजने में त्रुटि हुई।' });
    }
  };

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
            {t('आश्रम संपर्क सूत्र', 'Reach Out')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('संपर्क करें — श्री मानस पीठ', 'Contact Us — Shri Manas Peeth')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t(
              'कथा आयोजन, दर्शन समय, सेवा प्रकल्प अथवा किसी भी जिज्ञासा हेतु आश्रम कार्यालय से संपर्क करें',
              'Connect with our ashram for Katha organizing, darshan guidance, and seva activities'
            )}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'flex-start'
        }}>
          {/* Left Column: Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Address */}
            <div className="peeth-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPinIcon size={24} color="var(--maroon)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--maroon)', marginBottom: '6px' }}>
                    {t('आश्रम का पावन पता', 'Ashram Sacred Address')}
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--brown)', lineHeight: '1.6' }}>
                    {t(
                      'श्री मानस पीठ, खजुरीताल, जिला मैहर (मध्य प्रदेश) – 485775, भारत',
                      'Shri Manas Peeth, Khajurital, District Maihar, Madhya Pradesh – 485775, India'
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone numbers */}
            <div className="peeth-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <PhoneIcon size={24} color="var(--maroon)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--maroon)', marginBottom: '8px' }}>
                    {t('दूरभाष एवं हेल्पलाइन', 'Phone Helpline')}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '1rem', fontWeight: 600, color: 'var(--brown)' }}>
                    <a href="tel:9691290133" style={{ color: 'inherit' }}>+91 96912 90133</a>
                    <a href="tel:9981396782" style={{ color: 'inherit' }}>+91 99813 96782</a>
                    <a href="tel:9617537440" style={{ color: 'inherit' }}>+91 96175 37440</a>
                    <a href="tel:8878101990" style={{ color: 'inherit' }}>+91 88781 01990</a>
                    <a href="tel:8269185669" style={{ color: 'inherit', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                      +91 82691 85669 ({t('कथा पूछताछ', 'Katha Inquiry')})
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Email & Social */}
            <div className="peeth-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <EmailIcon size={24} color="var(--maroon)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--maroon)', marginBottom: '6px' }}>
                    {t('आधिकारिक ईमेल', 'Official Email')}
                  </h3>
                  <a href="mailto:jagadgurushriramanandacharya@gmail.com" style={{ fontSize: '0.92rem', color: 'var(--maroon)', wordBreak: 'break-all', fontWeight: 600 }}>
                    jagadgurushriramanandacharya@gmail.com
                  </a>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #ECE6DE', paddingTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{t('सोशल मीडिया:', 'Social Media:')}</span>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href="https://www.facebook.com/Khajuritaal?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" style={{ background: 'var(--cream)', padding: '8px', borderRadius: '50%', display: 'flex' }}>
                    <FacebookIcon size={16} color="var(--maroon)" />
                  </a>
                  <a href="https://www.instagram.com/shri_manas_peeth" target="_blank" rel="noopener noreferrer" style={{ background: 'var(--cream)', padding: '8px', borderRadius: '50%', display: 'flex' }}>
                    <InstagramIcon size={16} color="var(--maroon)" />
                  </a>
                  <a href="https://www.youtube.com/@shrimanaspeeth" target="_blank" rel="noopener noreferrer" style={{ background: 'var(--cream)', padding: '8px', borderRadius: '50%', display: 'flex' }}>
                    <YoutubeIcon size={16} color="#FF0000" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div style={{
            background: 'var(--white)',
            padding: '36px',
            borderRadius: 'var(--radius-lg)',
            border: '2px solid var(--border-gold)',
            boxShadow: 'var(--shadow-md)'
          }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--maroon)', marginBottom: '10px' }}>
              {t('संदेश प्रेषित करें', 'Send a Direct Message')}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              {t('अपने सुझाव, कथा आमंत्रण अथवा प्रश्न लिखकर भेजें। हम शीघ्र आपसे संपर्क करेंगे।', 'Write your questions or invitations. We will respond promptly.')}
            </p>

            {status.message && (
              <div style={{
                padding: '12px 16px',
                borderRadius: '6px',
                marginBottom: '20px',
                fontSize: '0.92rem',
                background: status.success ? '#E8F5E9' : '#FFEBEE',
                color: status.success ? '#2E7D32' : '#C62828',
                border: `1px solid ${status.success ? '#A5D6A7' : '#EF9A9A'}`
              }}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('आपका शुभ नाम *', 'Full Name *')}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    {t('मोबाइल नंबर *', 'Phone Number *')}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    {t('ईमेल आईडी *', 'Email Address *')}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('विषय (Subject)', 'Subject')}
                </label>
                <input
                  type="text"
                  placeholder={t('उदा. भागवत कथा आयोजन / दर्शन समय', 'e.g. Katha Hosting / Darshan Timings')}
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('आपका संदेश / निवेदन *', 'Your Message *')}
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="btn-primary"
                style={{ padding: '12px 32px', alignSelf: 'flex-start', marginTop: '6px' }}
              >
                <span>{status.loading ? t('भेजा जा रहा है...', 'Sending...') : t('संदेश प्रेषित करें', 'Submit Message')}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
