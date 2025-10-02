import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/login.css';

const Login = () => {
  return (
    <div className="login-container">
      <h1>Empower Staffs - Login</h1>
      <div className="login-links">
        <Link to="/admin-login" className="login-link">Admin Login</Link>
        <Link to="/employee-login" className="login-link">Employee Login</Link>
        <Link to="/tl-login" className="login-link">Team Leader Login</Link>
        <Link to="/hr-login" className="login-link">HR Login</Link>
      </div>
    </div>
  );
};

export default Login;
