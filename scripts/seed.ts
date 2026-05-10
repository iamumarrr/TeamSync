import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import dbConnect from '../lib/db';
import User from '../models/User';
import Department from '../models/Department';
import Employee from '../models/Employee';
import bcrypt from 'bcryptjs';

async function seed() {
  await dbConnect();
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany({});
  await Department.deleteMany({});
  await Employee.deleteMany({});

  // Create Admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await User.create({
    name: 'Admin User',
    email: 'admin@teamsync.com',
    password: hashedPassword,
    role: 'admin',
  });
  console.log('Admin user created');

  // Create Departments
  const depts = await Department.create([
    { name: 'Software Engineering', description: 'Development and Architecture' },
    { name: 'Computer Science', description: 'Theory and Computation' },
    { name: 'Information Technology', description: 'Systems and Support' },
    { name: 'BBA', description: 'Business Administration' },
  ]);
  console.log('Departments created');

  // Create Employees
  await Employee.create([
    {
      employeeId: 'EMP001',
      name: 'John Doe',
      email: 'john@example.com',
      department: depts[0]._id,
      position: 'Senior Engineer',
      salaryRecords: [{ amount: 85000, note: 'Base salary' }],
    },
    {
      employeeId: 'EMP002',
      name: 'Jane Smith',
      email: 'jane@example.com',
      department: depts[1]._id,
      position: 'Marketing Lead',
      salaryRecords: [{ amount: 75000, note: 'Base salary' }],
    },
  ]);
  console.log('Employees created');

  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
