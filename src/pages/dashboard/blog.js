import React, { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';

const posts = [
  { id: 1, title: 'Hidden Gems of Northeast India', author: 'Admin', status: 'Published', date: '2026-05-15', views: 1234 },
  { id: 2, title: 'Complete Guide to Udaipur Weddings', author: 'Admin', status: 'Published', date: '2026-04-20', views: 892 },
  { id: 3, title: 'Best Time to Visit Japan', author: 'Admin', status: 'Draft', date: '2026-05-28', views: 0 },
];

export default function Blog() {
  return (
    <AdminLayout title="Blog Management">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ color: '#888' }}>{posts.length} posts</span>
        <button className="btn-primary">+ New Post</button>
      </div>
      <table className="table">
        <thead><tr><th>Title</th><th>Author</th><th>Status</th><th>Date</th><th>Views</th><th>Actions</th></tr></thead>
        <tbody>
          {posts.map(p => (
            <tr key={p.id}>
              <td><strong>{p.title}</strong></td><td>{p.author}</td>
              <td><span className="badge" style={{ background: p.status === 'Published' ? '#4caf50' : '#777' }}>{p.status}</span></td>
              <td>{p.date}</td><td>{p.views}</td>
              <td>
                <button className="btn-sm btn-secondary">Edit</button>
                <button className="btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}
