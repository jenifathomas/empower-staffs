import React, { createContext, useContext, useState, useEffect } from 'react';
import { generatePassword } from './generatePassword.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state
  const [nextId, setNextId] = useState(1000);
  const [theme, setTheme] = useState(localStorage.getItem('ems-theme') || 'light');

  useEffect(() => {
    const storedUsers = localStorage.getItem('ems-users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      // Initialize with admin
      const initialUsers = [
        { id: '123456', username: '123456', password: 'thomas1848', role: 'admin', name: 'Admin', email: 'admin@company.com', phone: '123-456-7890', department: 'Management', hireDate: '2020-01-01', salary: 100000, attendance: [], payslips: [], appraisals: [], leaveRequests: [] }
      ];
      setUsers(initialUsers);
      localStorage.setItem('ems-users', JSON.stringify(initialUsers));
    }

    const storedCurrentUser = localStorage.getItem('ems-current-user');
    if (storedCurrentUser) {
      setCurrentUser(JSON.parse(storedCurrentUser));
    }

    const storedNextId = localStorage.getItem('ems-next-id');
    if (storedNextId) {
      setNextId(parseInt(storedNextId));
    } else {
      setNextId(1000);
      localStorage.setItem('ems-next-id', '1000');
    }

    const storedTheme = localStorage.getItem('ems-theme');
    if (storedTheme) {
      setTheme(storedTheme);
    }

    setLoading(false); // Set loading to false after initialization
  }, []);

  useEffect(() => {
    // Keep currentUser in sync with the users list
    if (currentUser) {
      const updatedCurrentUser = users.find(u => u.id === currentUser.id);
      // Deep comparison to prevent infinite loops
      if (updatedCurrentUser && JSON.stringify(currentUser) !== JSON.stringify(updatedCurrentUser)) {
        setCurrentUser(updatedCurrentUser);
        localStorage.setItem('ems-current-user', JSON.stringify(updatedCurrentUser));
      }
    }
  }, [users]); // This effect runs whenever the main 'users' list changes

  const login = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('ems-current-user', JSON.stringify(user));
      return user;
    }
    return null;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ems-current-user');
  };

  const addEmployee = (name, role, email, phone, department, hireDate, salary) => {
    const id = nextId.toString();
    const password = phone;
    const newEmployee = { id, username: id, password, role, name, email, phone, department, hireDate, salary, attendance: [], payslips: [], appraisals: [], leaveRequests: [] };
    const newUsers = [...users, newEmployee];
    setUsers(newUsers);
    localStorage.setItem('ems-users', JSON.stringify(newUsers));
    setNextId(nextId + 1);
    localStorage.setItem('ems-next-id', nextId + 1);
    return { id, password };
  };

  // Submit a leave request by employee
  const submitLeaveRequest = (userId, leaveRequest) => {
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        const newLeaveRequest = {
          id: Date.now().toString(),
          startDate: leaveRequest.startDate,
          endDate: leaveRequest.endDate,
          reason: leaveRequest.reason,
          leaveType: leaveRequest.leaveType,
          status: 'Pending',
          submittedAt: new Date().toISOString(),
        };
        const updatedLeaveRequests = user.leaveRequests ? [...user.leaveRequests, newLeaveRequest] : [newLeaveRequest];
        return { ...user, leaveRequests: updatedLeaveRequests };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  // Approve a leave request by HR
  const approveLeaveRequest = (userId, leaveRequestId) => {
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        const updatedLeaveRequests = user.leaveRequests.map(lr => {
          if (lr.id === leaveRequestId) {
            return { ...lr, status: 'Approved', decisionAt: new Date().toISOString() };
          }
          return lr;
        });
        return { ...user, leaveRequests: updatedLeaveRequests };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  // Reject a leave request by HR
  const rejectLeaveRequest = (userId, leaveRequestId) => {
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        const updatedLeaveRequests = user.leaveRequests.map(lr => {
          if (lr.id === leaveRequestId) {
            return { ...lr, status: 'Rejected', decisionAt: new Date().toISOString() };
          }
          return lr;
        });
        return { ...user, leaveRequests: updatedLeaveRequests };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  // Cancel a leave request by the user
  const cancelLeaveRequest = (userId, leaveRequestId) => {
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        const updatedLeaveRequests = user.leaveRequests.map(lr => {
          if (lr.id === leaveRequestId && lr.status === 'Pending') {
            return { ...lr, status: 'Cancelled', cancelledAt: new Date().toISOString() };
          }
          return lr;
        });
        return { ...user, leaveRequests: updatedLeaveRequests };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('ems-users', JSON.stringify(updatedUsers));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('ems-theme', newTheme);
  };

  if (loading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  return (
    <AuthContext.Provider value={{ currentUser, users, setUsers, login, logout, addEmployee, submitLeaveRequest, approveLeaveRequest, rejectLeaveRequest, cancelLeaveRequest, theme, toggleTheme, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
