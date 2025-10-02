import React from 'react';
import { useAuth } from '../../utils/auth.jsx';

const HRIDCard = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
      <div className="id-card">
        <h2>HR ID Card</h2>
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
};

export default HRIDCard;
