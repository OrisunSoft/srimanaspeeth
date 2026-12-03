'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { PlusIcon, EditIcon, TrashIcon, CloseIcon } from '../../../components/Icons';
import BilingualInput from '../../../components/BilingualInput';
import TranslatableInput from '../../../components/TranslatableInput';
import ImageCropperModal from '../../../components/ImageCropperModal';

export default function AdminHeroBannersPage() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const initialForm = {
    title_hi: '',
    title_en: '',
    subtitle_hi: '',
    subtitle_en: '',
    button_text_hi: 'विस्तार से जानें',
    button_text_en: 'Learn More',
    button_link: '/events',
    display_order: 1,
    is_active: true
  };

  const [form, setForm] = useState(initialForm);
  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [rawCropFile, setRawCropFile] = useState(null);

  const fetchBanners = () => {
    setLoading(true);
    fetch('/api/hero-banners')
      .then(res => res.json())
      .then(data => {
        if (data.success) setBanners(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(initialForm);
    setBannerFile(null);
    setBannerPreview(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (b) => {
    setEditingId(b.id);
    setForm({
      title_hi: b.title_hi || '',
      title_en: b.title_en || '',
      subtitle_hi: b.subtitle_hi || '',
      subtitle_en: b.subtitle_en || '',
      button_text_hi: b.button_text_hi || 'विस्तार से जानें',
      button_text_en: b.button_text_en || 'Learn More',
      button_link: b.button_link || '/events',
      display_order: b.display_order || 1,
      is_active: !!b.is_active
    });
    setBannerPreview(b.image_url);
    setBannerFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    const formData = new FormData();
    Object.keys(form).forEach(key => formData.append(key, form[key]));
    if (bannerFile) formData.append('image', bannerFile);

    try {
      const url = editingId ? `/api/hero-banners/${editingId}` : '/api/hero-banners';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, { method, body: formData });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setModalOpen(false);
        fetchBanners();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सहेजने में त्रुटि', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('क्या आप इस बैनर को हटाना चाहते हैं?')) return;
    try {
      const res = await fetch(`/api/hero-banners/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchBanners();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout title="होमपेज बैनर प्रबंधन" subtitle="मुख्य स्लाइडर एवं पोस्टरों का प्रबंधन">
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

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
        <button onClick={handleOpenAdd} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.92rem' }}>
          <PlusIcon size={16} color="var(--white)" />
          <span>नया बैनर जोड़ें</span>
        </button>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>तस्वीर</th>
              <th>शीर्षक (Title)</th>
              <th>उपशीर्षक (Subtitle)</th>
              <th>बटन लिंक</th>
              <th>क्रम (Order)</th>
              <th>स्थिति</th>
              <th>क्रियाएं</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
            ) : banners.length === 0 ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>कोई बैनर नहीं है।</td></tr>
            ) : (
              banners.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div style={{ position: 'relative', width: 90, height: 50, borderRadius: '4px', overflow: 'hidden', background: '#331010' }}>
                      <Image src={b.image_url} alt={b.title_hi} fill style={{ objectFit: 'cover' }} />
                    </div>
                  </td>
                  <td><b>{b.title_hi}</b></td>
                  <td>{b.subtitle_hi?.slice(0, 50)}...</td>
                  <td><code>{b.button_link}</code></td>
                  <td>{b.display_order}</td>
                  <td>
                    <span className={`peeth-badge ${b.is_active ? 'badge-gold' : 'badge-maroon'}`}>
                      {b.is_active ? 'सक्रिय' : 'निष्क्रिय'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleOpenEdit(b)} style={{ background: 'var(--cream)', border: '1px solid var(--gold)', padding: '5px 8px', borderRadius: '4px' }}>
                        <EditIcon size={14} color="var(--brown)" />
                      </button>
                      <button onClick={() => handleDelete(b.id)} style={{ background: '#FFEBEE', border: '1px solid #EF9A9A', padding: '5px 8px', borderRadius: '4px' }}>
                        <TrashIcon size={14} color="#C62828" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto', padding: '30px', border: '2px solid var(--gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '12px', marginBottom: '20px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>{editingId ? 'बैनर संपादित करें' : 'नया बैनर जोड़ें'}</h3>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <BilingualInput
                labelHi="शीर्षक (हिन्दी)"
                labelEn="Title (English)"
                valueHi={form.title_hi}
                valueEn={form.title_en}
                onChangeHi={val => setForm(prev => ({ ...prev, title_hi: val }))}
                onChangeEn={val => setForm(prev => ({ ...prev, title_en: val }))}
                required
              />

              <TranslatableInput
                label="उपशीर्षक (Subtitle)"
                type="textarea"
                rows={2}
                value={form.subtitle_hi}
                onChange={val => setForm(prev => ({ ...prev, subtitle_hi: val }))}
                placeholder="बैनर का संक्षिप्त विवरण लिखें..."
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '14px' }}>
                <div>
                  <TranslatableInput
                    label="बटन टेक्स्ट (Button Text)"
                    value={form.button_text_hi}
                    onChange={val => setForm(prev => ({ ...prev, button_text_hi: val }))}
                    placeholder="उदा. कथा विवरण देखें"
                    compact
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>बटन लिंक (URL)</label>
                  <input type="text" value={form.button_link} onChange={e => setForm({ ...form, button_link: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '6px' }}>बैनर तस्वीर (Image — चुनने पर फ्रेम/क्रॉप टूल खुलेगा)</label>
                <input type="file" accept="image/*" onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setRawCropFile(file);
                    e.target.value = '';
                  }
                }} />
                {bannerPreview && (
                  <div style={{ position: 'relative', width: 220, height: 93, marginTop: '10px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--gold)' }}>
                    <Image src={bannerPreview} alt="Preview" fill style={{ objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} />
                <span>बैनर सक्रिय रखें (Active)</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setModalOpen(false)} style={{ padding: '8px 18px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 24px' }}>सहेजें</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {rawCropFile && (
        <ImageCropperModal
          file={rawCropFile}
          defaultPreset="hero"
          title="हीरो बैनर फ्रेम एवं क्रॉप (Hero Banner Crop)"
          onCancel={() => setRawCropFile(null)}
          onConfirm={(croppedFile, previewUrl) => {
            setBannerFile(croppedFile);
            setBannerPreview(previewUrl);
            setRawCropFile(null);
          }}
        />
      )}
    </AdminLayout>
  );
}
