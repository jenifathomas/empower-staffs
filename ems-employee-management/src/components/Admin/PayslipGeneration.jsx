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

    const epfDeduction = employee.salary * 0.06;
    const netSalary = employee.salary - epfDeduction;

    const payslip = {
      employeeId: employee.id,
      employeeName: employee.name,
      month,
      year,
      basicSalary: employee.salary,
      deductions: epfDeduction.toFixed(2),
      netSalary: netSalary.toFixed(2)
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
            <p><strong>Deductions (EPF 6%):</strong> ₹${epfDeduction.toFixed(2)}</p>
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
