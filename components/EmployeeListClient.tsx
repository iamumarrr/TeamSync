'use client';

import DataTable from '@/components/DataTable';
import Link from 'next/link';
import { useSession } from 'next-auth/react';

export default function EmployeeListClient({ 
  employees, 
  departments, 
  q, 
  dept 
}: { 
  employees: any[], 
  departments: any[], 
  q?: string, 
  dept?: string 
}) {
  const { data: session } = useSession();
  const isAdmin = (session?.user as any)?.role === 'admin';

  const columns = [
    {
      header: 'Employee',
      accessorKey: 'name',
      cell: ({ row }: any) => (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600 }}>{row.original.name}</span>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{row.original.employeeId}</span>
        </div>
      ),
    },
    {
      header: 'Department',
      accessorKey: 'department.name',
    },
    {
      header: 'Position',
      accessorKey: 'position',
    },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: ({ getValue }: any) => {
        const val = getValue();
        return (
          <span className={`badge ${val === 'active' ? 'activeBadge' : 'inactiveBadge'}`}>
            {val}
          </span>
        );
      },
    },
    {
      header: 'Salary',
      cell: ({ row }: any) => {
        const records = row.original.salaryRecords;
        const last = records[records.length - 1];
        return last ? `$${last.amount.toLocaleString()}` : '-';
      },
    },
    // Only show Actions column if user is Admin
    ...(isAdmin ? [{
      header: 'Actions',
      cell: ({ row }: any) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link href={`/employees/edit/${row.original._id}`} className="btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
            Edit
          </Link>
          <button 
            onClick={async () => {
              if (confirm('Are you sure?')) {
                await fetch(`/api/employees?id=${row.original._id}`, { method: 'DELETE' });
                window.location.reload();
              }
            }}
            className="btn-primary" 
            style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', background: 'var(--error)' }}
          >
            Delete
          </button>
        </div>
      ),
    }] : []),
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Employees</h1>
          <p style={{ color: '#94a3b8' }}>Manage your organization's workforce.</p>
        </div>
        {isAdmin && (
          <Link href="/employees/add" className="btn-primary">
            + Add Employee
          </Link>
        )}
      </div>

      <div className="card glass" style={{ marginBottom: '2rem', padding: '1rem' }}>
        <form method="get" style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <input 
              name="q" 
              defaultValue={q} 
              placeholder="Search by name..." 
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ width: '200px' }}>
            <select name="dept" defaultValue={dept || 'all'}>
              <option value="all">All Departments</option>
              {departments.map((d: any) => (
                <option key={d._id} value={d._id}>{d.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary">Filter</button>
          {(q || dept) && (
            <Link href="/employees" className="flex-center" style={{ color: '#94a3b8', fontSize: '0.85rem' }}>
              Clear
            </Link>
          )}
        </form>
      </div>

      <DataTable columns={columns} data={employees} />
    </div>
  );
}
