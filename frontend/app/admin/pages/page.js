'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { EditIcon, DocumentIcon, CloseIcon } from '../../../components/Icons';

export default function AdminPagesPage() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [featuredFile, setFeaturedFile] = useState(null);
  const [featuredPreview, setFeaturedPreview] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const fetchPages = () => {
    setLoading(true);
    fetch('/api/pages')
      .then(res => res.json())
      .then(data => {
        if (data.success) setPages(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleEditClick = (slug) => {
    fetch(`/api/pages/${slug}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setSelectedSlug(slug);
          setEditForm(data.data);
          setFeaturedPreview(data.data.featured_image);
          setFeaturedFile(null);
        }
      });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    const formData = new FormData();
    formData.append('title_hi', editForm.title_hi);
    formData.append('title_en', editForm.title_en);
    formData.append('subtitle_hi', editForm.subtitle_hi || '');
    formData.append('subtitle_en', editForm.subtitle_en || '');
    formData.append('content_hi', editForm.content_hi);
    formData.append('content_en', editForm.content_en);
    formData.append('meta_title', editForm.meta_title || '');
    formData.append('meta_description', editForm.meta_description || '');
    formData.append('is_published', editForm.is_published ? '1' : '0');

    if (featuredFile) {
      formData.append('featured_image', featuredFile);
    }

    try {
      const res = await fetch(`/api/pages/${selectedSlug}`, { method: 'PUT', body: formData });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setSelectedSlug(null);
        setEditForm(null);
        fetchPages();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सहेजने में त्रुटि', type: 'error' });
    }
  };

  return (
    <AdminLayout title="वेबसाइट पृष्ठ प्रबंधन (Pages)" subtitle="हमारे बारे में, महाराज श्री, श्रीमद्भागवत कथा एवं सेवा पृष्ठों का संपादन">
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

      {/* Pages Table */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto', marginBottom: '30px' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>स्लग (Slug)</th>
              <th>पृष्ठ शीर्षक (हिन्दी)</th>
              <th>Page Title (English)</th>
              <th>उपशीर्षक</th>
              <th>स्थिति</th>
              <th>क्रिया (Action)</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
            ) : (
              pages.map(p => (
                <tr key={p.id}>
                  <td><code>/{p.slug}</code></td>
                  <td><b style={{ color: 'var(--maroon)' }}>{p.title_hi}</b></td>
                  <td>{p.title_en}</td>
                  <td>{p.subtitle_hi?.slice(0, 45)}...</td>
                  <td>
                    <span className={`peeth-badge ${p.is_published ? 'badge-gold' : 'badge-maroon'}`}>
                      {p.is_published ? 'प्रकाशित' : 'अप्रकाशित'}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleEditClick(p.slug)}
                      className="btn-primary"
                      style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                    >
                      <EditIcon size={14} color="var(--white)" />
                      <span>सामग्री संपादित करें</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Form Modal */}
      {selectedSlug && editForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '850px', maxHeight: '90vh', overflowY: 'auto', padding: '30px', border: '2px solid var(--gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '14px', marginBottom: '20px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>पृष्ठ संपादन: /{selectedSlug}</h3>
              <button onClick={() => setSelectedSlug(null)} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>पृष्ठ शीर्षक (हिन्दी) *</label>
                  <input type="text" required value={editForm.title_hi} onChange={e => setEditForm({ ...editForm, title_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>Page Title (English) *</label>
                  <input type="text" required value={editForm.title_en} onChange={e => setEditForm({ ...editForm, title_en: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>उपशीर्षक (हिन्दी)</label>
                <input type="text" value={editForm.subtitle_hi || ''} onChange={e => setEditForm({ ...editForm, subtitle_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>पृष्ठ की मुख्य सामग्री (हिन्दी - HTML समर्थित) *</label>
                <textarea rows={8} required value={editForm.content_hi} onChange={e => setEditForm({ ...editForm, content_hi: e.target.value })} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #D6CEBE', fontFamily: 'monospace', fontSize: '0.9rem' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>Main Content (English - HTML supported) *</label>
                <textarea rows={6} required value={editForm.content_en} onChange={e => setEditForm({ ...editForm, content_en: e.target.value })} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #D6CEBE', fontFamily: 'monospace', fontSize: '0.9rem' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>पृष्ठ मुख्य चित्र (Featured Image)</label>
                <input type="file" accept="image/*" onChange={e => {
                  const file = e.target.files[0];
                  if (file) {
                    setFeaturedFile(file);
                    setFeaturedPreview(URL.createObjectURL(file));
                  }
                }} />
                {featuredPreview && (
                  <div style={{ position: 'relative', width: 140, height: 85, marginTop: '8px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--gold)' }}>
                    <Image src={featuredPreview} alt="Preview" fill style={{ objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setSelectedSlug(null)} style={{ padding: '8px 18px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 24px' }}>सहेजें एवं प्रकाशित करें</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
