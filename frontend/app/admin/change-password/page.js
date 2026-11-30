'use client';
import React, { useState } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import { LockIcon } from '../../../components/Icons';

export default function AdminChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMsg({ text: 'नया पासवर्ड और पुष्टि पासवर्ड मेल नहीं खा रहे हैं।', type: 'error' });
      return;
    }
    if (newPassword.length < 6) {
      setMsg({ text: 'नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।', type: 'error' });
      return;
    }

    setLoading(true);
    setMsg({ text: 'अपडेट हो रहा है...', type: 'info' });

    try {
      const res = await fetch('/api/auth/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message, type: 'success' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setMsg({ text: data.message, type: 'error' });
      }
    } catch (err) {
      setMsg({ text: 'सर्वर त्रुटि', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout title="पासवर्ड बदलें (Change Password)" subtitle="प्रशासनिक खाते की सुरक्षा हेतु पासवर्ड अद्यतन">
      {msg.text && (
        <div style={{
          padding: '12px 18px',
          borderRadius: '8px',
          marginBottom: '20px',
          background: msg.type === 'success' ? '#E8F5E9' : '#FFEBEE',
          color: msg.type === 'success' ? '#2E7D32' : '#C62828',
          border: '1px solid currentColor',
          fontWeight: 600,
          maxWidth: '500px'
        }}>
          {msg.text}
        </div>
      )}

      <div style={{ background: 'var(--white)', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid #ECE6DE', maxWidth: '500px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
              वर्तमान पासवर्ड (Current Password) *
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={e => setCurrentPassword(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
              नया पासवर्ड (New Password) *
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown)', marginBottom: '4px' }}>
              नए पासवर्ड की पुष्टि करें (Confirm New Password) *
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #D6CEBE' }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ padding: '12px', marginTop: '10px' }}
          >
            <span>{loading ? 'बदला जा रहा है...' : 'पासवर्ड सुरक्षित करें'}</span>
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
