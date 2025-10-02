import React from 'react';
import { useAuth } from '../../utils/auth.jsx';

const EmployeeTable = ({ employees }) => {
  const { users } = useAuth();
  const displayUsers = employees || users;

  return (
    <div>
      <h3>Employee List</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Hire Date</th>
            <th>Salary</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {displayUsers.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email || 'N/A'}</td>
              <td>{user.phone || 'N/A'}</td>
              <td>{user.department || 'N/A'}</td>
              <td>{user.hireDate || 'N/A'}</td>
              <td>{user.salary ? `₹${user.salary}` : 'N/A'}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
