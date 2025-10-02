import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';
import { useNavigate } from 'react-router-dom';
import HRIDCard from './HRIDCard';
import IDCardCreation from './IDCardCreation';
import AttendanceManagement from './AttendanceManagement';
import PayslipGeneration from './PayslipGeneration';
import PayslipManagement from './PayslipManagement';
import PerformanceAppraisal from './PerformanceAppraisal';
import LeaveRequestsManagement from './LeaveRequestsManagement';
import '../../assets/styles/hrDashboard.css';

const HRDashboard = () => {
  const { currentUser, logout, users } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('my-id-card');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'my-id-card':
        return <HRIDCard />;
      case 'id-card-creation':
        return <IDCardCreation />;
      case 'attendance':
        return <AttendanceManagement />;
      case 'payslip-generation':
        return <PayslipGeneration />;
      case 'payslip-management':
        return <PayslipManagement />;
      case 'performance-appraisal':
        return <PerformanceAppraisal />;
      case 'leave-requests':
        return <LeaveRequestsManagement />;
      default:
        return <HRIDCard />;
    }
  };

  return (
    <div className="hr-dashboard">
      <header className="hr-dashboard-header">
        <h1>Welcome to HR Portal</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>
      <div className="hr-dashboard-body">
        <aside className="sidebar">
          <ul>
            <li className={activeView === 'my-id-card' ? 'active' : ''} onClick={() => setActiveView('my-id-card')}>My ID Card</li>
            <li className={activeView === 'id-card-creation' ? 'active' : ''} onClick={() => setActiveView('id-card-creation')}>ID Card Creation</li>
            <li className={activeView === 'attendance' ? 'active' : ''} onClick={() => setActiveView('attendance')}>Attendance</li>
            <li className={activeView === 'payslip-generation' ? 'active' : ''} onClick={() => setActiveView('payslip-generation')}>Payslip Generation</li>
            <li className={activeView === 'payslip-management' ? 'active' : ''} onClick={() => setActiveView('payslip-management')}>Payslip Management</li>
            <li className={activeView === 'performance-appraisal' ? 'active' : ''} onClick={() => setActiveView('performance-appraisal')}>Performance Appraisal</li>
            <li className={activeView === 'leave-requests' ? 'active' : ''} onClick={() => setActiveView('leave-requests')}>Leave Requests</li>
          </ul>
        </aside>
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default HRDashboard;
