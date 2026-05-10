export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/db';
import Employee from '@/models/Employee';
import Department from '@/models/Department';
import EmployeeListClient from '@/components/EmployeeListClient';

async function getEmployees(search?: string, department?: string) {
  await dbConnect();
  
  let query: any = {};
  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }
  if (department && department !== 'all') {
    query.department = department;
  }

  const employees = await Employee.find(query).populate('department').sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(employees));
}

async function getDepartments() {
  await dbConnect();
  const depts = await Department.find({});
  return JSON.parse(JSON.stringify(depts));
}

export default async function EmployeesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; dept?: string }>;
}) {
  const { q, dept } = await searchParams;
  const employees = await getEmployees(q, dept);
  const departments = await getDepartments();

  return (
    <EmployeeListClient 
      employees={employees} 
      departments={departments} 
      q={q} 
      dept={dept} 
    />
  );
}
