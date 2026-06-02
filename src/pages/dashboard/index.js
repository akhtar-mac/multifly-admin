import React, { useContext, useEffect } from 'react';
import Head from 'next/head';
import AdminLayout from '../../components/layout/AdminLayout';

const stats = [
  { icon: '🗺️', label: 'Total Tours', value: 12, color: '#ffca4d' },
  { icon: '📋', label: 'Total Bookings', value: 156, color: '#2196f3' },
  { icon: '👥', label: 'Total Users', value: 89, color: '#4caf50' },
  { icon: '📩', label: 'Inquiries', value: 23, color: '#ff9800' },
];

const recentBookings = [
  { pkg: 'Japan Alpine Trail', user: 'Rohan S.', date: '2026-08-15', amount: 370000, status: 'confirmed' },
  { pkg: 'Kerala Magic', user: 'Priya M.', date: '2026-09-20', amount: 209356, status: 'pending' },
  { pkg: 'Bali Paradise', user: 'Amit K.', date: '2026-07-01', amount: 190000, status: 'confirmed' },
  { pkg: 'Rajasthan', user: 'Sneha P.', date: '2026-06-10', amount: 116646, status: 'cancelled' },
  { pkg: 'Bhutan Escape', user: 'Vikram R.', date: '2026-10-05', amount: 150000, status: 'pending' },
];

export default function Dashboard() {
  return (
    <AdminLayout title="Dashboard">
      <Head><title>Dashboard | Multifly Admin</title></Head>
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-info">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Recent Bookings</h3>
        <table className="table">
          <thead>
            <tr><th>Package</th><th>User</th><th>Date</th><th>Amount</th><th>Status</th></tr>
          </thead>
          <tbody>
            {recentBookings.map((b, i) => (
              <tr key={i}>
                <td>{b.pkg}</td><td>{b.user}</td><td>{b.date}</td>
                <td>₹ {b.amount.toLocaleString('en-IN')}</td>
                <td><span className="badge" style={{ background: b.status==='confirmed'?'#4caf50':b.status==='pending'?'#ff9800':'#f44336' }}>{b.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/dashboard/tours" className="btn-primary">+ Add Tour</a>
          <a href="/dashboard/bookings" className="btn-secondary">Manage Bookings</a>
          <a href="/dashboard/gallery" className="btn-secondary">Manage Gallery</a>
        </div>
      </div>
    </AdminLayout>
  );
}
