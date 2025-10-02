import React from 'react';
import { useAuth } from '../../utils/auth';

const LeaveStatus = () => {
  const { currentUser, cancelLeaveRequest } = useAuth();

  const handleCancel = (leaveRequestId) => {
    cancelLeaveRequest(currentUser.id, leaveRequestId);
  };

  const leaveRequests = currentUser.leaveRequests || [];

  return (
    <div>
      <h3>My Leave Requests</h3>
      {leaveRequests.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Start Date</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>End Date</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Type</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Reason</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Status</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map(lr => (
              <tr key={lr.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.startDate}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.endDate}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.leaveType}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.reason}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.status}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {lr.status === 'Pending' && (
                    <button onClick={() => handleCancel(lr.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LeaveStatus;
