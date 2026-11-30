'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { PlusIcon, EditIcon, TrashIcon, VideoIcon, CloseIcon, YoutubeIcon } from '../../../components/Icons';

export default function AdminVideosPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, title: '' });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const initialForm = {
    title_hi: '',
    title_en: '',
    description_hi: '',
    description_en: '',
    youtube_url: '',
    is_featured: false,
    display_order: 0,
    is_published: true
  };

  const [form, setForm] = useState(initialForm);

  const fetchVideos = () => {
    setLoading(true);
    fetch('/api/videos')
      .then(res => res.json())
      .then(data => {
        if (data.success) setVideos(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(initialForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (v) => {
    setEditingId(v.id);
    setForm({
      title_hi: v.title_hi || '',
      title_en: v.title_en || '',
      description_hi: v.description_hi || '',
      description_en: v.description_en || '',
      youtube_url: v.youtube_url || '',
      is_featured: !!v.is_featured,
      display_order: v.display_order || 0,
      is_published: !!v.is_published
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    try {
      const url = editingId ? `/api/videos/${editingId}` : '/api/videos';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();

      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setModalOpen(false);
        fetchVideos();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सहेजने में त्रुटि', type: 'error' });
    }
  };

  const confirmDelete = async () => {
    if (!deleteModal.id) return;
    try {
      const res = await fetch(`/api/videos/${deleteModal.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setDeleteModal({ open: false, id: null, title: '' });
        fetchVideos();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      }
    } catch (err) {
      setMsg({ text: 'त्रुटि', type: 'error' });
    }
  };

  return (
    <AdminLayout title="यूट्यूब वीडियो प्रबंधन" subtitle="सत्संग, कलश यात्रा एवं कथा वीडियो का प्रबंधन">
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

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            कुल वीडियो: <b>{videos.length}</b>
          </span>
        </div>

        <button onClick={handleOpenAdd} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.92rem' }}>
          <PlusIcon size={16} color="var(--white)" />
          <span>नया वीडियो जोड़ें</span>
        </button>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>थंबनेल</th>
              <th>वीडियो शीर्षक</th>
              <th>Video ID</th>
              <th>मुख्य पृष्ठ (Featured)</th>
              <th>स्थिति</th>
              <th>क्रियाएं</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
            ) : videos.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>कोई वीडियो नहीं मिला।</td></tr>
            ) : (
              videos.map((v) => (
                <tr key={v.id}>
                  <td>
                    <div style={{ position: 'relative', width: 70, height: 45, borderRadius: '4px', overflow: 'hidden', background: '#000' }}>
                      <Image src={v.thumbnail_url || `https://i.ytimg.com/vi/${v.video_id}/hqdefault.jpg`} alt={v.title_hi} fill style={{ objectFit: 'cover' }} />
                    </div>
                  </td>
                  <td>
                    <b style={{ color: 'var(--maroon)' }}>{v.title_hi}</b>
                  </td>
                  <td>
                    <code style={{ background: '#ECE6DE', padding: '2px 6px', borderRadius: '4px', fontSize: '0.85rem' }}>{v.video_id}</code>
                  </td>
                  <td>
                    {v.is_featured ? <span className="peeth-badge badge-saffron">हाँ (Featured)</span> : '—'}
                  </td>
                  <td>
                    <span className={`peeth-badge ${v.is_published ? 'badge-gold' : 'badge-maroon'}`}>
                      {v.is_published ? 'सक्रिय' : 'निष्क्रिय'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleOpenEdit(v)} style={{ background: 'var(--cream)', border: '1px solid var(--gold)', padding: '5px 8px', borderRadius: '4px' }}>
                        <EditIcon size={14} color="var(--brown)" />
                      </button>
                      <button onClick={() => setDeleteModal({ open: true, id: v.id, title: v.title_hi })} style={{ background: '#FFEBEE', border: '1px solid #EF9A9A', padding: '5px 8px', borderRadius: '4px' }}>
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
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '30px', border: '2px solid var(--gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '14px', marginBottom: '20px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>{editingId ? 'वीडियो संपादित करें' : 'नया YouTube वीडियो जोड़ें'}</h3>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>YouTube वीडियो URL अथवा Video ID *</label>
                <input
                  type="text"
                  required
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  value={form.youtube_url}
                  onChange={e => setForm({ ...form, youtube_url: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>वीडियो शीर्षक (हिन्दी) *</label>
                <input type="text" required value={form.title_hi} onChange={e => setForm({ ...form, title_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>Title (English)</label>
                <input type="text" value={form.title_en} onChange={e => setForm({ ...form, title_en: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>विवरण (Description)</label>
                <textarea rows={3} value={form.description_hi} onChange={e => setForm({ ...form, description_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>

              <div style={{ display: 'flex', gap: '20px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.is_featured} onChange={e => setForm({ ...form, is_featured: e.target.checked })} />
                  <span>मुख्य पृष्ठ पर हाइलाइट करें (Featured)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.is_published} onChange={e => setForm({ ...form, is_published: e.target.checked })} />
                  <span>वेबसाइट पर प्रकाशित करें</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setModalOpen(false)} style={{ padding: '8px 18px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 24px' }}>सहेजें</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal.open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', padding: '24px', maxWidth: '420px', width: '100%', textAlign: 'center' }}>
            <h3 style={{ color: '#C62828', marginBottom: '10px' }}>हटाने की पुष्टि करें</h3>
            <p style={{ marginBottom: '20px' }}>क्या आप वीडियो "<b>{deleteModal.title}</b>" को हटाना चाहते हैं?</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button onClick={() => setDeleteModal({ open: false, id: null, title: '' })} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #D6CEBE' }}>रद्द करें</button>
              <button onClick={confirmDelete} style={{ padding: '8px 20px', borderRadius: '6px', background: '#C62828', color: '#FFF' }}>हटाएं</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
