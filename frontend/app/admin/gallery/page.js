'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { PlusIcon, TrashIcon, EditIcon, ImagesIcon, CloseIcon } from '../../../components/Icons';
import BilingualInput from '../../../components/BilingualInput';
import TranslatableInput from '../../../components/TranslatableInput';
import ImageCropperModal from '../../../components/ImageCropperModal';

export default function AdminGalleryPage() {
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [selectedCat, setSelectedCat] = useState('all');
  const [loading, setLoading] = useState(true);
  const [uploadModal, setUploadModal] = useState(false);
  const [categoryModal, setCategoryModal] = useState(false);
  const [editPhoto, setEditPhoto] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  // Upload Form
  const [uploadFiles, setUploadFiles] = useState([]);
  const [croppedPreviews, setCroppedPreviews] = useState([]);
  const [cropQueue, setCropQueue] = useState([]);
  const [uploadCategory, setUploadCategory] = useState('');
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploadFeatured, setUploadFeatured] = useState(false);

  // New Category Form
  const [newCatHi, setNewCatHi] = useState('');
  const [newCatEn, setNewCatEn] = useState('');

  const loadData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/gallery/categories').then(r => r.json()),
      fetch(`/api/gallery/images${selectedCat !== 'all' ? `?category_id=${selectedCat}` : ''}`).then(r => r.json())
    ]).then(([cData, iData]) => {
      if (cData.success) setCategories(cData.data);
      if (iData.success) setImages(iData.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, [selectedCat]);

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadFiles || uploadFiles.length === 0) {
      setMsg({ text: 'कृपया कम से कम एक फोटो चुनें', type: 'error' });
      return;
    }

    setMsg({ text: 'अपलोड हो रहा है...', type: 'info' });
    const formData = new FormData();
    for (let i = 0; i < uploadFiles.length; i++) {
      formData.append('photos', uploadFiles[i]);
    }
    formData.append('category_id', uploadCategory);
    formData.append('title_hi', uploadTitle);
    formData.append('caption_hi', uploadCaption);
    formData.append('is_featured', uploadFeatured ? '1' : '0');

    try {
      const res = await fetch('/api/gallery/images', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setUploadModal(false);
        setUploadFiles([]);
        setCroppedPreviews([]);
        setCropQueue([]);
        loadData();
        setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'अपलोड में त्रुटि', type: 'error' });
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/gallery/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name_hi: newCatHi, name_en: newCatEn })
      });
      const data = await res.json();
      if (data.success) {
        setCategoryModal(false);
        setNewCatHi('');
        setNewCatEn('');
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteImage = async (id) => {
    if (!confirm('क्या आप इस फोटो को हटाना चाहते हैं?')) return;
    try {
      const res = await fetch(`/api/gallery/images/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout title="फोटो गैलरी प्रबंधन" subtitle="कथा, विग्रह एवं सेवा छायाचित्रों का अपलोड एवं वर्गीकरण">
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

      {/* Header Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setSelectedCat('all')}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '0.88rem',
              fontWeight: 600,
              background: selectedCat === 'all' ? 'var(--maroon)' : 'var(--white)',
              color: selectedCat === 'all' ? 'var(--white)' : 'var(--brown)',
              border: '1px solid #D6CEBE'
            }}
          >
            सभी (All)
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '0.88rem',
                fontWeight: 600,
                background: selectedCat === c.id ? 'var(--maroon)' : 'var(--white)',
                color: selectedCat === c.id ? 'var(--white)' : 'var(--brown)',
                border: '1px solid #D6CEBE'
              }}
            >
              {c.name_hi} ({c.image_count || 0})
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setCategoryModal(true)} className="btn-secondary" style={{ padding: '8px 16px' }}>
            + नई श्रेणी बनाएं
          </button>
          <button onClick={() => setUploadModal(true)} className="btn-primary" style={{ padding: '8px 20px' }}>
            <PlusIcon size={16} color="var(--white)" />
            <span>फोटो अपलोड करें</span>
          </button>
        </div>
      </div>

      {/* Images Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px' }}>लोड हो रहा है...</div>
      ) : images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', background: 'var(--white)', borderRadius: 'var(--radius-md)' }}>
          कोई फोटो उपलब्ध नहीं है। कृपया फोटो अपलोड करें।
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {images.map(img => (
            <div key={img.id} className="peeth-card" style={{ overflow: 'hidden' }}>
              <div style={{ position: 'relative', width: '100%', height: '170px', background: '#331010' }}>
                <Image src={img.image_url} alt={img.title_hi || 'Photo'} fill style={{ objectFit: 'cover' }} />
                {img.is_featured ? (
                  <span style={{ position: 'absolute', top: '8px', left: '8px', background: 'var(--saffron)', color: '#FFF', padding: '2px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700 }}>
                    Featured
                  </span>
                ) : null}
              </div>
              <div style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--maroon)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {img.title_hi || 'बिना शीर्षक'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {img.category_name_hi || 'अवर्गीकृत'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => setEditPhoto({
                      id: img.id,
                      title_hi: img.title_hi || '',
                      title_en: img.title_en || '',
                      category_id: img.category_id || ''
                    })}
                    style={{ background: '#FFF8E1', border: 'none', padding: '6px', borderRadius: '4px', color: 'var(--maroon)' }}
                    title="संपादित करें"
                  >
                    <EditIcon size={14} color="var(--maroon)" />
                  </button>
                  <button
                    onClick={() => handleDeleteImage(img.id)}
                    style={{ background: '#FFEBEE', border: 'none', padding: '6px', borderRadius: '4px', color: '#C62828' }}
                    title="हटाएं"
                  >
                    <TrashIcon size={14} color="#C62828" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Photo Modal */}
      {editPhoto && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '480px', padding: '28px', border: '2px solid var(--gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '12px', marginBottom: '18px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>फोटो विवरण संपादित करें (Edit Photo)</h3>
              <button onClick={() => setEditPhoto(null)} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                const res = await fetch(`/api/gallery/images/${editPhoto.id}`, {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(editPhoto)
                });
                const data = await res.json();
                if (data.success) {
                  setMsg({ text: 'फोटो शीर्षक सफलतापूर्वक अपडेट किया गया।', type: 'success' });
                  setEditPhoto(null);
                  loadData();
                } else {
                  setMsg({ text: data.message || 'अपडेट विफल रहा।', type: 'error' });
                }
              } catch {
                setMsg({ text: 'सर्वर त्रुटि।', type: 'error' });
              }
            }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <BilingualInput
                labelHi="हिंदी शीर्षक (Title Hindi)"
                labelEn="अंग्रेजी शीर्षक (Title English)"
                valueHi={editPhoto.title_hi || ''}
                valueEn={editPhoto.title_en || ''}
                onChangeHi={val => setEditPhoto(prev => ({ ...prev, title_hi: val }))}
                onChangeEn={val => setEditPhoto(prev => ({ ...prev, title_en: val }))}
              />
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>श्रेणी (Category)</label>
                <select value={editPhoto.category_id} onChange={e => setEditPhoto({ ...editPhoto, category_id: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF' }}>
                  <option value="">अवर्गीकृत</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name_hi}</option>)}
                </select>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>सुरक्षित करें (Save)</button>
            </form>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {uploadModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '580px', maxHeight: '92vh', overflowY: 'auto', padding: '24px', border: '2px solid var(--gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '12px', marginBottom: '18px' }}>
              <h3 style={{ color: 'var(--maroon)', margin: 0 }}>फोटो अपलोड करें (Crop & Upload)</h3>
              <button onClick={() => { setUploadModal(false); setUploadFiles([]); setCroppedPreviews([]); setCropQueue([]); }} style={{ background: 'transparent' }}><CloseIcon size={20} color="var(--text-muted)" /></button>
            </div>

            <form onSubmit={handleUploadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>गैलरी श्रेणी (Category) *</label>
                <select
                  required
                  value={uploadCategory}
                  onChange={e => setUploadCategory(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF' }}
                >
                  <option value="">श्रेणी चुनें...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name_hi}</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '6px' }}>फोटो फाइलें चुनें (चुनने पर फ्रेम/क्रॉप टूल खुलेगा) *</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={e => {
                    const files = Array.from(e.target.files || []);
                    if (files.length > 0) {
                      setCropQueue(prev => [...prev, ...files]);
                      e.target.value = '';
                    }
                  }}
                  style={{ width: '100%' }}
                />
                {croppedPreviews.length > 0 && (
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                    {croppedPreviews.map((url, idx) => (
                      <div key={idx} style={{ position: 'relative', width: 76, height: 60, borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--gold)' }}>
                        <Image src={url} alt={`Selected ${idx + 1}`} fill style={{ objectFit: 'cover' }} />
                        <button
                          type="button"
                          onClick={() => {
                            setUploadFiles(prev => prev.filter((_, i) => i !== idx));
                            setCroppedPreviews(prev => prev.filter((_, i) => i !== idx));
                          }}
                          style={{ position: 'absolute', top: 2, right: 2, background: 'rgba(139,30,30,0.88)', color: '#fff', border: 'none', borderRadius: '50%', width: 18, height: 18, fontSize: '11px', lineHeight: '18px', cursor: 'pointer', padding: 0 }}
                          title="हटाएं"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <TranslatableInput
                label="शीर्षक (Title)"
                placeholder="उदा. व्यासपीठ दर्शन"
                value={uploadTitle}
                onChange={setUploadTitle}
              />

              <TranslatableInput
                label="कैप्शन (Caption)"
                placeholder="विवरण लिखें"
                value={uploadCaption}
                onChange={setUploadCaption}
              />

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={uploadFeatured} onChange={e => setUploadFeatured(e.target.checked)} />
                <span>मुख्य पृष्ठ पर हाइलाइट करें (Featured)</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => { setUploadModal(false); setUploadFiles([]); setCroppedPreviews([]); setCropQueue([]); }} style={{ padding: '8px 18px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 24px' }}>अपलोड प्रारंभ करें ({uploadFiles.length})</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Category Modal */}
      {categoryModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto', padding: '24px', border: '2px solid var(--gold)' }}>
            <h3 style={{ color: 'var(--maroon)', marginBottom: '16px' }}>नई गैलरी श्रेणी बनाएं</h3>
            <form onSubmit={handleCreateCategory} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <BilingualInput
                labelHi="श्रेणी का नाम (हिन्दी)"
                labelEn="Category Name (English)"
                valueHi={newCatHi}
                valueEn={newCatEn}
                onChangeHi={setNewCatHi}
                onChangeEn={setNewCatEn}
                required
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setCategoryModal(false)} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF' }}>रद्द करें</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 20px' }}>श्रेणी सहेजें</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {cropQueue.length > 0 && (
        <ImageCropperModal
          file={cropQueue[0]}
          defaultPreset="photo4_3"
          title={`गैलरी फोटो फ्रेम (${cropQueue.length} शेष)`}
          onCancel={() => setCropQueue(prev => prev.slice(1))}
          onConfirm={(croppedFile, previewUrl) => {
            setUploadFiles(prev => [...prev, croppedFile]);
            setCroppedPreviews(prev => [...prev, previewUrl]);
            setCropQueue(prev => prev.slice(1));
          }}
        />
      )}
    </AdminLayout>
  );
}
