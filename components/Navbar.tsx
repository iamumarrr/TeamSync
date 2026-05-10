'use client';

import { useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import Link from 'next/link';

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: '📊' },
  { label: 'Employees', path: '/employees', icon: '👥' },
  { label: 'Departments', path: '/departments', icon: '🏢' },
];

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  if (!session) return null;

  const toggleDrawer = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className={`${styles.navbar} glass`}>
        <div className={styles.leftSection}>
          <button onClick={toggleDrawer} className={styles.menuBtn} aria-label="Open Menu">
            ☰
          </button>
          <Link href="/dashboard" className={styles.logo}>
            TEAMSYNC
          </Link>
        </div>

        <div className={styles.userSection}>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{session.user?.name}</span>
            <span className={styles.userRole}>{(session.user as any).role}</span>
          </div>
          <div className={styles.avatar}>
            {session.user?.name?.charAt(0)}
          </div>
          <button onClick={() => signOut()} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </nav>

      {/* Side Drawer */}
      <div 
        className={`${styles.drawerOverlay} ${isOpen ? styles.open : ''}`} 
        onClick={toggleDrawer}
      />
      <div className={`${styles.drawer} ${isOpen ? styles.open : ''}`}>
        <button onClick={toggleDrawer} className={styles.closeBtn}>×</button>
        <h2 className={styles.drawerTitle}>Navigation</h2>
        
        {/* DEBUG INFO */}
        <p style={{ fontSize: '0.7rem', color: 'var(--error)', paddingLeft: '1rem', marginBottom: '1rem' }}>
          Role: {(session.user as any).role || 'No Role'}
        </p>
        
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`${styles.navLink} ${pathname === item.path ? styles.active : ''}`}
            onClick={toggleDrawer}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}

        {((session.user as any).role || '').toLowerCase() === 'admin' && (
          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}>
            <p style={{ fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', marginBottom: '1rem', paddingLeft: '1rem' }}>
              Admin
            </p>
            <Link
              href="/admin/users"
              className={`${styles.navLink} ${pathname === '/admin/users' ? styles.active : ''}`}
              onClick={toggleDrawer}
            >
              <span>🔐</span>
              User Administration
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
