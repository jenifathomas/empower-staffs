import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const PerformanceAppraisal = () => {
  const { users, setUsers } = useAuth();
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [appraisalText, setAppraisalText] = useState('');

  const saveAppraisal = () => {
    if (!selectedEmployee || !appraisalText.trim()) return;

    const updatedUsers = users.map(user => {
      if (user.id === selectedEmployee) {
        const appraisals = user.appraisals || [];
        appraisals.push({ date: new Date().toISOString().split('T')[0], text: appraisalText });
        return { ...user, appraisals };
      }
      return user;
    });

    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
    alert('Performance appraisal saved successfully!');
    setAppraisalText('');
  };

  return (
    <div>
      <h3>Performance Appraisal</h3>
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
        Appraisal Notes
        <textarea
          value={appraisalText}
          onChange={(e) => setAppraisalText(e.target.value)}
          rows={5}
          cols={40}
        />
      </label>
      <button onClick={saveAppraisal} disabled={!selectedEmployee || !appraisalText.trim()}>Save Appraisal</button>
      <div>
        <h4>Previous Appraisals</h4>
        {selectedEmployee && users.find(u => u.id === selectedEmployee)?.appraisals?.map((app, index) => (
          <div key={index} style={{ border: '1px solid #ccc', margin: '5px', padding: '5px' }}>
            <p><strong>Date:</strong> {app.date}</p>
            <p>{app.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceAppraisal;
