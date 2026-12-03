'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { PlusIcon, EditIcon, TrashIcon, CloseIcon, HeartHandshakeIcon, UserIcon } from '../../../components/Icons';
import BilingualInput from '../../../components/BilingualInput';
import ImageCropperModal from '../../../components/ImageCropperModal';

export default function AdminSevaPage() {
  const [activeTab, setActiveTab] = useState('requirements'); // 'requirements' | 'volunteers'
  const [requirements, setRequirements] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const initialForm = {
    category: 'gauseva',
    title_hi: '',
    title_en: '',
    description_hi: '',
    description_en: '',
    estimated_budget: '',
    target_amount: '',
    raised_amount: 0,
    status: 'active',
    is_published: true,
    display_order: 0
  };

  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [cropFile, setCropFile] = useState(null);

  const fetchRequirements = () => {
    setLoading(true);
    fetch('/api/seva')
      .then(res => res.json())
      .then(data => {
        if (data.success) setRequirements(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const fetchVolunteers = () => {
    setLoading(true);
    fetch('/api/seva/volunteers/list')
      .then(res => res.json())
      .then(data => {
        if (data.success) setVolunteers(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    if (activeTab === 'requirements') fetchRequirements();
    else fetchVolunteers();
  }, [activeTab]);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(initialForm);
    setImageFile(null);
    setImagePreview(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setForm({
      category: item.category || 'gauseva',
      title_hi: item.title_hi || '',
      title_en: item.title_en || '',
      description_hi: item.description_hi || '',
      description_en: item.description_en || '',
      estimated_budget: item.estimated_budget || '',
      target_amount: item.target_amount || '',
      raised_amount: item.raised_amount || 0,
      status: item.status || 'active',
      is_published: !!item.is_published,
      display_order: item.display_order || 0
    });
    setImagePreview(item.image_url);
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    const formData = new FormData();
    Object.keys(form).forEach(k => formData.append(k, form[k]));
    if (imageFile) formData.append('image', imageFile);

    try {
      const url = editingId ? `/api/seva/${editingId}` : '/api/seva';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, { method, body: formData });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setModalOpen(false);
        fetchRequirements();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'त्रुटि', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('क्या आप इस सेवा आवश्यकता को हटाना चाहते हैं?')) return;
    try {
      const res = await fetch(`/api/seva/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchRequirements();
    } catch (err) {
      console.error(err);
    }
  };

  const updateVolunteerStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/seva/volunteers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) fetchVolunteers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout title="सेवा एवं आवश्यकताएँ प्रबंधन" subtitle="गौ सेवा, अन्नदान एवं स्वयंसेवक आवेदनों का प्रबंधन">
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

      {/* Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setActiveTab('requirements')}
            style={{
              padding: '8px 20px',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: 600,
              background: activeTab === 'requirements' ? 'var(--maroon)' : 'var(--white)',
              color: activeTab === 'requirements' ? 'var(--white)' : 'var(--brown)',
              border: '1px solid #D6CEBE'
            }}
          >
            सेवा आवश्यकताएं ({requirements.length})
          </button>

          <button
            onClick={() => setActiveTab('volunteers')}
            style={{
              padding: '8px 20px',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: 600,
              background: activeTab === 'volunteers' ? 'var(--maroon)' : 'var(--white)',
              color: activeTab === 'volunteers' ? 'var(--white)' : 'var(--brown)',
              border: '1px solid #D6CEBE'
            }}
          >
            स्वयंसेवक आवेदन ({volunteers.length})
          </button>
        </div>

        {activeTab === 'requirements' && (
          <button onClick={handleOpenAdd} className="btn-primary" style={{ padding: '8px 20px' }}>
            <PlusIcon size={16} color="var(--white)" />
            <span>नई सेवा आवश्यकता जोड़ें</span>
          </button>
        )}
      </div>

      {/* Tab 1: Requirements Table */}
      {activeTab === 'requirements' && (
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>तस्वीर</th>
                <th>श्रेणी</th>
                <th>सेवा शीर्षक</th>
                <th>लक्ष्य राशि (Target)</th>
                <th>प्राप्त राशि (Raised)</th>
                <th>स्थिति (Status)</th>
                <th>क्रियाएं</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
              ) : requirements.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>कोई सेवा आवश्यकता नहीं मिली।</td></tr>
              ) : (
                requirements.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div style={{ position: 'relative', width: 60, height: 40, borderRadius: '4px', overflow: 'hidden', background: '#331010' }}>
                        <Image src={item.image_url || '/images/crowd-katha-1.png'} alt={item.title_hi} fill style={{ objectFit: 'cover' }} />
                      </div>
                    </td>
                    <td><span className="peeth-badge badge-maroon">{item.category}</span></td>
                    <td><b>{item.title_hi}</b></td>
                    <td>₹{Number(item.target_amount || 0).toLocaleString('en-IN')}</td>
                    <td style={{ color: '#2E7D32', fontWeight: 600 }}>₹{Number(item.raised_amount || 0).toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`peeth-badge ${item.status === 'active' ? 'badge-gold' : 'badge-maroon'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => handleOpenEdit(item)} style={{ background: 'var(--cream)', border: '1px solid var(--gold)', padding: '5px 8px', borderRadius: '4px' }}>
                          <EditIcon size={14} color="var(--brown)" />
                        </button>
                        <button onClick={() => handleDelete(item.id)} style={{ background: '#FFEBEE', border: '1px solid #EF9A9A', padding: '5px 8px', borderRadius: '4px' }}>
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
      )}

      {/* Tab 2: Volunteers Table */}
      {activeTab === 'volunteers' && (
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>नाम</th>
                <th>मोबाइल</th>
                <th>ईमेल</th>
                <th>नगर / राज्य</th>
                <th>सेवा रुचि</th>
                <th>संदेश</th>
                <th>स्थिति बदलें</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
              ) : volunteers.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>कोई स्वयंसेवक आवेदन नहीं है।</td></tr>
              ) : (
                volunteers.map(v => (
                  <tr key={v.id}>
                    <td><b>{v.full_name}</b></td>
                    <td><a href={`tel:${v.phone}`}>{v.phone}</a></td>
                    <td>{v.email || '—'}</td>
                    <td>{v.city || '—'} {v.state ? `(${v.state})` : ''}</td>
                    <td><span className="peeth-badge badge-gold">{v.seva_interest}</span></td>
                    <td style={{ maxWidth: '220px', fontSize: '0.85rem' }}>{v.message || '—'}</td>
                    <td>
                      <select
                        value={v.status}
                        onChange={e => updateVolunteerStatus(v.id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #D6CEBE', fontSize: '0.85rem', background: '#FFF' }}
                      >
                        <option value="new">नया (New)</option>
                        <option value="contacted">संपर्क किया (Contacted)</option>
                        <option value="approved">स्वीकृत (Approved)</option>
                        <option value="rejected">अस्वीकृत (Rejected)</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal for Seva Form */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto', padding: '30px', border: '2px solid var(--gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '12px', marginBottom: '20px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>{editingId ? 'सेवा आवश्यकता संपादित करें' : 'नई सेवा आवश्यकता जोड़ें'}</h3>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>श्रेणी (Category) *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF' }}
                  >
                    <option value="gauseva">गौ सेवा (Gau Seva)</option>
                    <option value="annadan">अन्नदान सेवा (Annadan)</option>
                    <option value="santseva">संत सेवा (Sant Seva)</option>
                    <option value="shiksha">शिक्षा एवं गुरुकुल (Vedic Gurukul)</option>
                    <option value="mandir_ashram">मंदिर एवं आश्रम (Mandir & Ashram)</option>
                    <option value="dharmik_aayojan">धार्मिक आयोजन (Events)</option>
                    <option value="samajik">सामाजिक सेवा (Social Welfare)</option>
                    <option value="other">अन्य आवश्यकताएँ (Other)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>स्थिति (Status)</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF' }}
                  >
                    <option value="active">सक्रिय (Active)</option>
                    <option value="urgent">अति आवश्यक (Urgent)</option>
                    <option value="completed">पूर्ण (Completed)</option>
                  </select>
                </div>
              </div>

              <BilingualInput
                labelHi="सेवा आवश्यकता शीर्षक (हिन्दी)"
                labelEn="Seva Title (English)"
                valueHi={form.title_hi}
                valueEn={form.title_en}
                onChangeHi={val => setForm(f => ({ ...f, title_hi: val }))}
                onChangeEn={val => setForm(f => ({ ...f, title_en: val }))}
                required
                placeholderHi="जैसे: नित्य गौ ग्रास एवं चारा व्यवस्था"
                placeholderEn="e.g.: Daily Gau Seva and Fodder Support"
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>लक्ष्य राशि ₹ (Target Amount)</label>
                  <input type="number" value={form.target_amount} onChange={e => setForm({ ...form, target_amount: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>प्राप्त राशि ₹ (Raised Amount)</label>
                  <input type="number" value={form.raised_amount} onChange={e => setForm({ ...form, raised_amount: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
                </div>
              </div>

              <BilingualInput
                labelHi="विस्तृत विवरण (हिन्दी)"
                labelEn="Detailed Description (English)"
                valueHi={form.description_hi}
                valueEn={form.description_en}
                onChangeHi={val => setForm(f => ({ ...f, description_hi: val }))}
                onChangeEn={val => setForm(f => ({ ...f, description_en: val }))}
                type="textarea"
                rows={3}
                placeholderHi="सेवा का पावन विवरण..."
                placeholderEn="Details of seva requirement..."
              />

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>फोटो (Image — फ्रेम एवं क्रॉप विकल्प सहित)</label>
                <input type="file" accept="image/*" onChange={e => {
                  const file = e.target.files[0];
                  if (file) {
                    setCropFile(file);
                    e.target.value = '';
                  }
                }} />
                {imagePreview && (
                  <div style={{ position: 'relative', width: 140, height: 140, marginTop: '8px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--gold)', background: '#2B0808' }}>
                    <Image src={imagePreview} alt="Preview" fill style={{ objectFit: 'contain' }} />
                  </div>
                )}
              </div>

              {cropFile && (
                <ImageCropperModal
                  file={cropFile}
                  defaultPreset="square"
                  title="सेवा तस्वीर फ्रेम एवं क्रॉप (Seva Image Crop)"
                  onCancel={() => setCropFile(null)}
                  onConfirm={(croppedFile, previewUrl) => {
                    setImageFile(croppedFile);
                    setImagePreview(previewUrl);
                    setCropFile(null);
                  }}
                />
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setModalOpen(false)} style={{ padding: '8px 18px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 24px' }}>सहेजें</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
