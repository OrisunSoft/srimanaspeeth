'use client';
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import { DocumentIcon } from '../../../components/Icons';
import { formatAdminDateTime } from '../../../lib/formatters';

export default function AdminActivityLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats/activity-logs?limit=100')
      .then(res => res.json())
      .then(data => {
        if (data.success) setLogs(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="एडमिन गतिविधियाँ (Audit Logs)" subtitle="सिस्टम में किए गए समस्त संपादनों, लॉगिन एवं परिवर्तनों का विवरण">
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid #ECE6DE', overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>समय (Date & Time)</th>
              <th>व्यवस्थापक (Admin)</th>
              <th>क्रिया (Action)</th>
              <th>इकाई (Entity)</th>
              <th>विवरण (Details)</th>
              <th>IP पता (IP Address)</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>लोड हो रहा है...</td></tr>
            ) : logs.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '40px' }}>कोई गतिविधि रिकॉर्ड नहीं है।</td></tr>
            ) : (
              logs.map(log => (
                <tr key={log.id}>
                  <td>{formatAdminDateTime(log.created_at)}</td>
                  <td><b>@{log.admin_username}</b></td>
                  <td>
                    <span className="peeth-badge badge-maroon">{log.action}</span>
                  </td>
                  <td><code>{log.entity_type}</code></td>
                  <td>{log.details}</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{log.ip_address || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
