import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const AttendanceManagement = () => {
  const { users } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div>
      <h3>Attendance Management</h3>
      <label>
        Date
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </label>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Working Hours</th>
          </tr>
        </thead>
        <tbody>
          {users.filter(u => u.role !== 'admin').map(user => {
            const attendance = user.attendance?.find(a => a.date === selectedDate);
            return (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.id}</td>
                <td>{attendance?.checkIn ? new Date(attendance.checkIn).toLocaleTimeString() : 'N/A'}</td>
                <td>{attendance?.checkOut ? new Date(attendance.checkOut).toLocaleTimeString() : 'N/A'}</td>
                <td>{attendance?.hours ? `${attendance.hours.toFixed(2)} hrs` : 'N/A'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceManagement;
