export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/db';
import Department from '@/models/Department';
import DepartmentListClient from '@/components/DepartmentListClient';

async function getDepartments(search?: string) {
  await dbConnect();
  
  let query: any = {};
  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }

  const departments = await Department.find(query).sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(departments));
}

export default async function DepartmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const departments = await getDepartments(q);

  return (
    <DepartmentListClient 
      departments={departments} 
      q={q} 
    />
  );
}
