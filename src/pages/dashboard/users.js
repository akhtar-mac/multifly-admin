import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import { FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi';

const initUsers = [
  { id: 1, name: 'Admin', email: 'admin@multifly.com', phone: '+91 99999 00000', role: 'admin', bookings: 0 },
  { id: 2, name: 'Rohan Sharma', email: 'rohan@mail.com', phone: '+91 98765 43210', role: 'user', bookings: 3 },
  { id: 3, name: 'Priya Mehta', email: 'priya@mail.com', phone: '+91 87654 32109', role: 'user', bookings: 5 },
  { id: 4, name: 'Amit Kumar', email: 'amit@mail.com', phone: '+91 76543 21098', role: 'user', bookings: 2 },
  { id: 5, name: 'Sneha Patel', email: 'sneha@mail.com', phone: '+91 65432 10987', role: 'user', bookings: 1 },
  { id: 6, name: 'Vikram Rao', email: 'vikram@mail.com', phone: '+91 54321 09876', role: 'user', bookings: 4 },
];

export default function Users() {
  const [users, setUsers] = useState(initUsers);
  const [search, setSearch] = useState('');
  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminLayout title="Users Management">
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative', maxWidth: '400px' }}>
          <FiSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
          <input className="input" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
        </div>
      </div>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Bookings</th><th>Actions</th></tr></thead>
        <tbody>
          {filtered.map(u => (
            <tr key={u.id}>
              <td><strong>{u.name}</strong></td><td>{u.email}</td><td>{u.phone}</td>
              <td><span className="badge" style={{ background: u.role === 'admin' ? '#ffca4d' : '#2196f3', color: u.role === 'admin' ? '#181a1a' : '#fff' }}>{u.role}</span></td>
              <td>{u.bookings}</td>
              <td>
                <button className="btn-sm btn-secondary"><FiEdit2 /> Edit</button>
                {u.role !== 'admin' && <button className="btn-sm btn-danger"><FiTrash2 /> Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
