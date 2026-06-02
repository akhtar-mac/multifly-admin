import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';

export default function Settings() {
  const [saved, setSaved] = useState(false);
  return (
    <AdminLayout title="Settings">
      {saved && <div style={{ background: 'rgba(46,125,50,0.2)', color: '#81c784', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem' }}>Settings saved!</div>}
      <div className="card" style={{ maxWidth: '600px' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>General Settings</h3>
        <form onSubmit={e => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2000); }}>
          <div className="form-group"><label className="label">Site Name</label><input className="input" defaultValue="Multifly" /></div>
          <div className="form-group"><label className="label">Contact Email</label><input className="input" type="email" defaultValue="info@multifly.com" /></div>
          <div className="form-group"><label className="label">Phone</label><input className="input" defaultValue="+91 7066281111" /></div>
          <div className="form-group"><label className="label">Address</label><input className="input" defaultValue="Mumbai, Navi Mumbai, Pune, Nagpur, Latur" /></div>
          <button type="submit" className="btn-primary">Save Settings</button>
        </form>
      </div>
    </AdminLayout>
  );
}
