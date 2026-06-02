import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';

const initBookings = [
  { id: 1, pkg: 'Japan Alpine Trail', user: 'Rohan S.', email: 'rohan@mail.com', date: '2026-08-15', travelers: 2, amount: 370000, status: 'confirmed' },
  { id: 2, pkg: 'Kerala Magic', user: 'Priya M.', email: 'priya@mail.com', date: '2026-09-20', travelers: 4, amount: 209356, status: 'pending' },
  { id: 3, pkg: 'Bali Paradise', user: 'Amit K.', email: 'amit@mail.com', date: '2026-07-01', travelers: 2, amount: 190000, status: 'confirmed' },
  { id: 4, pkg: 'Rajasthan', user: 'Sneha P.', email: 'sneha@mail.com', date: '2026-06-10', travelers: 3, amount: 116646, status: 'cancelled' },
  { id: 5, pkg: 'Bhutan Escape', user: 'Vikram R.', email: 'vikram@mail.com', date: '2026-10-05', travelers: 2, amount: 150000, status: 'pending' },
];

const statusColors = { pending: '#ff9800', confirmed: '#4caf50', cancelled: '#f44336', completed: '#2196f3' };

export default function Bookings() {
  const [bookings, setBookings] = useState(initBookings);
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? bookings : bookings.filter(b => b.status === filter);
  const updateStatus = (id, status) => setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));

  return (
    <AdminLayout title="Bookings Management">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['All', 'pending', 'confirmed', 'cancelled', 'completed'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={filter === s ? 'btn-primary' : 'btn-secondary'}>{s}</button>
        ))}
      </div>
      <table className="table">
        <thead><tr><th>Package</th><th>User</th><th>Date</th><th>Travelers</th><th>Amount</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {filtered.map(b => (
            <tr key={b.id}>
              <td><strong>{b.pkg}</strong></td>
              <td>{b.user}<br /><small style={{ color: '#888' }}>{b.email}</small></td>
              <td>{b.date}</td><td>{b.travelers}</td>
              <td>₹ {b.amount.toLocaleString('en-IN')}</td>
              <td><span className="badge" style={{ background: statusColors[b.status] }}>{b.status}</span></td>
              <td>
                <select value={b.status} onChange={e => updateStatus(b.id, e.target.value)} style={{ background: '#181a1a', border: '1px solid #3a3d4a', color: '#f9f9fb', padding: '0.25rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                  <option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="cancelled">Cancelled</option><option value="completed">Completed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
