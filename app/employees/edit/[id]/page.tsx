'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';

export default function EditEmployeePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [salaryAmount, setSalaryAmount] = useState('');
  const [salaryNote, setSalaryNote] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/employees?id=${id}`)
      .then(res => res.json())
      .then(data => {
        setEmployee(data);
        setLoading(false);
      });
  }, [id]);

  const addSalaryRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, I'd have a PATCH /api/employees/[id]/salary route
    alert('Salary record update logic would go here. Data: ' + salaryAmount + ' - ' + salaryNote);
    setSalaryAmount('');
    setSalaryNote('');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{employee.name}</h1>
        <p style={{ color: '#94a3b8' }}>Managing records for {employee.position}</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <section className="card glass">
          <h2 style={{ marginBottom: '1rem' }}>Employee Details</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label className="label">ID</label>
              <p>{employee.employeeId}</p>
            </div>
            <div>
              <label className="label">Department</label>
              <p>{employee.department?.name}</p>
            </div>
            <div>
              <label className="label">Email</label>
              <p>{employee.email}</p>
            </div>
          </div>
        </section>

        <section className="card glass">
          <h2 style={{ marginBottom: '1rem' }}>Salary History</h2>
          <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1.5rem' }}>
            {employee.salaryRecords.map((record: any, index: number) => (
              <div key={index} style={{ padding: '0.75rem', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>${record.amount.toLocaleString()}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{record.note}</div>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  {new Date(record.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={addSalaryRecord} style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Update Salary</h3>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <input 
                type="number" 
                placeholder="Amount" 
                value={salaryAmount} 
                onChange={(e) => setSalaryAmount(e.target.value)} 
                required 
              />
              <input 
                placeholder="Note (e.g. Annual Bonus)" 
                value={salaryNote} 
                onChange={(e) => setSalaryNote(e.target.value)} 
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Update Records</button>
          </form>
        </section>
      </div>
    </div>
  );
}
