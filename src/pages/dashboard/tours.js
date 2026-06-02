import React, { useState, useContext } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';

const initTours = [
  { id: 1, title: 'Japan Alpine Trail', category: 'International', price: 185000, days: 10, nights: 9, active: true },
  { id: 2, title: 'Kerala Magic', category: 'Domestic', price: 52339, days: 6, nights: 5, active: true },
  { id: 3, title: 'Desert Dreams Rajasthan', category: 'Domestic', price: 38882, days: 7, nights: 6, active: true },
  { id: 4, title: 'Mystical Bhutan', category: 'International', price: 75000, days: 9, nights: 8, active: false },
  { id: 5, title: 'Dodham by Heli', category: 'Domestic', price: 45000, days: 4, nights: 3, active: true },
  { id: 6, title: 'Green Paradise', category: 'Adventure', price: 52339, days: 7, nights: 6, active: true },
];

export default function Tours() {
  const [tours, setTours] = useState(initTours);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'International', region: '', days: '', nights: '', price: '', description: '', highlights: '' });

  const toggle = (id) => setTours(tours.map(t => t.id === id ? { ...t, active: !t.active } : t));
  const remove = (id) => setTours(tours.filter(t => t.id !== id));

  return (
    <AdminLayout title="Tours Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <span style={{ color: '#888' }}>{tours.length} tours</span>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Add Tour</button>
      </div>
      <table className="table">
        <thead><tr><th>Title</th><th>Category</th><th>Price</th><th>Duration</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {tours.map(t => (
            <tr key={t.id}>
              <td><strong>{t.title}</strong></td>
              <td><span className="badge" style={{ background: 'rgba(255,202,77,0.15)', color: '#ffca4d' }}>{t.category}</span></td>
              <td>₹ {t.price.toLocaleString('en-IN')}</td>
              <td>{t.days}D / {t.nights}N</td>
              <td><span className="badge" style={{ background: t.active ? '#4caf50' : '#777' }}>{t.active ? 'Active' : 'Inactive'}</span></td>
              <td>
                <button className="btn-sm btn-secondary" onClick={() => toggle(t.id)}>Toggle</button>
                <button className="btn-sm btn-danger" onClick={() => remove(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Tour</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: '#888', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
            </div>
            <form onSubmit={e => { e.preventDefault(); setShowModal(false); }}>
              <div className="form-group"><label className="label">Title</label><input className="input" placeholder="e.g. Japan Alpine Trail" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group"><label className="label">Category</label><select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>International</option><option>Domestic</option><option>Honeymoon</option><option>Adventure</option><option>Cruise</option></select></div>
                <div className="form-group"><label className="label">Region</label><input className="input" placeholder="e.g. Asia" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group"><label className="label">Days</label><input className="input" type="number" value={form.days} onChange={e => setForm({ ...form, days: e.target.value })} /></div>
                <div className="form-group"><label className="label">Nights</label><input className="input" type="number" value={form.nights} onChange={e => setForm({ ...form, nights: e.target.value })} /></div>
                <div className="form-group"><label className="label">Price (₹)</label><input className="input" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></div>
              </div>
              <div className="form-group"><label className="label">Description</label><textarea className="input" rows="3" placeholder="Tour description..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ resize: 'vertical' }} /></div>
              <div className="form-group"><label className="label">Highlights (comma separated)</label><input className="input" placeholder="Visa included, 5-star hotels, Guide" value={form.highlights} onChange={e => setForm({ ...form, highlights: e.target.value })} /></div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Save Tour</button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
