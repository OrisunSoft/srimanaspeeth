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
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.96rem', fontWeight: 600, color: 'var(--brown)' }}>
                    <a href="tel:9617537440" style={{ color: 'inherit' }}>+91 96175 37440 — {t('पुरुषोत्तम शर्मा', 'Purushottam Sharma')}</a>
                    <a href="tel:8319957027" style={{ color: 'inherit' }}>+91 83199 57027 — {t('राजकुमार सोनी', 'Rajkumar Soni')}</a>
                    <a href="tel:8269185669" style={{ color: 'inherit' }}>+91 82691 85669 — {t('दिव्य प्रकाश शर्मा', 'Divya Prakash Sharma')}</a>
                    <a href="tel:8878101990" style={{ color: 'inherit' }}>+91 88781 01990 — {t('शिवम सिंह चौहान', 'Shivam Singh Chauhan')}</a>
                    <a href="tel:9098973528" style={{ color: 'inherit' }}>+91 90989 73528 — {t('बृजेश शुक्ला', 'Brijesh Shukla')}</a>
                    <a href="tel:9691290133" style={{ color: 'inherit' }}>+91 96912 90133 — {t('सूरज पाण्डेय', 'Suraj Pandey')}</a>
                    <a href="tel:6263807603" style={{ color: 'inherit' }}>+91 62638 07603 — {t('बालकृष्ण तिवारी', 'Balkrishna Tiwari')}</a>
                    <a href="https://wa.me/919981396782" target="_blank" rel="noopener noreferrer" style={{ color: '#1B5E20' }}>
                      +91 99813 96782 — {t('आश्रम व्हाट्सएप नं.', 'Ashram WhatsApp')}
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

        {/* Official Office Contact Directory Poster + Special Notice */}
        <div style={{
          marginTop: '48px',
          background: 'linear-gradient(135deg, #FFFDF7 0%, var(--cream) 100%)',
          border: '2px solid var(--border-gold)',
          borderRadius: 'var(--radius-lg)',
          padding: 'clamp(20px, 4vw, 34px)',
          boxShadow: 'var(--shadow-sm)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '30px',
          alignItems: 'center'
        }}>
          <div>
            <span className="peeth-badge badge-saffron" style={{ marginBottom: '10px' }}>
              {t('विशेष सूचना • कार्यालय सम्पर्क सूत्र', 'Special Notice • Office Contact Directory')}
            </span>
            <h2 style={{ color: 'var(--maroon)', fontSize: '1.55rem', marginBottom: '12px' }}>
              {t('श्री मानसपीठ कार्यालय के आवश्यक सम्पर्क सूत्र', 'Essential Office Contacts of Shri Manas Peeth')}
            </h2>
            <p style={{ fontSize: '0.96rem', color: 'var(--text-main)', lineHeight: '1.78', marginBottom: '16px', background: 'var(--white)', padding: '14px 16px', borderRadius: '8px', borderLeft: '4px solid var(--maroon)' }}>
              {t(
                'प्रिय श्री मानसपीठ परिवार, आप सभी को सादर “जय श्री राम”। कुछ समय पहले जानकारी हुई कि बहुत सारे शिष्य परिवार जो पूज्य महाराज श्री से सम्पर्क करने का प्रयास किये परन्तु किसी कारणवश सम्पर्क नहीं हो पाया, आपको हुई इस असुविधा के लिए हम क्षमा प्रार्थी हैं। भविष्य में किसी भी परिस्थिति में पूज्य महाराज श्री से या आश्रम में सम्पर्क करने के लिए आप नीचे दिये हुए किसी भी नम्बर पर सम्पर्क करके अपनी बात रख सकते हैं।',
                'Dear Shri Manas Peeth family, Jai Shri Ram. We apologize to disciples who faced difficulty reaching Pujya Maharaj Shri earlier. Going forward, please feel free to contact any of the authorized Ashram office coordinators below.'
              )}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '10px', marginBottom: '14px' }}>
              {[
                { nameHi: 'पुरुषोत्तम शर्मा', nameEn: 'Purushottam Sharma', phone: '9617537440' },
                { nameHi: 'राजकुमार सोनी', nameEn: 'Rajkumar Soni', phone: '8319957027' },
                { nameHi: 'दिव्य प्रकाश शर्मा', nameEn: 'Divya Prakash Sharma', phone: '8269185669' },
                { nameHi: 'शिवम सिंह चौहान', nameEn: 'Shivam Singh Chauhan', phone: '8878101990' },
                { nameHi: 'बृजेश शुक्ला', nameEn: 'Brijesh Shukla', phone: '9098973528' },
                { nameHi: 'सूरज पाण्डेय', nameEn: 'Suraj Pandey', phone: '9691290133' },
                { nameHi: 'बालकृष्ण तिवारी', nameEn: 'Balkrishna Tiwari', phone: '6263807603' },
                { nameHi: 'आश्रम व्हाट्सएप नं.', nameEn: 'Ashram WhatsApp', phone: '9981396782', wa: true }
              ].map((c) => (
                <a
                  key={c.phone}
                  href={c.wa ? `https://wa.me/91${c.phone}` : `tel:${c.phone}`}
                  target={c.wa ? '_blank' : undefined}
                  rel={c.wa ? 'noopener noreferrer' : undefined}
                  style={{
                    display: 'block',
                    background: c.wa ? '#EDF7ED' : 'var(--white)',
                    border: `1px solid ${c.wa ? '#4CAF50' : '#E2D4B7'}`,
                    borderRadius: '8px',
                    padding: '10px 12px',
                    textDecoration: 'none'
                  }}
                >
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: c.wa ? '#1B5E20' : 'var(--maroon)' }}>
                    {t(c.nameHi, c.nameEn)}
                  </div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--brown)' }}>
                    +91 {c.phone}
                  </div>
                </a>
              ))}
            </div>

            <div style={{ fontSize: '0.9rem', color: 'var(--maroon)', fontWeight: 600 }}>
              {t(
                'पता: श्री मानस पीठ मानव सेवा चैरिटेबल ट्रस्ट, खजुरीताल, जिला मैहर, मध्यप्रदेश',
                'Address: Shri Manas Peeth Manav Seva Charitable Trust, Khajurital, District Maihar, Madhya Pradesh'
              )}
            </div>
          </div>

          <div className="golden-frame" style={{ maxWidth: '340px', width: '100%', margin: '0 auto' }}>
            <div className="golden-frame-inner" style={{ position: 'relative', width: '100%', aspectRatio: '1 / 2', background: '#FFFDF7' }}>
              <img
                src="/uploads/images/manaspeeth-contact-directory.jpg"
                alt="श्री मानसपीठ कार्यालय के आवश्यक सम्पर्क सूत्र — विशेष सूचना"
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
