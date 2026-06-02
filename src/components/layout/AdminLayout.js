import React, { useContext, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiPackage, FiClipboard, FiUsers, FiMail, FiImage, FiBriefcase, FiFileText, FiSettings, FiLogOut, FiHome } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { href: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
  { href: '/dashboard/tours', icon: <FiPackage />, label: 'Tours' },
  { href: '/dashboard/bookings', icon: <FiClipboard />, label: 'Bookings' },
  { href: '/dashboard/users', icon: <FiUsers />, label: 'Users' },
  { href: '/dashboard/inquiries', icon: <FiMail />, label: 'Inquiries' },
  { href: '/dashboard/careers', icon: <FiBriefcase />, label: 'Careers' },
  { href: '/dashboard/gallery', icon: <FiImage />, label: 'Gallery' },
  { href: '/dashboard/blog', icon: <FiFileText />, label: 'Blog' },
  { href: '/dashboard/settings', icon: <FiSettings />, label: 'Settings' },
];

export default function AdminLayout({ children, title = 'Dashboard' }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted && !user) router.push('/login');
  }, [mounted, user]);

  useEffect(() => {
    if (mounted && user && user.role !== 'admin') router.push('/login');
  }, [mounted, user]);

  if (!mounted) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#181a1a', color: '#ffca4d' }}>Loading...</div>;
  if (!user) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#181a1a', color: '#ffca4d' }}>Redirecting to login...</div>;
  if (user.role !== 'admin') return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#181a1a', color: '#ffca4d' }}>Access denied...</div>;

  return (
    <>
      <Head><title>{title} | Multifly Admin</title></Head>
      <aside className="sidebar">
        <div className="sidebar-logo">✈ Multifly</div>
        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={router.pathname === item.href ? 'active' : ''}>
                {item.icon} {item.label}
              </Link>
            </li>
          ))}
          <li style={{ marginTop: '2rem' }}>
            <a onClick={logout} style={{ cursor: 'pointer' }}>
              <FiLogOut /> Logout
            </a>
          </li>
        </ul>
      </aside>
      <div className="main-content">
        <header className="topbar">
          <h2 style={{ fontFamily: 'Cinzel, serif', color: '#ffca4d' }}>{title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: '#888', fontSize: '0.85rem' }}>{user?.email}</span>
            <span className="badge" style={{ background: '#ffca4d', color: '#181a1a' }}>{user?.role}</span>
          </div>
        </header>
        <div className="content">{children}</div>
      </div>
    </>
  );
}
