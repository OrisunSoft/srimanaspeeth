'use client';
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import { PlusIcon, EditIcon, TrashIcon, BellIcon, CloseIcon, DocumentIcon } from '../../../components/Icons';
import { formatAdminDate } from '../../../lib/formatters';
import BilingualInput from '../../../components/BilingualInput';

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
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
    external_link: '',
    is_important: false,
    priority: 1,
    expiry_date: '',
    is_published: true
  };

  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);

  const fetchNotices = () => {
    setLoading(true);
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        if (data.success) setNotifications(data.data);
        setLoading(false);
      })
      .catch(err => setLoading(false));
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(initialForm);
    setFile(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title_hi: item.title_hi || '',
      title_en: item.title_en || '',
      description_hi: item.description_hi || '',
      description_en: item.description_en || '',
      external_link: item.external_link || '',
      is_important: !!item.is_important,
      priority: item.priority || 1,
      expiry_date: item.expiry_date ? item.expiry_date.split('T')[0] : '',
      is_published: !!item.is_published
    });
    setFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    const formData = new FormData();
    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });
    if (file) {
      formData.append('attachment', file);
    }

    try {
      const url = editingId ? `/api/notifications/${editingId}` : '/api/notifications';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, { method, body: formData });
      const data = await res.json();

      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setModalOpen(false);
        fetchNotices();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सर्वर त्रुटि', type: 'error' });
    }
  };

  const confirmDelete = async () => {
    if (!deleteModal.id) return;
    try {
      const res = await fetch(`/api/notifications/${deleteModal.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setDeleteModal({ open: false, id: null, title: '' });
        fetchNotices();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'हटाने में त्रुटि', type: 'error' });
    }
  };

  return (
    <AdminLayout title="सूचना एवं समाचार प्रबंधन" subtitle="स्क्रॉलिंग मार्की, समाचार एवं अटैचमेंट का प्रबंधन">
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
          <span>नई सूचना प्रकाशित करें</span>
        </button>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>शीर्षक (Title)</th>
              <th>मार्की बैनर?</th>
              <th>प्राथमिकता</th>
              <th>संलग्नक PDF</th>
              <th>वैधता तिथि</th>
              <th>स्थिति</th>
              <th>क्रियाएं</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
            ) : notifications.length === 0 ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>कोई सूचना नहीं है।</td></tr>
            ) : (
              notifications.map((item) => (
                <tr key={item.id}>
                  <td>
                    <b style={{ color: 'var(--maroon)' }}>{item.title_hi}</b>
                  </td>
                  <td>
                    {item.is_important ? (
                      <span className="peeth-badge badge-saffron">हाँ (Marquee)</span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>नहीं</span>
                    )}
                  </td>
                  <td>{item.priority}</td>
                  <td>
                    {item.attachment_pdf ? (
                      <a href={item.attachment_pdf} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--saffron)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <DocumentIcon size={14} color="var(--saffron)" />
                        <span>PDF</span>
                      </a>
                    ) : '—'}
                  </td>
                  <td>{item.expiry_date ? formatAdminDate(item.expiry_date) : 'असीमित'}</td>
                  <td>
                    <span className={`peeth-badge ${item.is_published ? 'badge-gold' : 'badge-maroon'}`}>
                      {item.is_published ? 'सक्रिय' : 'निष्क्रिय'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleOpenEdit(item)} style={{ background: 'var(--cream)', border: '1px solid var(--gold)', padding: '5px 8px', borderRadius: '4px' }}>
                        <EditIcon size={14} color="var(--brown)" />
                      </button>
                      <button onClick={() => setDeleteModal({ open: true, id: item.id, title: item.title_hi })} style={{ background: '#FFEBEE', border: '1px solid #EF9A9A', padding: '5px 8px', borderRadius: '4px' }}>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '14px', marginBottom: '20px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>{editingId ? 'सूचना संपादित करें' : 'नई सूचना जोड़ें'}</h3>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <BilingualInput
                labelHi="सूचना शीर्षक (हिन्दी)"
                labelEn="Notice Title (English)"
                valueHi={form.title_hi}
                valueEn={form.title_en}
                onChangeHi={val => setForm(f => ({ ...f, title_hi: val }))}
                onChangeEn={val => setForm(f => ({ ...f, title_en: val }))}
                required
                placeholderHi="जैसे: आगामी भागवत कथा की सूचना..."
                placeholderEn="e.g.: Notice regarding upcoming Bhagwat Katha..."
              />

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>विस्तृत विवरण</label>
                <textarea rows={3} value={form.description_hi} onChange={e => setForm({ ...form, description_hi: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>प्राथमिकता (Priority)</label>
                  <input type="number" min="1" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>वैधता समाप्ति तिथि</label>
                  <input type="date" value={form.expiry_date} onChange={e => setForm({ ...form, expiry_date: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>संलग्नक PDF फ़ाइल (Optional)</label>
                <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>बाहरी अथवा पृष्ठ लिंक (URL)</label>
                <input type="text" placeholder="/events or https://..." value={form.external_link} onChange={e => setForm({ ...form, external_link: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>

              <div style={{ display: 'flex', gap: '24px', margin: '6px 0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.is_important} onChange={e => setForm({ ...form, is_important: e.target.checked })} />
                  <span>स्क्रॉलिंग मार्की बैनर में दिखाएं</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.is_published} onChange={e => setForm({ ...form, is_published: e.target.checked })} />
                  <span>वेबसाइट पर प्रकाशित करें</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setModalOpen(false)} style={{ padding: '8px 18px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 24px' }}>सुरक्षित करें</button>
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
            <p style={{ marginBottom: '20px' }}>क्या आप सूचना "<b>{deleteModal.title}</b>" को हटाना चाहते हैं?</p>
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
