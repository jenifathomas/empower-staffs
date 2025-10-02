import React, { useState } from 'react';
import { useAuth } from '../../utils/auth';
import { useNavigate } from 'react-router-dom';
import LeaveRequestForm from './LeaveRequestForm';
import LeaveStatus from './LeaveStatus';
import '../../assets/styles/employeeDashboard.css';

import AttendanceCheck from './AttendanceCheck';
import LeaveBalance from './LeaveBalance';
import MyPayslip from './MyPayslip';
import MyTasks from './MyTasks';

const EmployeeDashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('dashboard');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleRequestSubmitted = () => {
    setActiveView('leave-status');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <h2>Employee Dashboard</h2>
             <LeaveBalance />
            <p className="welcome">Welcome, {currentUser.name}!</p>
            <div className="id-card">
              <h3>Employee ID Card</h3>
              <img src="https://via.placeholder.com/100" alt="Photo" />
              <p><strong>ID:</strong> {currentUser.id}</p>
              <p><strong>Name:</strong> {currentUser.name}</p>
              <p><strong>Email:</strong> {currentUser.email}</p>
              <p><strong>Phone:</strong> {currentUser.phone}</p>
              <p><strong>Department:</strong> {currentUser.department}</p>
              <p><strong>Role:</strong> {currentUser.role}</p>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="profile-content">
            <h2>My Profile</h2>
            <div className="id-card">
              <h3>Employee ID Card</h3>
              <img src="https://via.placeholder.com/100" alt="Photo" />
              <p><strong>ID:</strong> {currentUser.id}</p>
              <p><strong>Name:</strong> {currentUser.name}</p>
              <p><strong>Email:</strong> {currentUser.email}</p>
              <p><strong>Phone:</strong> {currentUser.phone}</p>
              <p><strong>Department:</strong> {currentUser.department}</p>
              <p><strong>Role:</strong> {currentUser.role}</p>
            </div>
          </div>
        );
      case 'leave-request':
        return <LeaveRequestForm onRequestSubmitted={handleRequestSubmitted} />;
      case 'leave-status':
        return <LeaveStatus />;
      case 'attendance':
        return <AttendanceCheck />;
      case 'payslip':
        return <MyPayslip />;
      case 'my-tasks':
        return <MyTasks />;
      default:
        return (
          <div className="dashboard-content">
            <h2>Employee Dashboard</h2>
            <p className="welcome">Welcome, {currentUser.name}!</p>
            <div className="id-card">
              <h3>Employee ID Card</h3>
              <img src="https://via.placeholder.com/100" alt="Photo" />
              <p><strong>ID:</strong> {currentUser.id}</p>
              <p><strong>Name:</strong> {currentUser.name}</p>
              <p><strong>Email:</strong> {currentUser.email}</p>
              <p><strong>Phone:</strong> {currentUser.phone}</p>
              <p><strong>Department:</strong> {currentUser.department}</p>
              <p><strong>Role:</strong> {currentUser.role}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="employee-dashboard">
      <header className="employee-dashboard-header">
        <h1>Employee Portal</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      <div className="employee-dashboard-body">
        <aside className="sidebar">
          <ul>
            <li className={activeView === 'dashboard' ? 'active' : ''} onClick={() => setActiveView('dashboard')}>Dashboard</li>
            <li className={activeView === 'profile' ? 'active' : ''} onClick={() => setActiveView('profile')}>My Profile</li>
            <li className={activeView === 'leave-request' ? 'active' : ''} onClick={() => setActiveView('leave-request')}>Leave Request</li>
            <li className={activeView === 'leave-status' ? 'active' : ''} onClick={() => setActiveView('leave-status')}>Leave Status</li>
            <li className={activeView === 'attendance' ? 'active' : ''} onClick={() => setActiveView('attendance')}>Attendance</li>
            <li className={activeView === 'payslip' ? 'active' : ''} onClick={() => setActiveView('payslip')}>Payslip</li>
            <li className={activeView === 'my-tasks' ? 'active' : ''} onClick={() => setActiveView('my-tasks')}>My Tasks</li>
          </ul>
        </aside>
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
