import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../utils/auth';
import '../../assets/styles/login.css';

const TLLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = login(username, password);
    if (user && user.role === 'tl') {
      navigate('/dashboard');
    } else {
      setError('Invalid Team Leader credentials');
    }
  };

  return (
    <div className="login-container">
      <h2>Team Leader Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Employee ID
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoFocus
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit" className="btn-primary">Login</button>
      </form>
    </div>
  );
};

export default TLLogin;
