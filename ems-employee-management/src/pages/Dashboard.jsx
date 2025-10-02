import React, { useEffect } from 'react';
import { useAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import AdminDashboard from '../components/Admin/AdminDashboard';
import EmployeeDashboard from '../components/Employee/EmployeeDashboard';
import TLDashboard from '../components/TL/TLDashboard';
import HRDashboard from '../components/HR/HRDashboard';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  switch (currentUser.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'employee':
      return <EmployeeDashboard />;
    case 'tl':
      return <TLDashboard />;
    case 'hr':
      return <HRDashboard />;
    default:
      return <div>Invalid role</div>;
  }
};

export default Dashboard;
