import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';

const initApps = [
  { id: 1, name: 'Rahul Verma', email: 'rahul@mail.com', phone: '+91 98765 00001', position: 'Travel Consultant (Sales) - Mumbai', date: '2026-05-28', status: 'new' },
  { id: 2, name: 'Neha Singh', email: 'neha@mail.com', phone: '+91 87654 00002', position: 'Tour Operation Executive - Pune', date: '2026-05-27', status: 'reviewing' },
  { id: 3, name: 'Arjun Nair', email: 'arjun@mail.com', phone: '+91 76543 00003', position: 'Visa Consultant - Mumbai', date: '2026-05-25', status: 'shortlisted' },
  { id: 4, name: 'Kavya Reddy', email: 'kavya@mail.com', phone: '+91 65432 00004', position: 'Travel Consultant (Sales) - Pune', date: '2026-05-23', status: 'new' },
];

const statusColors = { new: '#ff9800', reviewing: '#2196f3', shortlisted: '#4caf50', rejected: '#f44336', hired: '#4caf50' };

export default function Careers() {
  const [apps, setApps] = useState(initApps);
  const updateStatus = (id, status) => setApps(apps.map(a => a.id === id ? { ...a, status } : a));

  return (
    <AdminLayout title="Career Applications">
      <table className="table">
        <thead><tr><th>Name</th><th>Contact</th><th>Position</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {apps.map(a => (
            <tr key={a.id}>
              <td><strong>{a.name}</strong></td>
              <td>{a.email}<br /><small style={{ color: '#888' }}>{a.phone}</small></td>
              <td>{a.position}</td><td>{a.date}</td>
              <td><span className="badge" style={{ background: statusColors[a.status] }}>{a.status}</span></td>
              <td>
                <select value={a.status} onChange={e => updateStatus(a.id, e.target.value)} style={{ background: '#181a1a', border: '1px solid #3a3d4a', color: '#f9f9fb', padding: '0.25rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                  <option value="new">New</option><option value="reviewing">Reviewing</option><option value="shortlisted">Shortlisted</option><option value="rejected">Rejected</option><option value="hired">Hired</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
