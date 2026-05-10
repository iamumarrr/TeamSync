'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';
import { useSession } from 'next-auth/react';

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: '📊' },
  { label: 'Employees', path: '/employees', icon: '👥' },

  { label: 'Departments', path: '/departments', icon: '🏢' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <aside className={`${styles.sidebar} glass`}>
      <p className={styles.sectionTitle}>Main Menu</p>
      {menuItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className={`${styles.navLink} ${pathname === item.path ? styles.active : ''}`}
        >
          <span>{item.icon}</span>
          {item.label}
        </Link>
      ))}

      {(session.user as any).role === 'admin' && (
        <>
          <p className={styles.sectionTitle}>Admin</p>
          <Link
            href="/admin/roles"
            className={`${styles.navLink} ${pathname === '/admin/roles' ? styles.active : ''}`}
          >
            <span>🔐</span>
            Role Management
          </Link>
        </>
      )}
    </aside>
  );
}
