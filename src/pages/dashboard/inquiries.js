import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';

const initInquiries = [
  { id: 1, name: 'Rohan Sharma', email: 'rohan@mail.com', phone: '+91 98765 43210', message: 'Interested in Japan tour for family of 4. Need details about visa and accommodations.', date: '2026-05-28', status: 'new' },
  { id: 2, name: 'Priya Mehta', email: 'priya@mail.com', phone: '+91 87654 32109', message: 'Need visa assistance for Europe trip in December.', date: '2026-05-27', status: 'new' },
  { id: 3, name: 'Amit Kumar', email: 'amit@mail.com', phone: '+91 76543 21098', message: 'Corporate team outing for 50 people. Looking for Goa or Kerala packages.', date: '2026-05-25', status: 'contacted' },
  { id: 4, name: 'Sneha Patel', email: 'sneha@mail.com', phone: '+91 65432 10987', message: 'Honeymoon package for Bali. Budget around 2 lakhs.', date: '2026-05-23', status: 'closed' },
];

const statusColors = { new: '#ff9800', contacted: '#2196f3', closed: '#777' };

export default function Inquiries() {
  const [inquiries, setInquiries] = useState(initInquiries);
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? inquiries : inquiries.filter(i => i.status === filter);
  const updateStatus = (id, status) => setInquiries(inquiries.map(i => i.id === id ? { ...i, status } : i));

  return (
    <AdminLayout title="Inquiries">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {['All', 'new', 'contacted', 'closed'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={filter === s ? 'btn-primary' : 'btn-secondary'}>{s}</button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.map(i => (
          <div key={i.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <strong>{i.name}</strong>
                <span className="badge" style={{ background: statusColors[i.status] }}>{i.status}</span>
              </div>
              <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{i.email} • {i.phone}</p>
              <p style={{ color: '#d9d9e8', fontSize: '0.9rem' }}>{i.message}</p>
              <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '0.5rem' }}>{i.date}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
              {i.status === 'new' && <button className="btn-sm btn-secondary" onClick={() => updateStatus(i.id, 'contacted')}>Contact</button>}
              {i.status !== 'closed' && <button className="btn-sm btn-danger" onClick={() => updateStatus(i.id, 'closed')}>Close</button>}
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
