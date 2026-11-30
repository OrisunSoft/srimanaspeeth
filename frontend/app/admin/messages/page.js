'use client';
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import { EmailIcon, TrashIcon, CheckIcon, PhoneIcon } from '../../../components/Icons';
import { formatAdminDateTime } from '../../../lib/formatters';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = () => {
    setLoading(true);
    fetch('/api/contact')
      .then(res => res.json())
      .then(data => {
        if (data.success) setMessages(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const toggleRead = async (id, currentRead) => {
    try {
      await fetch(`/api/contact/${id}/read`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_read: !currentRead })
      });
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('क्या आप इस संदेश को हटाना चाहते हैं?')) return;
    try {
      await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout title="संपर्क संदेश (Contact Messages)" subtitle="श्रद्धालुओं एवं आयोजकों द्वारा भेजे गए संदेशों का प्रबंधन">
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>प्राप्ति समय</th>
              <th>प्रेषक नाम</th>
              <th>संपर्क विवरण</th>
              <th>विषय (Subject)</th>
              <th>संदेश (Message)</th>
              <th>स्थिति</th>
              <th>क्रियाएं</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
            ) : messages.length === 0 ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px' }}>कोई संदेश उपलब्ध नहीं है।</td></tr>
            ) : (
              messages.map(msg => (
                <tr key={msg.id} style={{ background: msg.is_read ? 'transparent' : '#FFFDF2' }}>
                  <td>{formatAdminDateTime(msg.created_at)}</td>
                  <td><b>{msg.name}</b></td>
                  <td>
                    <div><a href={`tel:${msg.phone}`}>{msg.phone}</a></div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{msg.email}</div>
                  </td>
                  <td><b>{msg.subject}</b></td>
                  <td style={{ maxWidth: '280px', fontSize: '0.9rem', lineHeight: '1.5' }}>{msg.message}</td>
                  <td>
                    <span className={`peeth-badge ${msg.is_read ? 'badge-gold' : 'badge-saffron'}`}>
                      {msg.is_read ? 'पढ़ा हुआ' : 'नया संदेश'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => toggleRead(msg.id, msg.is_read)}
                        style={{
                          background: 'var(--cream)',
                          border: '1px solid var(--gold)',
                          padding: '6px 10px',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          color: 'var(--brown)'
                        }}
                      >
                        {msg.is_read ? 'नया मार्क करें' : 'पढ़ा मार्क करें'}
                      </button>
                      <button
                        onClick={() => handleDelete(msg.id)}
                        style={{ background: '#FFEBEE', border: '1px solid #EF9A9A', padding: '6px 10px', borderRadius: '4px', color: '#C62828' }}
                      >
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
    </AdminLayout>
  );
}
