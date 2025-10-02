import React from 'react';
import { useAuth } from '../../utils/auth';
import '../../assets/styles/leaveBalance.css';

const LeaveBalance = () => {
  const { currentUser } = useAuth();

  // Assuming leave balance is stored on the user object.
  // You might need to adjust this based on your actual data structure.
  const totalLeaves = currentUser.totalLeaves || 20; // Example total
  const leavesTaken = (currentUser.leaveRequests || []).filter(
    lr => lr.status === 'Approved'
  ).reduce((acc, lr) => {
    const start = new Date(lr.startDate);
    const end = new Date(lr.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return acc + diffDays;
  }, 0);

  const pendingLeaves = totalLeaves - leavesTaken;

  return (
    <div className="leave-balance-container">
      <h4>Leave Balance</h4>
      <div className="leave-balance-details">
        <div className="leave-balance-item">
          <span className="leave-balance-label">Total Leaves:</span>
          <span className="leave-balance-value">{totalLeaves}</span>
        </div>
        <div className="leave-balance-item">
          <span className="leave-balance-label">Leaves Taken:</span>
          <span className="leave-balance-value">{leavesTaken}</span>
        </div>
        <div className="leave-balance-item">
          <span className="leave-balance-label">Pending Leaves:</span>
          <span className="leave-balance-value">{pendingLeaves}</span>
        </div>
      </div>
    </div>
  );
};

export default LeaveBalance;