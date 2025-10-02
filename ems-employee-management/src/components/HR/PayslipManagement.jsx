import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const PayslipManagement = () => {
  const { users, setUsers } = useAuth();
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [editingPayslip, setEditingPayslip] = useState(null);
  const [editForm, setEditForm] = useState({ basicSalary: '', deductions: '', netSalary: '' });

  const handleEmployeeChange = (e) => {
    setSelectedEmployee(e.target.value);
    setEditingPayslip(null);
  };

  const startEditing = (payslip) => {
    setEditingPayslip(payslip);
    setEditForm({
      basicSalary: payslip.basicSalary,
      deductions: payslip.deductions,
      netSalary: payslip.netSalary
    });
  };

  const savePayslip = () => {
    const updatedUsers = users.map(u => {
      if (u.id === selectedEmployee) {
        const updatedPayslips = u.payslips.map(p =>
          p === editingPayslip ? { ...p, ...editForm } : p
        );
        return { ...u, payslips: updatedPayslips };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
    setEditingPayslip(null);
  };

  const cancelEditing = () => {
    setEditingPayslip(null);
  };

  const generateUpdatedPayslip = () => {
    if (!editingPayslip) return;
    const employee = users.find(u => u.id === selectedEmployee);
    if (!employee) return;

    // Save the changes first
    const updatedUsers = users.map(u => {
      if (u.id === selectedEmployee) {
        const updatedPayslips = u.payslips.map(p =>
          p === editingPayslip ? { ...p, ...editForm } : p
        );
        return { ...u, payslips: updatedPayslips };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Updated Payslip - ${employee.name}</title>
          <style>
            body { font-family: Arial, sans-serif; }
            .payslip { border: 1px solid #000; padding: 20px; width: 400px; margin: 20px auto; }
          </style>
        </head>
        <body>
          <div class="payslip">
            <h2>Updated Payslip</h2>
            <p><strong>Employee:</strong> ${employee.name}</p>
            <p><strong>ID:</strong> ${employee.id}</p>
            <p><strong>Month:</strong> ${editingPayslip.month} ${editingPayslip.year}</p>
            <p><strong>Basic Salary:</strong> ₹{editForm.basicSalary}</p>
            <p><strong>Deductions:</strong> ₹{editForm.deductions}</p>
            <p><strong>Net Salary:</strong> ₹{editForm.netSalary}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();

    // Set editing to null after generating
    setEditingPayslip(null);
  };

  const selectedUser = users.find(u => u.id === selectedEmployee);

  return (
    <div>
      <h3>Payslip Management</h3>
      <label>
        Select Employee
        <select value={selectedEmployee} onChange={handleEmployeeChange}>
          <option value="">Choose an employee</option>
          {users.filter(u => u.role !== 'admin').map(user => (
            <option key={user.id} value={user.id}>{user.name} ({user.id}) - {user.role}</option>
          ))}
        </select>
      </label>
      {selectedUser && (
        <div>
          <h4>Payslips for {selectedUser.name}</h4>
          {selectedUser.payslips && selectedUser.payslips.length > 0 ? (
            <ul>
              {selectedUser.payslips.map((payslip, index) => (
                <li key={index} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
                  {editingPayslip === payslip ? (
                    <div>
                      <p><strong>Month:</strong> {payslip.month} {payslip.year}</p>
                      <label>
                        Basic Salary:
                        <input
                          type="number"
                          value={editForm.basicSalary}
                          onChange={(e) => setEditForm({ ...editForm, basicSalary: e.target.value })}
                        />
                      </label>
                      <label>
                        Deductions:
                        <input
                          type="number"
                          value={editForm.deductions}
                          onChange={(e) => setEditForm({ ...editForm, deductions: e.target.value })}
                        />
                      </label>
                      <label>
                        Net Salary:
                        <input
                          type="number"
                          value={editForm.netSalary}
                          onChange={(e) => setEditForm({ ...editForm, netSalary: e.target.value })}
                        />
                      </label>
                      <button onClick={savePayslip}>Save</button>
                      <button onClick={cancelEditing}>Cancel</button>
                      <button onClick={generateUpdatedPayslip}>Generate Updated Payslip</button>
                    </div>
                  ) : (
                    <div>
                      <p><strong>Month:</strong> {payslip.month} {payslip.year}</p>
                      <p><strong>Basic Salary:</strong> ₹{payslip.basicSalary}</p>
                      <p><strong>Deductions:</strong> ₹{payslip.deductions}</p>
                      <p><strong>Net Salary:</strong> ₹{payslip.netSalary}</p>
                      <button onClick={() => startEditing(payslip)}>Edit</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>No payslips found for this employee.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default PayslipManagement;
