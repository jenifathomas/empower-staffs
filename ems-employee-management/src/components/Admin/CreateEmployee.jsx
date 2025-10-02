import React, { useState } from 'react';
import { useAuth } from '../../utils/auth.jsx';

const CreateEmployee = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('employee');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [hireDate, setHireDate] = useState('');
  const [salary, setSalary] = useState('');
  const { addEmployee } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      const { id, password } = addEmployee(name.trim(), role, email, phone, department, hireDate, parseFloat(salary));
      alert(`Employee created successfully!\nEmployee ID: ${id}\nPassword: ${password}\nPlease note down the password as it won't be shown again.`);
      setName('');
      setRole('employee');
      setEmail('');
      setPhone('');
      setDepartment('');
      setHireDate('');
      setSalary('');
    }
  };

  return (
    <div>
      <h3>Create New Employee</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Phone
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </label>
        <label>
          Department
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />
        </label>
        <label>
          Hire Date
          <input
            type="date"
            value={hireDate}
            onChange={(e) => setHireDate(e.target.value)}
            required
          />
        </label>
        <label>
          Salary
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            required
          />
        </label>
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="employee">Employee</option>
            <option value="tl">Team Leader</option>
            <option value="hr">HR</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <button type="submit">Create Employee</button>
      </form>
    </div>
  );
};

export default CreateEmployee;
