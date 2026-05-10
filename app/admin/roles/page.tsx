export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/db';
import User from '@/models/User';
import RoleManagementClient from '@/components/RoleManagementClient';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

async function getUsers() {
  await dbConnect();
  const users = await User.find({}).sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(users));
}

export default async function RoleManagementPage() {
  const session = await getServerSession();
  
  if ((session?.user as any)?.role !== 'admin') {
    redirect('/dashboard');
  }

  const users = await getUsers();

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Role Management</h1>
        <p style={{ color: '#94a3b8' }}>Assign and manage user permissions across the system.</p>
      </header>

      <RoleManagementClient users={users} />
    </div>
  );
}
