import React, { useState } from 'react';
import { useAuth } from '../../utils/auth';
import { useNavigate } from 'react-router-dom';
import LeaveStatus from '../Employee/LeaveStatus';
import LeaveRequestForm from '../Employee/LeaveRequestForm';
import AttendanceCheck from '../Employee/AttendanceCheck';
import MyPayslip from './MyPayslip';
import LeaveBalance from '../Employee/LeaveBalance.jsx';
import AddTeamMembers from './AddTeamMembers';
import TeamTasks from './TeamTasks';
import '../../assets/styles/dashboard.css';
import '../../assets/styles/theme.css';

const TLDashboard = () => {
  const { currentUser, logout, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');
  const [showLeaveForm, setShowLeaveForm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleRequestSubmitted = () => {
    setShowLeaveForm(false);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return (
          <div>
            <h3>Overview</h3>
             <LeaveBalance />
            <p>Welcome to the Team Leader dashboard.</p>
            <div className="id-card">
              <h4>Employee ID Card</h4>
              <img
                src="https://via.placeholder.com/100"
                alt="Photo"
                style={{ width: '100px', height: '100px', borderRadius: '50%' }}
              />
              <p><strong>ID:</strong> {currentUser.id}</p>
              <p><strong>Name:</strong> {currentUser.name}</p>
              <p><strong>Email:</strong> {currentUser.email}</p>
              <p><strong>Phone:</strong> {currentUser.phone}</p>
              <p><strong>Department:</strong> {currentUser.department}</p>
              <p><strong>Role:</strong> {currentUser.role}</p>
            </div>
          </div>
        );
      case 'add-team-members':
        return <AddTeamMembers onMembersAdded={() => setActiveView('team-tasks')} />;
      case 'team-tasks':
        return <TeamTasks onAddMembersClick={() => setActiveView('add-team-members')} />;
      case 'attendance':
        return <AttendanceCheck />;
      case 'performance':
        return <div><h3>Performance</h3><p>Review team performance metrics.</p></div>;
      case 'leave-requests':
        return <LeaveStatus />;
      case 'request-leave':
        return <LeaveRequestForm onRequestSubmitted={handleRequestSubmitted} />;
      case 'payslip':
        return <MyPayslip />;
      default:
        return <div><h3>Overview</h3><p>Welcome to the Team Leader dashboard.</p></div>;
    }
  };

  return (
    <div className={`dashboard ${theme === 'dark' ? 'dark-theme' : ''}`}>
      <header className="dashboard-header">
        <h1>Team Leader Dashboard</h1>
        <div className="user-info">
          <p>Welcome, {currentUser.name}!</p>
          <p>Employee ID: {currentUser.id}</p>
        </div>
        <button onClick={toggleTheme} className="theme-toggle-btn">
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      <div className="dashboard-body">
        <aside className="sidebar">
          <ul>
            <li className={activeView === 'overview' ? 'active' : ''} onClick={() => setActiveView('overview')}>Overview</li>
           
            <li className={activeView === 'team-tasks' ? 'active' : ''} onClick={() => setActiveView('team-tasks')}>Team Tasks</li>
            <li className={activeView === 'attendance' ? 'active' : ''} onClick={() => setActiveView('attendance')}>Attendance</li>
            <li className={activeView === 'performance' ? 'active' : ''} onClick={() => setActiveView('performance')}>Performance</li>
            <li className={activeView === 'add-team-members' ? 'active' : ''} onClick={() => setActiveView('add-team-members')}>Add Team Members</li>
            <li className={activeView === 'leave-requests' ? 'active' : ''} onClick={() => setActiveView('leave-requests')}>Leave Requests</li>
            <li className={activeView === 'request-leave' ? 'active' : ''} onClick={() => setActiveView('request-leave')}>Request Leave</li>
            <li className={activeView === 'payslip' ? 'active' : ''} onClick={() => setActiveView('payslip')}>Payslip</li>
          </ul>
        </aside>
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default TLDashboard;
