'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLayout from '../../../components/AdminLayout';
import { BankIcon, QrCodeIcon, CheckIcon, LotusIcon } from '../../../components/Icons';
import { formatAdminDateTime } from '../../../lib/formatters';
import TranslatableInput from '../../../components/TranslatableInput';
import ImageCropperModal from '../../../components/ImageCropperModal';

export default function AdminDonationPage() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmModal, setConfirmModal] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const [form, setForm] = useState({
    account_name: '',
    bank_name: '',
    account_number: '',
    ifsc_code: '',
    branch_name: '',
    upi_id: '',
    instructions_hi: '',
    instructions_en: '',
    is_bank_active: true,
    is_upi_active: true,
    is_qr_active: true
  });

  const [qrFile, setQrFile] = useState(null);
  const [qrPreview, setQrPreview] = useState(null);
  const [rawCropFile, setRawCropFile] = useState(null);

  const fetchDetails = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/donation').then(r => r.json()),
      fetch('/api/donation/history').then(r => r.json())
    ]).then(([dRes, hRes]) => {
      if (dRes.success && dRes.data) {
        setData(dRes.data);
        setForm({
          account_name: dRes.data.account_name || '',
          bank_name: dRes.data.bank_name || '',
          account_number: dRes.data.account_number || '',
          ifsc_code: dRes.data.ifsc_code || '',
          branch_name: dRes.data.branch_name || '',
          upi_id: dRes.data.upi_id || '',
          instructions_hi: dRes.data.instructions_hi || '',
          instructions_en: dRes.data.instructions_en || '',
          is_bank_active: !!dRes.data.is_bank_active,
          is_upi_active: !!dRes.data.is_upi_active,
          is_qr_active: !!dRes.data.is_qr_active
        });
        setQrPreview(dRes.data.qr_code_url);
      }
      if (hRes.success) setHistory(hRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const handlePromptSave = (e) => {
    e.preventDefault();
    setConfirmModal(true);
  };

  const handleConfirmSave = async () => {
    setConfirmModal(false);
    setMsg({ text: 'अद्यतन किया जा रहा है...', type: 'info' });

    const formData = new FormData();
    Object.keys(form).forEach(k => formData.append(k, form[k]));
    formData.append('confirmed', 'true');
    if (qrFile) {
      formData.append('qr_code', qrFile);
    }

    try {
      const res = await fetch('/api/donation', { method: 'PUT', body: formData });
      const resData = await res.json();
      if (resData.success) {
        setMsg({ text: resData.message, type: 'success' });
        fetchDetails();
        setTimeout(() => setMsg({ text: '', type: '' }), 5000);
      } else {
        setMsg({ text: resData.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सहेजने में त्रुटि', type: 'error' });
    }
  };

  return (
    <AdminLayout title="दान एवं बैंक खाता प्रबंधन" subtitle="बैंक खाता, UPI ID एवं QR कोड विवरण का सुरक्षित अद्यतन">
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

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: '24px',
        alignItems: 'flex-start',
        marginBottom: '40px'
      }}>
        {/* Update Form */}
        <div style={{ background: 'var(--white)', padding: '30px', borderRadius: 'var(--radius-lg)', border: '2px solid var(--gold)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--maroon)', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BankIcon size={20} color="var(--gold)" />
            <span>दान खाता विवरण संपादन</span>
          </h3>

          <form onSubmit={handlePromptSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <TranslatableInput
              label="खाता धारक का नाम (Account Name)"
              value={form.account_name}
              onChange={val => setForm(prev => ({ ...prev, account_name: val }))}
              required
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '12px' }}>
              <div>
                <TranslatableInput
                  label="बैंक का नाम (Bank Name)"
                  value={form.bank_name}
                  onChange={val => setForm(prev => ({ ...prev, bank_name: val }))}
                  required
                  compact
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>IFSC कोड *</label>
                <input type="text" required value={form.ifsc_code} onChange={e => setForm({ ...form, ifsc_code: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>खाता संख्या (A/C No) *</label>
                <input type="text" required value={form.account_number} onChange={e => setForm({ ...form, account_number: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
              </div>
              <div>
                <TranslatableInput
                  label="शाखा (Branch)"
                  value={form.branch_name}
                  onChange={val => setForm(prev => ({ ...prev, branch_name: val }))}
                  compact
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>UPI ID (Google Pay / PhonePe / Paytm) *</label>
              <input type="text" required value={form.upi_id} onChange={e => setForm({ ...form, upi_id: e.target.value })} style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '6px' }}>नया UPI QR कोड अपलोड करें (चुनने पर क्रॉप टूल खुलेगा)</label>
              <input type="file" accept="image/*" onChange={e => {
                const file = e.target.files?.[0];
                if (file) {
                  setRawCropFile(file);
                  e.target.value = '';
                }
              }} />
              {qrPreview && (
                <div style={{ position: 'relative', width: 120, height: 120, marginTop: '8px', padding: '6px', border: '1px solid var(--gold)', borderRadius: '8px', background: '#fff' }}>
                  <Image src={qrPreview} alt="QR Preview" fill style={{ objectFit: 'contain' }} />
                </div>
              )}
            </div>

            <TranslatableInput
              label="दान निर्देश (हिन्दी)"
              type="textarea"
              rows={3}
              value={form.instructions_hi}
              onChange={val => setForm(prev => ({ ...prev, instructions_hi: val }))}
            />

            {rawCropFile && (
              <ImageCropperModal
                file={rawCropFile}
                defaultPreset="square"
                title="UPI QR कोड फ्रेम एवं क्रॉप (1:1 Square)"
                onCancel={() => setRawCropFile(null)}
                onConfirm={(croppedFile, previewUrl) => {
                  setQrFile(croppedFile);
                  setQrPreview(previewUrl);
                  setRawCropFile(null);
                }}
              />
            )}

            <div style={{ display: 'flex', gap: '20px', margin: '4px 0' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_bank_active} onChange={e => setForm({ ...form, is_bank_active: e.target.checked })} />
                <span>बैंक ट्रांसफर सक्रिय</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_upi_active} onChange={e => setForm({ ...form, is_upi_active: e.target.checked })} />
                <span>UPI ID सक्रिय</span>
              </label>
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '10px' }}>
              <span>पुष्टि एवं अद्यतन करें (Save Changes)</span>
            </button>
          </form>
        </div>

        {/* Change History Audit Log */}
        <div style={{ background: 'var(--white)', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid #ECE6DE', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--maroon)', marginBottom: '16px' }}>
            दान विवरण परिवर्तन इतिहास (Audit Trail)
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            वित्तीय सुरक्षा हेतु दान विवरण में किए गए प्रत्येक परिवर्तन का समय, IP पता एवं व्यवस्थापक का पूर्ण रिकॉर्ड सुरक्षित रहता है।
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '550px', overflowY: 'auto' }}>
            {history.length > 0 ? (
              history.map(item => (
                <div key={item.id} style={{ padding: '12px', borderRadius: '6px', background: 'var(--cream)', border: '1px solid var(--border-gold)', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <b style={{ color: 'var(--maroon)' }}>@{item.admin_username}</b>
                    <span style={{ color: 'var(--text-muted)' }}>{formatAdminDateTime(item.created_at)}</span>
                  </div>
                  <div style={{ color: 'var(--brown)' }}>{item.change_summary}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>IP: {item.ip_address || '127.0.0.1'}</div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>कोई पूर्व परिवर्तन रिकॉर्ड नहीं।</div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Dialog Before Saving Payment Details */}
      {confirmModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: '30px', maxWidth: '480px', width: '100%', textAlign: 'center', border: '2px solid var(--gold)' }}>
            <h3 style={{ color: 'var(--maroon)', fontSize: '1.3rem', marginBottom: '12px' }}>
              दान विवरण अद्यतन की पुष्टि करें
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--brown)', lineHeight: '1.6', marginBottom: '24px' }}>
              क्या आपने दर्ज की गई बैंक खाता संख्या, IFSC कोड एवं UPI ID को पूर्णतः सत्यापित कर लिया है? अद्यतन होते ही यह वेबसाइट पर सार्वजनिक रूप से प्रदर्शित होगा।
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
              <button onClick={() => setConfirmModal(false)} style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #D6CEBE', background: 'var(--white)' }}>
                जांच हेतु वापस जाएं
              </button>
              <button onClick={handleConfirmSave} className="btn-primary" style={{ padding: '10px 24px' }}>
                हाँ, विवरण प्रकाशित करें
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
