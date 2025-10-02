import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const PayslipGeneration = () => {
  const { users, setUsers } = useAuth();
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());

  const generatePayslip = () => {
    const employee = users.find(u => u.id === selectedEmployee);
    if (!employee || !month || !year) return;

    // Calculate total worked hours for the month
    const totalHours = employee.attendance
      ? employee.attendance
          .filter(a => {
            const date = new Date(a.date);
            return date.getMonth() + 1 === parseInt(month) && date.getFullYear() === parseInt(year);
          })
          .reduce((sum, a) => sum + (a.hours || 0), 0)
      : 0;

    const standardHours = 160; // Assume 160 hours per month
    const hourlyRate = employee.salary / standardHours;
    const earnedSalary = hourlyRate * totalHours;
    const deductions = 0; // Placeholder
    const netSalary = earnedSalary - deductions;

    const payslip = {
      employeeId: employee.id,
      employeeName: employee.name,
      month,
      year,
      basicSalary: employee.salary,
      workedHours: totalHours,
      deductions,
      netSalary: Math.max(0, netSalary) // Ensure non-negative
    };

    const updatedUsers = users.map(u => {
      if (u.id === selectedEmployee) {
        const payslips = u.payslips || [];
        payslips.push(payslip);
        return { ...u, payslips };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));

    // Generate printable payslip
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Payslip - ${employee.name}</title>
          <style>
            body { font-family: Arial, sans-serif; }
            .payslip { border: 1px solid #000; padding: 20px; width: 400px; margin: 20px auto; }
          </style>
        </head>
        <body>
          <div class="payslip">
            <h2>Payslip</h2>
            <p><strong>Employee:</strong> ${employee.name}</p>
            <p><strong>ID:</strong> ${employee.id}</p>
            <p><strong>Month:</strong> ${month} ${year}</p>
            <p><strong>Basic Salary:</strong> ₹${employee.salary}</p>
            <p><strong>Worked Hours:</strong> ${totalHours.toFixed(2)} hrs</p>
            <p><strong>Deductions:</strong> ₹${deductions}</p>
            <p><strong>Net Salary:</strong> ₹${netSalary.toFixed(2)}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div>
      <h3>Payslip Generation</h3>
      <label>
        Select Employee
        <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}>
          <option value="">Choose an employee</option>
          {users.filter(u => u.role !== 'admin').map(user => (
            <option key={user.id} value={user.id}>{user.name} ({user.id})</option>
          ))}
        </select>
      </label>
      <label>
        Month
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="">Select Month</option>
          <option value="January">January</option>
          <option value="February">February</option>
          <option value="March">March</option>
          <option value="April">April</option>
          <option value="May">May</option>
          <option value="June">June</option>
          <option value="July">July</option>
          <option value="August">August</option>
          <option value="September">September</option>
          <option value="October">October</option>
          <option value="November">November</option>
          <option value="December">December</option>
        </select>
      </label>
      <label>
        Year
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </label>
      <button onClick={generatePayslip} disabled={!selectedEmployee || !month}>Generate Payslip</button>
    </div>
  );
};

export default PayslipGeneration;
