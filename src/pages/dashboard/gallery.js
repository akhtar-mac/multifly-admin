import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import { FiPlus } from 'react-icons/fi';

const initGallery = [
  { id: 1, title: 'Konkan Group Tour', category: 'Group Tour', image: '' },
  { id: 2, title: 'Kashmir', category: 'Customize Family Tour', image: '' },
  { id: 3, title: 'Bali', category: 'Group Tour', image: '' },
  { id: 4, title: 'Japan', category: 'MICE Tour', image: '' },
  { id: 5, title: 'Dubai', category: 'Group Tour', image: '' },
  { id: 6, title: 'Office Event', category: 'Office', image: '' },
];

const filters = ['All', 'Group Tour', 'Customize Family Tour', 'MICE Tour', 'Office'];

export default function Gallery() {
  const [items, setItems] = useState(initGallery);
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const filtered = filter === 'All' ? items : items.filter(i => i.category === filter);

  return (
    <AdminLayout title="Gallery Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'btn-primary' : 'btn-secondary'} style={{ fontSize: '0.8rem' }}>{f}</button>
          ))}
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}><FiPlus /> Add Image</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
        {filtered.map(item => (
          <div key={item.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg, #3a3d4a, #262929)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888', fontFamily: 'Cinzel, serif' }}>
              {item.title}
            </div>
            <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.9rem' }}>{item.title}</strong>
                <br /><span className="badge" style={{ background: 'rgba(255,202,77,0.15)', color: '#ffca4d', fontSize: '0.7rem' }}>{item.category}</span>
              </div>
              <button className="btn-sm btn-danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h2>Add Gallery Item</h2><button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: '#888', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button></div>
            <form onSubmit={e => { e.preventDefault(); setShowModal(false); }}>
              <div className="form-group"><label className="label">Title</label><input className="input" placeholder="e.g. Kashmir Tour" required /></div>
              <div className="form-group"><label className="label">Category</label><select className="input"><option>Group Tour</option><option>Customize Family Tour</option><option>MICE Tour</option><option>Office</option></select></div>
              <div className="form-group"><label className="label">Image URL</label><input className="input" placeholder="https://..." /></div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Save</button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
