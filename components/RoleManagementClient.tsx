'use client';

import DataTable from '@/components/DataTable';

export default function RoleManagementClient({ users }: { users: any[] }) {
  const columns = [
    {
      header: 'Name',
      accessorKey: 'name',
    },
    {
      header: 'Email',
      accessorKey: 'email',
    },
    {
      header: 'Role',
      accessorKey: 'role',
      cell: ({ getValue }: any) => (
        <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
          {getValue()}
        </span>
      ),
    },
    {
      header: 'Joined',
      accessorKey: 'createdAt',
      cell: ({ getValue }: any) => new Date(getValue()).toLocaleDateString(),
    },
    {
      header: 'Actions',
      cell: ({ row }: any) => (
        <button className="btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', background: 'var(--secondary)' }}>
          Change Role
        </button>
      ),
    },
  ];

  return (
    <div className="card glass">
      <DataTable columns={columns} data={users} />
    </div>
  );
}
