'use client';

import { useState, useEffect } from 'react';
import DataTable from '@/components/DataTable';

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const handleUpdate = async (userId: string, data: any) => {
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...data }),
    });
    if (res.ok) {
      const updated = await res.json();
      setUsers((prev: any) => prev.map((u: any) => u._id === userId ? updated : u));
    }
  };

  const columns = [
    {
      header: 'User',
      accessorKey: 'name',
      cell: ({ row }: any) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600 }}>{row.original.name}</span>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{row.original.email}</span>
        </div>
      ),
    },
    {
      header: 'Role',
      accessorKey: 'role',
      cell: ({ row }: any) => (
        <select 
          value={row.original.role} 
          onChange={(e) => handleUpdate(row.original._id, { role: e.target.value })}
          style={{ padding: '0.25rem', fontSize: '0.8rem' }}
        >
          <option value="staff">Staff</option>

          <option value="admin">Admin</option>
        </select>
      ),
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row }: any) => (
        <span className={`badge ${row.original.status === 'active' ? 'activeBadge' : 'inactiveBadge'}`}>
          {row.original.status}
        </span>
      ),
    },
    {
      header: 'Last Login',
      accessorKey: 'lastLogin',
      cell: ({ getValue }: any) => getValue() ? new Date(getValue()).toLocaleString() : 'Never',
    },
    {
      header: 'Actions',
      cell: ({ row }: any) => (
        <button 
          onClick={() => handleUpdate(row.original._id, { status: row.original.status === 'active' ? 'blocked' : 'active' })}
          className="btn-primary" 
          style={{ 
            padding: '0.25rem 0.75rem', 
            fontSize: '0.75rem', 
            background: row.original.status === 'active' ? 'var(--error)' : 'var(--success)' 
          }}
        >
          {row.original.status === 'active' ? 'Block Access' : 'Unblock'}
        </button>
      ),
    },
  ];

  if (loading) return <div>Loading...</div>;

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>User Administration</h1>
        <p style={{ color: '#94a3b8' }}>Monitor employee accounts and manage login access.</p>
      </header>

      <div className="card glass">
        <DataTable columns={columns} data={users} />
      </div>
    </div>
  );
}
