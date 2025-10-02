import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';
import { useNavigate } from 'react-router-dom';
import CreateEmployee from './CreateEmployee';
import EmployeeTable from './EmployeeTable';
import PayslipGeneration from './PayslipGeneration';
import '../../assets/styles/dashboard.css';

const AdminDashboard = () => {
  const { currentUser, logout, users } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('create-employee');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'create-employee':
        return <CreateEmployee />;
      case 'todays-leaves':
        const today = new Date().toISOString().split('T')[0];
        const todaysLeaves = users.flatMap(user =>
          (user.leaveRequests || []).filter(lr =>
            lr.status === 'Approved' &&
            lr.startDate <= today &&
            lr.endDate >= today
          ).map(lr => ({ ...lr, userName: user.name, userEmail: user.email }))
        );
        return (
          <div>
            <h3>Today's Leaves</h3>
            {todaysLeaves.length === 0 ? (
              <p>No employees on leave today.</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f2f2f2' }}>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Employee</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Start Date</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>End Date</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {todaysLeaves.map(lr => (
                    <tr key={lr.id}>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.userName} ({lr.userEmail})</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.startDate}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.endDate}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      case 'todays-tasks':
        return <div><h3>Today's Tasks</h3><p>Placeholder for today's tasks.</p></div>;
      case 'all-leaves':
        const allLeaves = users.flatMap(user =>
          (user.leaveRequests || []).map(lr => ({ ...lr, userName: user.name, userEmail: user.email, userRole: user.role }))
        );
        return (
          <div>
            <h3>All Leave Requests</h3>
            {allLeaves.length === 0 ? (
              <p>No leave requests found.</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f2f2f2' }}>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Employee</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Role</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Start Date</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>End Date</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Reason</th>
                    <th style={{ border: '1px solid #ddd', padding: '8px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allLeaves.map(lr => (
                    <tr key={lr.id}>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.userName} ({lr.userEmail})</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.userRole}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.startDate}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.endDate}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.reason}</td>
                      <td style={{ border: '1px solid #ddd', padding: '8px' }}>{lr.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      case 'total-employee-list':
        return <EmployeeTable />;
      case 'active-employees':
        return <EmployeeTable employees={users.filter(u => u.role !== 'inactive')} />;
      case 'inactive-employees':
        return <EmployeeTable employees={users.filter(u => u.role === 'inactive')} />;
      case 'payslip-generation':
        return <PayslipGeneration />;
      default:
        return <CreateEmployee />;
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome to Empower-Staff</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      <div className="dashboard-body">
        <aside className="sidebar">
          <ul>
            <li className={activeView === 'create-employee' ? 'active' : ''} onClick={() => setActiveView('create-employee')}>Create Employee</li>
            <li className={activeView === 'todays-leaves' ? 'active' : ''} onClick={() => setActiveView('todays-leaves')}>Today's Leaves</li>
            <li className={activeView === 'all-leaves' ? 'active' : ''} onClick={() => setActiveView('all-leaves')}>All Leaves</li>
            <li className={activeView === 'todays-tasks' ? 'active' : ''} onClick={() => setActiveView('todays-tasks')}>Today's Tasks</li>
            <li className={activeView === 'total-employee-list' ? 'active' : ''} onClick={() => setActiveView('total-employee-list')}>Total Employee List</li>
            <li className={activeView === 'active-employees' ? 'active' : ''} onClick={() => setActiveView('active-employees')}>Active Employees</li>
            <li className={activeView === 'inactive-employees' ? 'active' : ''} onClick={() => setActiveView('inactive-employees')}>Inactive Employees</li>
            <li className={activeView === 'payslip-generation' ? 'active' : ''} onClick={() => setActiveView('payslip-generation')}>Payslip Generation</li>
          </ul>
        </aside>
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
