import React from 'react';
import { useAuth } from '../../utils/auth.jsx';

const MyTasks = () => {
  const { currentUser, users, setUsers } = useAuth();

  const tasks = currentUser.tasks || [];

  const updateTaskStatus = (taskId, status) => {
    const updatedUsers = users.map(u => {
      if (u.id === currentUser.id) {
        const tasks = u.tasks.map(t => t.id === taskId ? { ...t, status } : t);
        return { ...u, tasks };
      }
      return u;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h3 style={{ color: '#333', marginBottom: '20px' }}>My Tasks</h3>
      {tasks.length > 0 ? (
        <div>
          {tasks.map(task => (
            <div key={task.id} style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #007bff' }}>
              <p style={{ margin: '5px 0', fontWeight: 'bold', fontSize: '18px' }}>{task.title}</p>
              <p style={{ margin: '5px 0', color: '#666' }}>{task.description}</p>
              <p style={{ margin: '5px 0' }}><strong>Due Date:</strong> {task.dueDate}</p>
              <p style={{ margin: '5px 0' }}><strong>Status:</strong> <span style={{ fontWeight: 'bold', color: task.status === 'completed' ? '#28a745' : task.status === 'in-progress' ? '#ffc107' : '#6c757d' }}>{task.status}</span></p>
              <div style={{ marginTop: '15px' }}>
                <button
                  onClick={() => updateTaskStatus(task.id, 'in-progress')}
                  disabled={task.status === 'completed'}
                  style={{
                    padding: '8px 15px',
                    marginRight: '10px',
                    backgroundColor: task.status === 'completed' ? '#ccc' : '#ffc107',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: task.status === 'completed' ? 'not-allowed' : 'pointer',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseOver={(e) => { if (task.status !== 'completed') e.target.style.backgroundColor = '#e0a800'; }}
                  onMouseOut={(e) => { if (task.status !== 'completed') e.target.style.backgroundColor = '#ffc107'; }}
                >
                  Mark In Progress
                </button>
                <button
                  onClick={() => updateTaskStatus(task.id, 'completed')}
                  disabled={task.status === 'completed'}
                  style={{
                    padding: '8px 15px',
                    backgroundColor: task.status === 'completed' ? '#ccc' : '#28a745',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: task.status === 'completed' ? 'not-allowed' : 'pointer',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseOver={(e) => { if (task.status !== 'completed') e.target.style.backgroundColor = '#218838'; }}
                  onMouseOut={(e) => { if (task.status !== 'completed') e.target.style.backgroundColor = '#28a745'; }}
                >
                  Mark Completed
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>No tasks assigned.</p>
      )}
    </div>
  );
};

export default MyTasks;
