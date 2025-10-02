import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const IDCardCreation = () => {
  const { users } = useAuth();
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const handleGenerateIDCard = () => {
    if (!selectedEmployee) return;
    const employee = users.find(u => u.id === selectedEmployee);
    if (!employee) return;

    // Create a printable ID card
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>ID Card - ${employee.name}</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; }
            .id-card { border: 2px solid #000; padding: 20px; width: 300px; margin: 20px auto; }
            .id-card h2 { margin-top: 0; }
            .id-card img { width: 100px; height: 100px; border-radius: 50%; }
          </style>
        </head>
        <body>
          <div class="id-card">
            <h2>Employee ID Card</h2>
            <img src="https://via.placeholder.com/100" alt="Photo" />
            <p><strong>ID:</strong> ${employee.id}</p>
            <p><strong>Name:</strong> ${employee.name}</p>
            <p><strong>Email:</strong> ${employee.email}</p>
            <p><strong>Phone:</strong> ${employee.phone}</p>
            <p><strong>Department:</strong> ${employee.department}</p>
            <p><strong>Role:</strong> ${employee.role}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div>
      <h3>ID Card Creation</h3>
      <label>
        Select Employee
        <select value={selectedEmployee || ''} onChange={(e) => setSelectedEmployee(e.target.value)}>
          <option value="">Choose an employee</option>
          {users.filter(u => u.role !== 'admin').map(user => (
            <option key={user.id} value={user.id}>{user.name} ({user.id})</option>
          ))}
        </select>
      </label>
      <button onClick={handleGenerateIDCard} disabled={!selectedEmployee}>Generate ID Card</button>
    </div>
  );
};

export default IDCardCreation;
