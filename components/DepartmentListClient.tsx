'use client';

import DataTable from '@/components/DataTable';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

export default function DepartmentListClient({ 
  departments, 
  q 
}: { 
  departments: any[], 
  q?: string 
}) {
  const { data: session } = useSession();
  const isAdmin = (session?.user as any)?.role === 'admin';

  const columns = [
    {
      header: 'Department Name',
      accessorKey: 'name',
      cell: ({ row }: any) => (
        <span style={{ fontWeight: 600 }}>{row.original.name}</span>
      ),
    },
    {
      header: 'Description',
      accessorKey: 'description',
      cell: ({ row }: any) => (
        <span style={{ color: '#64748b' }}>{row.original.description || 'No description provided'}</span>
      ),
    },
    {
      header: 'Created At',
      accessorKey: 'createdAt',
      cell: ({ row }: any) => (
        <span>{new Date(row.original.createdAt).toLocaleDateString()}</span>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Departments</h1>
          <p style={{ color: '#94a3b8' }}>Manage organizational departments.</p>
        </div>
        {isAdmin && (
          <Link href="/departments/add" className="btn-primary">
            + Add Department
          </Link>
        )}
      </div>

      <div className="card glass" style={{ marginBottom: '2rem', padding: '1rem' }}>
        <form method="get" style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <input 
              name="q" 
              defaultValue={q} 
              placeholder="Search departments..." 
              style={{ width: '100%' }}
            />
          </div>
          <button type="submit" className="btn-primary">Filter</button>
          {q && (
            <Link href="/departments" className="flex-center" style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
              Clear
            </Link>
          )}
        </form>
      </div>

      <DataTable columns={columns} data={departments} />
    </div>
  );
}
