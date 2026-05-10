export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/db';
import Employee from '@/models/Employee';
import Department from '@/models/Department';
import StatsCard from '@/components/StatsCard';

async function getDashboardData() {
  await dbConnect();
  
  const [employeeCount, departmentCount, employees] = await Promise.all([
    Employee.countDocuments({ status: 'active' }),
    Department.countDocuments(),
    Employee.find({})
  ]);

  const totalEmployeeSalary = employees.reduce((acc, emp) => {
    const lastRecord = emp.salaryRecords[emp.salaryRecords.length - 1];
    return acc + (lastRecord?.amount || 0);
  }, 0);

  return {
    employeeCount,
    departmentCount,
    totalMonthlyPayroll: totalEmployeeSalary / 12,
  };
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p style={{ color: '#94a3b8' }}>Welcome back to the management portal.</p>
      </header>

      <div className="grid-cols-stats">
        <StatsCard 
          label="Total Employees" 
          value={data.employeeCount} 
          icon="👥" 
          trend={{ value: '12%', isPositive: true }}
        />
        <StatsCard 
          label="Departments" 
          value={data.departmentCount} 
          icon="🏢" 
        />
        <StatsCard 
          label="Est. Monthly Payroll" 
          value={`$${Math.round(data.totalMonthlyPayroll).toLocaleString()}`} 
          icon="💰" 
          trend={{ value: '2%', isPositive: false }}
        />
      </div>



      <section style={{ marginTop: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Activity</h2>
        <div className="card glass">
          <p style={{ color: '#94a3b8', textAlign: 'center', padding: '2rem' }}>
            System activity logs will appear here.
          </p>
        </div>
      </section>
    </div>
  );
}
