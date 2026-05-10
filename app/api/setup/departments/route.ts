import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Department from '@/models/Department';

export async function POST() {
  try {
    await dbConnect();
    
    const defaults = [
      { name: 'Software Engineering', description: 'Development and Architecture' },
      { name: 'Computer Science', description: 'Theory and Computation' },
      { name: 'Information Technology', description: 'Systems and Support' },
      { name: 'BBA', description: 'Business Administration' },
    ];

    const results = [];
    for (const dept of defaults) {
      const exists = await Department.findOne({ name: dept.name });
      if (!exists) {
        const created = await Department.create(dept);
        results.push(created);
      }
    }

    return NextResponse.json({ message: 'Setup complete', created: results.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
