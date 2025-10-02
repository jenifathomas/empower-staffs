import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const AddTeamMembers = ({ onMembersAdded }) => {
  const { currentUser, users, setUsers } = useAuth();
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const teamMembers = users.filter(u => u.teamLeader === currentUser.id);
  const availableEmployees = users.filter(u => u.role === 'employee' && u.teamLeader !== currentUser.id);

  const handleEmployeeSelect = (employeeId) => {
    setSelectedEmployees(prev =>
      prev.includes(employeeId)
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const addToTeam = () => {
    const newTeamSize = teamMembers.length + selectedEmployees.length;
    if (newTeamSize > 10) {
      alert(`You can only have up to 10 members in your team. You currently have ${teamMembers.length} and are trying to add ${selectedEmployees.length}.`);
      return;
    }

    const updatedUsers = users.map(u => {
      if (selectedEmployees.includes(u.id)) {
        return { ...u, teamLeader: currentUser.id };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
    alert('Employees added to team successfully!');
    setSelectedEmployees([]);
    if (onMembersAdded) {
      onMembersAdded();
    }
  };

  const removeFromTeam = (employeeId) => {
    if (window.confirm('Are you sure you want to remove this member from your team?')) {
      const updatedUsers = users.map(u => {
        if (u.id === employeeId) {
          // Unassign the team leader
          return { ...u, teamLeader: null };
        }
        return u;
      });
      setUsers(updatedUsers);
      localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
      alert('Member removed from team successfully!');
    }
  };

  return (
    <div className="component-container">
      <h3>Add Team Members</h3>
      <p className="text-muted">Select employees to add to your team. (Note: Only existing employees created by Admin can be assigned.)</p>

      <h4 style={{ marginBottom: '10px' }}>Available Employees</h4>
      {availableEmployees.length > 0 ? (
        <div className="card" style={{ marginBottom: '20px' }}>
          {availableEmployees.map(employee => (
            <div key={employee.id} className="card" style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
              <input
                type="checkbox"
                checked={selectedEmployees.includes(employee.id)}
                onChange={() => handleEmployeeSelect(employee.id)}
                style={{ marginRight: '10px' }}
              />
              <span style={{ fontWeight: 'bold' }}>{employee.name}</span> ({employee.id})
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No available employees to add.</p>
      )}

      <button onClick={addToTeam} disabled={selectedEmployees.length === 0} className="btn btn-primary">
        Add Selected to Team
      </button>

      <h4 style={{ marginTop: '30px', marginBottom: '10px' }}>Current Team Members</h4>
      {teamMembers.length > 0 ? (
        <div className="card">
          {teamMembers.map(member => (
            <div key={member.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
              <div>
                <span style={{ fontWeight: 'bold' }}>{member.name}</span> ({member.id}) - {member.role}
              </div>
              <button onClick={() => removeFromTeam(member.id)} className="btn btn-danger">Remove</button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No team members yet.</p>
      )}
    </div>
  );
};

export default AddTeamMembers;
