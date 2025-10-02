import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const TeamTasks = ({ onAddMembersClick }) => {
  const { currentUser, users, setUsers } = useAuth();
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const teamMembers = users.filter(u => u.teamLeader === currentUser.id);

  const assignTask = () => {
    if (selectedEmployees.length === 0 || !taskTitle || !taskDescription || !dueDate) return;

    const task = {
      id: Date.now(),
      title: taskTitle,
      description: taskDescription,
      dueDate,
      assignedBy: currentUser.id,
      status: 'pending'
    };

    const updatedUsers = users.map(u => {
      if (selectedEmployees.includes(u.id)) {
        const tasks = u.tasks || [];
        tasks.push({ ...task, id: Date.now() + Math.random() }); // unique id for each
        return { ...u, tasks };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));

    setSelectedEmployees([]);
    setTaskTitle('');
    setTaskDescription('');
    setDueDate('');
    alert('Task assigned successfully!');
  };

  const updateTaskStatus = (employeeId, taskId, status) => {
    const updatedUsers = users.map(u => {
      if (u.id === employeeId) {
        const tasks = u.tasks.map(t => t.id === taskId ? { ...t, status } : t);
        return { ...u, tasks };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  return (
    <div className="component-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0 }}>Team Tasks Management</h3>
        <button onClick={onAddMembersClick} className="btn btn-primary">
          Add/Remove Members
        </button>
      </div>

      <div className="card">
        <h4>Assign New Task</h4>
        <div style={{ marginBottom: '15px' }}>
          <label>Select Employees:</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {teamMembers.length > 0 ? teamMembers.map(member => (
              <label key={member.id} style={{ display: 'flex', alignItems: 'center', marginRight: '15px' }}>
                <input
                  type="checkbox"
                  checked={selectedEmployees.includes(member.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedEmployees([...selectedEmployees, member.id]);
                    } else {
                      setSelectedEmployees(selectedEmployees.filter(id => id !== member.id));
                    }
                  }}
                  style={{ marginRight: '5px' }}
                />
                {member.name} ({member.id})
              </label>
            )) : <p className="text-muted">No team members to assign tasks to. Add members first.</p>}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          <label>
            Task Title:
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </label>
        </div>
        <label style={{ marginBottom: '15px' }}>
          Description:
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            style={{ minHeight: '80px' }}
          />
        </label>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label>
            Due Date:
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </label>
          <button
            onClick={assignTask}
            disabled={selectedEmployees.length === 0 || !taskTitle || !taskDescription || !dueDate}
            className="btn btn-success"
          >
            Assign Task
          </button>
        </div>
      </div>

      <h4>All Team Tasks</h4>
      {teamMembers.map(member => (
        <div key={member.id} className="card">
          <h5>{member.name}'s Tasks</h5>
          {member.tasks && member.tasks.length > 0 ? (
            <div>
              {member.tasks.map(task => (
                <div key={task.id} className="card" style={{ borderLeft: '4px solid var(--info-color)' }}>
                  <p style={{ margin: '5px 0', fontWeight: 'bold' }}>Title: {task.title}</p>
                  <p style={{ margin: '5px 0' }}>Description: {task.description}</p>
                  <p style={{ margin: '5px 0' }}>Due Date: {task.dueDate}</p>
                  <p style={{ margin: '5px 0' }}>Status: <span style={{ fontWeight: 'bold', color: task.status === 'completed' ? 'var(--success-color)' : task.status === 'in-progress' ? 'var(--warning-color)' : 'var(--pending-color)' }}>{task.status}</span></p>
                  <div style={{ marginTop: '10px' }}>
                    <button onClick={() => updateTaskStatus(member.id, task.id, 'in-progress')} className="btn btn-warning" style={{ marginRight: '10px' }}>
                      Mark In Progress
                    </button>
                    <button onClick={() => updateTaskStatus(member.id, task.id, 'completed')} className="btn btn-success">
                      Mark Completed
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No tasks assigned.</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default TeamTasks;
