'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { 
  PlusIcon, 
  EditIcon, 
  TrashIcon, 
  CalendarIcon, 
  MapPinIcon, 
  CloseIcon, 
  CheckIcon, 
  ImagesIcon 
} from '../../../components/Icons';
import { formatAdminDate } from '../../../lib/formatters';
import BilingualInput from '../../../components/BilingualInput';

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, title: '' });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  // Form state
  const initialForm = {
    title_hi: '',
    title_en: '',
    slug: '',
    description_hi: '',
    description_en: '',
    katha_vachak_hi: 'पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज',
    katha_vachak_en: 'Pujya Jagadguru Ramalalacharya Ji Maharaj',
    start_date: '',
    end_date: '',
    daily_timing_hi: 'दोपहर 2:00 बजे से सायं 6:00 बजे तक',
    daily_timing_en: '2:00 PM to 6:00 PM Daily',
    venue_hi: '',
    venue_en: '',
    city_hi: '',
    city_en: '',
    state_hi: 'मध्य प्रदेश',
    state_en: 'Madhya Pradesh',
    address_hi: '',
    address_en: '',
    google_maps_url: '',
    contact_person: '',
    contact_phone: '',
    is_featured: false,
    is_published: true
  };

  const [form, setForm] = useState(initialForm);
  const [posterFile, setPosterFile] = useState(null);
  const [posterPreview, setPosterPreview] = useState(null);

  const fetchEvents = () => {
    setLoading(true);
    let url = '/api/events';
    if (filter === 'upcoming') url += '?status=upcoming';
    if (filter === 'past') url += '?status=past';

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success) setEvents(data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEvents();
  }, [filter]);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(initialForm);
    setPosterFile(null);
    setPosterPreview(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (evt) => {
    setEditingId(evt.id);
    setForm({
      title_hi: evt.title_hi || '',
      title_en: evt.title_en || '',
      slug: evt.slug || '',
      description_hi: evt.description_hi || '',
      description_en: evt.description_en || '',
      katha_vachak_hi: evt.katha_vachak_hi || 'पूज्य जगद्गुरु श्री रामललाचार्य जी महाराज',
      katha_vachak_en: evt.katha_vachak_en || 'Pujya Jagadguru Ramalalacharya Ji Maharaj',
      start_date: evt.start_date ? evt.start_date.split('T')[0] : '',
      end_date: evt.end_date ? evt.end_date.split('T')[0] : '',
      daily_timing_hi: evt.daily_timing_hi || '',
      daily_timing_en: evt.daily_timing_en || '',
      venue_hi: evt.venue_hi || '',
      venue_en: evt.venue_en || '',
      city_hi: evt.city_hi || '',
      city_en: evt.city_en || '',
      state_hi: evt.state_hi || 'मध्य प्रदेश',
      state_en: evt.state_en || 'Madhya Pradesh',
      address_hi: evt.address_hi || '',
      address_en: evt.address_en || '',
      google_maps_url: evt.google_maps_url || '',
      contact_person: evt.contact_person || '',
      contact_phone: evt.contact_phone || '',
      is_featured: !!evt.is_featured,
      is_published: !!evt.is_published
    });
    setPosterPreview(evt.poster_image);
    setPosterFile(null);
    setModalOpen(true);
  };

  const handlePosterChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterFile(file);
      setPosterPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: 'सहेज रहा है...', type: 'info' });

    const formData = new FormData();
    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });
    if (posterFile) {
      formData.append('poster', posterFile);
    }

    try {
      const url = editingId ? `/api/events/${editingId}` : '/api/events';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, { method, body: formData });
      const data = await res.json();

      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setModalOpen(false);
        fetchEvents();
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
      const res = await fetch(`/api/events/${deleteModal.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setDeleteModal({ open: false, id: null, title: '' });
        fetchEvents();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'हटाने में त्रुटि', type: 'error' });
    }
  };

  return (
    <AdminLayout title="कार्यक्रम प्रबंधन (Events)" subtitle="कथा आयोजनों, तिथियों एवं पोस्टरों का प्रबंधन">
      {/* Top Banner Alert */}
      {msg.text && (
        <div style={{
          padding: '12px 18px',
          borderRadius: '8px',
          marginBottom: '20px',
          background: msg.type === 'success' ? '#E8F5E9' : msg.type === 'error' ? '#FFEBEE' : '#E3F2FD',
          color: msg.type === 'success' ? '#2E7D32' : msg.type === 'error' ? '#C62828' : '#1565C0',
          border: '1px solid currentColor',
          fontWeight: 600
        }}>
          {msg.text}
        </div>
      )}

      {/* Action Header & Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { id: 'all', label: 'सभी कार्यक्रम' },
            { id: 'upcoming', label: 'आगामी कथाएं' },
            { id: 'past', label: 'संपन्न कथाएं' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '0.88rem',
                fontWeight: 600,
                background: filter === t.id ? 'var(--maroon)' : 'var(--white)',
                color: filter === t.id ? 'var(--white)' : 'var(--brown)',
                border: '1px solid #D6CEBE'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary"
          style={{ padding: '10px 20px', fontSize: '0.92rem' }}
        >
          <PlusIcon size={16} color="var(--white)" />
          <span>नया कार्यक्रम जोड़ें</span>
        </button>
      </div>

      {/* Events Table */}
      <div style={{
        background: 'var(--white)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid #ECE6DE',
        overflowX: 'auto'
      }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>पोस्टर</th>
              <th>कार्यक्रम शीर्षक</th>
              <th>स्थान / नगर</th>
              <th>आरंभ तिथि</th>
              <th>समाप्ति तिथि</th>
              <th>प्रकाशन स्थिति</th>
              <th>क्रियाएं (Actions)</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>लोड हो रहा है...</td>
              </tr>
            ) : events.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>कोई कार्यक्रम नहीं मिला।</td>
              </tr>
            ) : (
              events.map((evt) => (
                <tr key={evt.id}>
                  <td>
                    <div style={{ position: 'relative', width: 60, height: 42, borderRadius: '4px', overflow: 'hidden', background: '#331010' }}>
                      <Image
                        src={evt.poster_image || '/images/hero-maharaj-banner.jpg'}
                        alt={evt.title_hi}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  </td>
                  <td>
                    <b style={{ color: 'var(--maroon)', display: 'block' }}>{evt.title_hi}</b>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/{evt.slug}</span>
                  </td>
                  <td>{evt.city_hi} ({evt.state_hi})</td>
                  <td>{formatAdminDate(evt.start_date)}</td>
                  <td>{formatAdminDate(evt.end_date)}</td>
                  <td>
                    <span className={`peeth-badge ${evt.is_published ? 'badge-gold' : 'badge-maroon'}`}>
                      {evt.is_published ? 'प्रकाशित (Active)' : 'अप्रकाशित'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handleOpenEdit(evt)}
                        title="संपादित करें"
                        style={{
                          background: 'var(--cream)',
                          border: '1px solid var(--gold)',
                          padding: '6px 10px',
                          borderRadius: '4px',
                          color: 'var(--brown)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.8rem'
                        }}
                      >
                        <EditIcon size={14} color="var(--brown)" />
                        <span>एडिट</span>
                      </button>

                      <button
                        onClick={() => setDeleteModal({ open: true, id: evt.id, title: evt.title_hi })}
                        title="हटाएं"
                        style={{
                          background: '#FFEBEE',
                          border: '1px solid #EF9A9A',
                          padding: '6px 10px',
                          borderRadius: '4px',
                          color: '#C62828',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.8rem'
                        }}
                      >
                        <TrashIcon size={14} color="#C62828" />
                        <span>हटाएं</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Event Modal */}
      {modalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            background: 'var(--white)',
            borderRadius: 'var(--radius-lg)',
            width: '100%',
            maxWidth: '800px',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '30px',
            border: '2px solid var(--gold)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '16px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--maroon)', margin: 0 }}>
                {editingId ? 'कार्यक्रम विवरण संपादित करें' : 'नया कार्यक्रम जोड़ें'}
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent' }}>
                <CloseIcon size={20} color="var(--text-muted)" />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <BilingualInput
                labelHi="कार्यक्रम शीर्षक (हिन्दी)"
                labelEn="Event Title (English)"
                valueHi={form.title_hi}
                valueEn={form.title_en}
                onChangeHi={val => setForm(f => ({ ...f, title_hi: val }))}
                onChangeEn={val => setForm(f => ({ ...f, title_en: val }))}
                required
                placeholderHi="जैसे: श्रीमद्भागवत कथा ज्ञान महायज्ञ"
                placeholderEn="e.g.: Shrimad Bhagwat Katha Gyan Mahayagya"
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    आरंभ तिथि (Start Date) *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.start_date}
                    onChange={e => setForm({ ...form, start_date: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    समाप्ति तिथि (End Date) *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.end_date}
                    onChange={e => setForm({ ...form, end_date: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    दैनिक समय (Timing)
                  </label>
                  <input
                    type="text"
                    value={form.daily_timing_hi}
                    onChange={e => setForm({ ...form, daily_timing_hi: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    आयोजन स्थल (Venue Name) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.venue_hi}
                    onChange={e => setForm({ ...form, venue_hi: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    नगर / शहर (City) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city_hi}
                    onChange={e => setForm({ ...form, city_hi: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    राज्य (State)
                  </label>
                  <input
                    type="text"
                    value={form.state_hi}
                    onChange={e => setForm({ ...form, state_hi: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  पूर्ण पता (Full Address)
                </label>
                <input
                  type="text"
                  value={form.address_hi}
                  onChange={e => setForm({ ...form, address_hi: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    गूगल मैप लिंक (Google Maps URL)
                  </label>
                  <input
                    type="url"
                    value={form.google_maps_url}
                    onChange={e => setForm({ ...form, google_maps_url: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                    संपर्क व्यक्ति व नंबर (Contact Phone)
                  </label>
                  <input
                    type="text"
                    value={form.contact_phone}
                    onChange={e => setForm({ ...form, contact_phone: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
                  />
                </div>
              </div>

              <BilingualInput
                labelHi="कथा का विस्तृत विवरण (हिन्दी)"
                labelEn="Event Description (English)"
                valueHi={form.description_hi}
                valueEn={form.description_en}
                onChangeHi={val => setForm(f => ({ ...f, description_hi: val }))}
                onChangeEn={val => setForm(f => ({ ...f, description_en: val }))}
                type="textarea"
                rows={4}
                placeholderHi="कथा का पावन विवरण दर्ज करें..."
                placeholderEn="Enter detailed katha description..."
              />

              {/* Poster Upload & Preview */}
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
                  कथा पोस्टर (Poster Image)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePosterChange}
                  style={{ marginBottom: '8px' }}
                />
                {posterPreview && (
                  <div style={{ position: 'relative', width: 140, height: 90, borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--gold)' }}>
                    <Image src={posterPreview} alt="Preview" fill style={{ objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              {/* Switches */}
              <div style={{ display: 'flex', gap: '24px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={form.is_published}
                    onChange={e => setForm({ ...form, is_published: e.target.checked })}
                  />
                  <span>वेबसाइट पर प्रकाशित करें (Published)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={e => setForm({ ...form, is_featured: e.target.checked })}
                  />
                  <span>मुख्य पृष्ठ पर हाइलाइट करें (Featured)</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}
                >
                  रद्द करें
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '10px 24px' }}
                >
                  <span>{editingId ? 'अपडेट सुरक्षित करें' : 'कार्यक्रम प्रकाशित करें'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            background: 'var(--white)',
            borderRadius: 'var(--radius-md)',
            padding: '28px',
            maxWidth: '450px',
            width: '100%',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#C62828', fontSize: '1.25rem', marginBottom: '12px' }}>
              हटाने की पुष्टि करें (Confirm Delete)
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: '24px' }}>
              क्या आप वाकई कार्यक्रम "<b>{deleteModal.title}</b>" को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
              <button
                onClick={() => setDeleteModal({ open: false, id: null, title: '' })}
                style={{ padding: '8px 20px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}
              >
                रद्द करें
              </button>
              <button
                onClick={confirmDelete}
                style={{ padding: '8px 24px', borderRadius: '6px', background: '#C62828', color: '#FFF', fontWeight: 600 }}
              >
                हाँ, हटाएं
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
