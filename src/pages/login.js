import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

export default function Login() {
  const [email, setEmail] = useState('admin@multifly.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      localStorage.setItem('adminToken', data.data.token);
      localStorage.setItem('adminUser', JSON.stringify(data.data.user));
      router.push('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <>
      <Head><title>Admin Login | Multifly</title></Head>
      <div className="login-page">
        <div className="login-card">
          <div className="logo">✈ Multifly</div>
          <h1>Admin Login</h1>
          <p style={{ color: '#888', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Sign in to manage your travel platform</p>
          {error && <div style={{ background: 'rgba(235,86,86,0.15)', color: '#eb5656', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' }}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="label">Email</label>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="label">Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>Login</button>
          </form>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#181a1a', borderRadius: '8px', fontSize: '0.8rem' }}>
            <p style={{ color: '#ffca4d', marginBottom: '0.5rem' }}>Demo Credentials:</p>
            <p style={{ color: '#888' }}>Email: admin@multifly.com</p>
            <p style={{ color: '#888' }}>Password: admin123</p>
          </div>
        </div>
      </div>
    </>
  );
}
