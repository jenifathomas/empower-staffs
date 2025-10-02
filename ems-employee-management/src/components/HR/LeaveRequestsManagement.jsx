import React from 'react';
import { useAuth } from '../../utils/auth';

const LeaveRequestsManagement = () => {
  const { users, approveLeaveRequest, rejectLeaveRequest } = useAuth();

  // Get all leave requests from all users
  const allLeaveRequests = users.flatMap(user =>
    (user.leaveRequests || []).map(lr => ({ ...lr, userId: user.id, userName: user.name, userEmail: user.email }))
  );

  const handleApprove = (userId, leaveRequestId) => {
    approveLeaveRequest(userId, leaveRequestId);
  };

  const handleReject = (userId, leaveRequestId) => {
    rejectLeaveRequest(userId, leaveRequestId);
  };

  return (
    <div>
      <h3>Leave Requests Management</h3>
      {allLeaveRequests.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Employee</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Start Date</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>End Date</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Type</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Reason</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Status</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allLeaveRequests.map(lr => (
              <tr key={lr.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.userName} ({lr.userEmail})</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.startDate}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.endDate}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.leaveType}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.reason}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.status}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {lr.status === 'Pending' && (
                    <>
                      <button onClick={() => handleApprove(lr.userId, lr.id)} style={{ marginRight: '5px', padding: '5px 10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Approve</button>
                      <button onClick={() => handleReject(lr.userId, lr.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Reject</button>
                    </>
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

export default LeaveRequestsManagement;
