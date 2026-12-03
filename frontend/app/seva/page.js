'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '../../components/LanguageContext';
import SectionDivider from '../../components/SectionDivider';
import { 
  LotusIcon, 
  HeartHandshakeIcon, 
  CheckIcon, 
  UserIcon, 
  PhoneIcon, 
  EmailIcon 
} from '../../components/Icons';

export default function SevaPage() {
  const { lang, t } = useLanguage();
  const [sevaList, setSevaList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // Volunteer form state
  const [volunteerForm, setVolunteerForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    seva_interest: 'गौ सेवा (Gau Seva)',
    message: ''
  });
  const [vStatus, setVStatus] = useState({ loading: false, success: null, message: '' });

  useEffect(() => {
    setLoading(true);
    let url = '/api/seva';
    if (selectedCategory !== 'all') {
      url += `?category=${selectedCategory}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success) setSevaList(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedCategory]);

  const handleVolunteerSubmit = async (e) => {
    e.preventDefault();
    setVStatus({ loading: true, success: null, message: '' });
    try {
      const res = await fetch('/api/seva/volunteer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(volunteerForm)
      });
      const data = await res.json();
      if (data.success) {
        setVStatus({ loading: false, success: true, message: data.message });
        setVolunteerForm({
          full_name: '',
          phone: '',
          email: '',
          city: '',
          state: '',
          seva_interest: 'गौ सेवा (Gau Seva)',
          message: ''
        });
      } else {
        setVStatus({ loading: false, success: false, message: data.message });
      }
    } catch (err) {
      setVStatus({ loading: false, success: false, message: 'अनुरोध भेजने में त्रुटि हुई।' });
    }
  };

  const categories = [
    { id: 'all', hi: 'सभी सेवा प्रकल्प', en: 'All Seva' },
    { id: 'gauseva', hi: 'गौ सेवा', en: 'Gau Seva' },
    { id: 'annadan', hi: 'अन्नदान सेवा', en: 'Annadan Seva' },
    { id: 'shiksha', hi: 'शिक्षा एवं गुरुकुल', en: 'Vedic Gurukul' },
    { id: 'santseva', hi: 'संत सेवा', en: 'Sant Seva' },
    { id: 'mandir_ashram', hi: 'मंदिर एवं आश्रम', en: 'Mandir & Ashram' },
    { id: 'dharmik_aayojan', hi: 'धार्मिक आयोजन', en: 'Events' }
  ];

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
            {t('नर सेवा नारायण सेवा', 'Selfless Service')}
          </span>
          <h1 style={{ color: 'var(--white)', fontSize: '2.5rem', marginBottom: '10px' }}>
            {t('सेवा एवं सहयोग प्रकल्प', 'Seva & Support Initiatives')}
          </h1>
          <p style={{ color: 'var(--gold-light)', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto' }}>
            {t(
              'गौ रक्षा, नित्य अन्नदान, वैदिक गुरुकुल एवं साधु-संत सेवा में सहभागी बनकर अक्षय पुण्य अर्जित करें',
              'Participate in Gau Seva, food distribution, Gurukul preservation, and ascetic care'
            )}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '50px' }}>
        {/* Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '8px 20px',
                borderRadius: '25px',
                fontSize: '0.9rem',
                fontWeight: 600,
                background: selectedCategory === cat.id ? 'var(--maroon)' : 'var(--white)',
                color: selectedCategory === cat.id ? 'var(--white)' : 'var(--brown)',
                border: selectedCategory === cat.id ? '1px solid var(--gold)' : '1px solid var(--border-gold)'
              }}
            >
              {t(cat.hi, cat.en)}
            </button>
          ))}
        </div>

        {/* Seva Requirements Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            {t('सेवा आवश्यकताएं लोड हो रही हैं...', 'Loading seva initiatives...')}
          </div>
        ) : sevaList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
            {t('इस श्रेणी में वर्तमान में कोई आवश्यकता नहीं है।', 'No initiatives listed in this category.')}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '30px',
            marginBottom: '60px'
          }}>
            {sevaList.map(seva => {
              const target = Number(seva.target_amount) || 0;
              const raised = Number(seva.raised_amount) || 0;
              const pct = target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0;

              return (
                <div key={seva.id} className="peeth-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ position: 'relative', width: '100%', height: '280px', backgroundColor: '#2B0808' }}>
                    <Image
                      src={seva.image_url || '/images/crowd-katha-1.png'}
                      alt={seva.title_hi}
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'var(--maroon)',
                      color: 'var(--gold-light)',
                      border: '1px solid var(--gold)',
                      padding: '4px 12px',
                      borderRadius: '16px',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}>
                      {seva.category}
                    </div>
                  </div>

                  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', color: 'var(--maroon)', marginBottom: '10px' }}>
                        {lang === 'en' && seva.title_en ? seva.title_en : seva.title_hi}
                      </h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '16px' }}>
                        {lang === 'en' && seva.description_en ? seva.description_en : seva.description_hi}
                      </p>

                      {target > 0 && (
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '6px', fontWeight: 600 }}>
                            <span style={{ color: 'var(--maroon)' }}>₹{raised.toLocaleString('en-IN')} {t('प्राप्त', 'Raised')}</span>
                            <span style={{ color: 'var(--text-muted)' }}>₹{target.toLocaleString('en-IN')} {t('लक्ष्य', 'Target')}</span>
                          </div>
                          <div style={{ width: '100%', height: '8px', background: '#E0D8CE', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, var(--saffron), var(--gold))' }} />
                          </div>
                        </div>
                      )}
                    </div>

                    <div style={{ borderTop: '1px solid #ECE6DE', paddingTop: '16px' }}>
                      <Link href="/donate" className="btn-primary" style={{ width: '100%', padding: '10px' }}>
                        <HeartHandshakeIcon size={16} color="var(--white)" />
                        <span>{t('इस सेवा हेतु दान करें', 'Contribute via Donation')}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Volunteer Application Form */}
        <div style={{
          background: 'var(--white)',
          padding: '40px',
          borderRadius: 'var(--radius-lg)',
          border: '2px solid var(--border-gold)',
          boxShadow: 'var(--shadow-md)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <div className="section-header" style={{ marginBottom: '24px' }}>
            <span className="section-subtitle">
              <LotusIcon size={16} color="var(--saffron)" />
              {t('स्वयंसेवक बनें', 'Join as Volunteer')}
            </span>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--maroon)' }}>
              {t('श्री मानस पीठ सेवा सहयोगी पंजीकरण', 'Volunteer Registration Form')}
            </h2>
            <SectionDivider />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              {t(
                'यदि आप अपने समय एवं श्रम से आश्रम के सेवा प्रकल्पों अथवा कथा आयोजनों में निःस्वार्थ योगदान देना चाहते हैं, तो कृपया नीचे अपना विवरण भरें।',
                'If you wish to dedicate your time and effort to ashram seva activities or katha events, please register below.'
              )}
            </p>
          </div>

          {vStatus.message && (
            <div style={{
              padding: '12px 16px',
              borderRadius: '6px',
              marginBottom: '20px',
              fontSize: '0.92rem',
              background: vStatus.success ? '#E8F5E9' : '#FFEBEE',
              color: vStatus.success ? '#2E7D32' : '#C62828',
              border: `1px solid ${vStatus.success ? '#A5D6A7' : '#EF9A9A'}`
            }}>
              {vStatus.message}
            </div>
          )}

          <form onSubmit={handleVolunteerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('पूरा नाम *', 'Full Name *')}
                </label>
                <input
                  type="text"
                  required
                  value={volunteerForm.full_name}
                  onChange={e => setVolunteerForm({ ...volunteerForm, full_name: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('मोबाइल नंबर *', 'Phone Number *')}
                </label>
                <input
                  type="tel"
                  required
                  value={volunteerForm.phone}
                  onChange={e => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('ईमेल आईडी', 'Email Address')}
                </label>
                <input
                  type="email"
                  value={volunteerForm.email}
                  onChange={e => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('सेवा रुचि (Field of Interest) *', 'Seva Interest *')}
                </label>
                <select
                  value={volunteerForm.seva_interest}
                  onChange={e => setVolunteerForm({ ...volunteerForm, seva_interest: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}
                >
                  <option value="गौ सेवा (Gau Seva)">{t('गौ सेवा (Gau Seva)', 'Gau Seva (Cow Care)')}</option>
                  <option value="अन्नदान सेवा (Annadan)">{t('अन्नदान सेवा (Annadan)', 'Annadan (Food Service)')}</option>
                  <option value="कथा आयोजन व्यवस्था">{t('कथा आयोजन व्यवस्था', 'Katha Event Management')}</option>
                  <option value="गुरुकुल एवं शिक्षा सेवा">{t('गुरुकुल एवं शिक्षा सेवा', 'Gurukul & Education')}</option>
                  <option value="चिकित्सा एवं संत सेवा">{t('चिकित्सा एवं संत सेवा', 'Healthcare & Saint Support')}</option>
                  <option value="सोशल मीडिया एवं प्रचार">{t('सोशल मीडिया एवं प्रचार', 'Media & IT Support')}</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('नगर / शहर', 'City')}
                </label>
                <input
                  type="text"
                  value={volunteerForm.city}
                  onChange={e => setVolunteerForm({ ...volunteerForm, city: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  {t('राज्य', 'State')}
                </label>
                <input
                  type="text"
                  value={volunteerForm.state}
                  onChange={e => setVolunteerForm({ ...volunteerForm, state: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                {t('आप किस प्रकार सहयोग करना चाहते हैं?', 'How would you like to contribute?')}
              </label>
              <textarea
                rows={3}
                value={volunteerForm.message}
                onChange={e => setVolunteerForm({ ...volunteerForm, message: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
              />
            </div>

            <button
              type="submit"
              disabled={vStatus.loading}
              className="btn-primary"
              style={{ alignSelf: 'center', padding: '12px 36px', marginTop: '10px' }}
            >
              <span>{vStatus.loading ? t('पंजीकरण हो रहा है...', 'Submitting...') : t('स्वयंसेवक पंजीकरण पूर्ण करें', 'Register as Volunteer')}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
