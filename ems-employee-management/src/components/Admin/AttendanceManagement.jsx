import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const AttendanceManagement = () => {
  const { users, setUsers } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});

  const handleAttendanceChange = (employeeId, status) => {
    setAttendance(prev => ({ ...prev, [employeeId]: status }));
  };

  const saveAttendance = () => {
    const updatedUsers = users.map(user => {
      if (attendance[user.id]) {
        const attendanceRecord = { date: selectedDate, status: attendance[user.id] };
        const existingAttendance = user.attendance || [];
        const updatedAttendance = existingAttendance.filter(a => a.date !== selectedDate);
        updatedAttendance.push(attendanceRecord);
        return { ...user, attendance: updatedAttendance };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
    alert('Attendance saved successfully!');
    setAttendance({});
  };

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
            <th>Present</th>
            <th>Absent</th>
            <th>Late</th>
          </tr>
        </thead>
        <tbody>
          {users.filter(u => u.role !== 'admin').map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.id}</td>
              <td><input type="radio" name={`attendance-${user.id}`} value="present" onChange={() => handleAttendanceChange(user.id, 'present')} /></td>
              <td><input type="radio" name={`attendance-${user.id}`} value="absent" onChange={() => handleAttendanceChange(user.id, 'absent')} /></td>
              <td><input type="radio" name={`attendance-${user.id}`} value="late" onChange={() => handleAttendanceChange(user.id, 'late')} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={saveAttendance}>Save Attendance</button>
    </div>
  );
};

export default AttendanceManagement;
