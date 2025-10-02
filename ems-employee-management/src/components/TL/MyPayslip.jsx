import React from 'react';
import { useAuth } from '../../utils/auth';

const MyPayslip = () => {
  const { currentUser } = useAuth();

  const handlePrint = (payslip) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Payslip - ${currentUser.name}</title>
          <style>
            body { font-family: Arial, sans-serif; }
            .payslip { border: 1px solid #000; padding: 20px; width: 400px; margin: 20px auto; }
          </style>
        </head>
        <body>
          <div class="payslip">
            <h2>Payslip</h2>
            <p><strong>Employee:</strong> ${currentUser.name}</p>
            <p><strong>ID:</strong> ${currentUser.id}</p>
            <p><strong>Month:</strong> ${payslip.month} ${payslip.year}</p>
            <p><strong>Basic Salary:</strong> ₹${payslip.basicSalary}</p>
            <p><strong>Deductions:</strong> ₹${payslip.deductions}</p>
            <p><strong>Net Salary:</strong> ₹${payslip.netSalary}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div>
      <h3>My Payslips</h3>
      {currentUser.payslips && currentUser.payslips.length > 0 ? (
        <ul>
          {currentUser.payslips.map((payslip, index) => (
            <li key={index} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
              <p><strong>Month:</strong> {payslip.month} {payslip.year}</p>
              <p><strong>Net Salary:</strong> ₹{payslip.netSalary}</p>
              <button onClick={() => handlePrint(payslip)}>View & Print</button>
            </li>
          ))}
        </ul>
      ) : <p>No payslips available.</p>}
    </div>
  );
};

export default MyPayslip;