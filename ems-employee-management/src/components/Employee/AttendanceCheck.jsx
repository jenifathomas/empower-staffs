import React, { useState, useEffect } from 'react';
import { useAuth } from '../../utils/auth';

const AttendanceCheck = () => {
  const { currentUser, users, setUsers } = useAuth();
  const today = new Date().toISOString().split('T')[0];
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [hours, setHours] = useState(0);

  useEffect(() => {
    const todayAttendance = currentUser.attendance.find(a => a.date === today);
    if (todayAttendance) {
      if (todayAttendance.checkIn) setCheckInTime(new Date(todayAttendance.checkIn));
      if (todayAttendance.checkOut) setCheckOutTime(new Date(todayAttendance.checkOut));
      if (todayAttendance.hours) setHours(todayAttendance.hours);
    }
  }, [currentUser, today]);

  const handleCheckIn = () => {
    const now = new Date();
    setCheckInTime(now);
    updateAttendance({ checkIn: now.toISOString() });
  };

  const handleCheckOut = () => {
    const now = new Date();
    setCheckOutTime(now);
    const hrs = checkInTime ? (now - checkInTime) / (1000 * 60 * 60) : 0;
    setHours(hrs);
    updateAttendance({ checkOut: now.toISOString(), hours: hrs });
  };

  const updateAttendance = (updates) => {
    const updatedUsers = users.map(user => {
      if (user.id === currentUser.id) {
        const existingAttendance = user.attendance || [];
        const existingIndex = existingAttendance.findIndex(a => a.date === today);
        if (existingIndex >= 0) {
          existingAttendance[existingIndex] = { ...existingAttendance[existingIndex], ...updates };
        } else {
          existingAttendance.push({ date: today, ...updates });
        }
        return { ...user, attendance: existingAttendance };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  return (
    <div>
      <h3>Daily Attendance</h3>
      <p>Date: {today}</p>
      {checkInTime ? (
        <p>Checked In: {checkInTime.toLocaleTimeString()}</p>
      ) : (
        <button onClick={handleCheckIn}>Check In</button>
      )}
      {checkInTime && !checkOutTime && (
        <button onClick={handleCheckOut}>Check Out</button>
      )}
      {checkOutTime && (
        <div>
          <p>Checked Out: {checkOutTime.toLocaleTimeString()}</p>
          <p>Working Hours: {hours.toFixed(2)} hours</p>
        </div>
      )}
    </div>
  );
};

export default AttendanceCheck;
