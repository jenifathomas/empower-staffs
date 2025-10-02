import React, { useState, useEffect } from 'react';
import './MyPayslip.css'; // Assuming we create a CSS file for styling

const MyPayslip = () => {
  const [payslip, setPayslip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Assume user ID is stored in localStorage or context after login
  const userId = localStorage.getItem('userId') || '1'; // Default to 1 for demo

  useEffect(() => {
    fetchPayslip();
  }, []);

  const fetchPayslip = async () => {
    try {
      setLoading(true);
      // Assuming the API has a payslip endpoint for the user
      const response = await fetch(`https://68cfe39eec1a5ff33825d1d5.mockapi.io/empower/staffs/${userId}/payslip`);
      if (!response.ok) {
        throw new Error('Failed to fetch payslip');
      }
      const data = await response.json();
      setPayslip(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const downloadPayslip = () => {
    // Simple download as JSON for demo; in real app, generate PDF
    const dataStr = JSON.stringify(payslip, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `payslip_${userId}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (loading) return <div>Loading payslip...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!payslip) return <div>No payslip data available</div>;

  return (
    <div className="my-payslip">
      <h2>My Payslip</h2>
      <div className="payslip-details">
        <p><strong>Employee ID:</strong> {payslip.employeeId}</p>
        <p><strong>Name:</strong> {payslip.name}</p>
        <p><strong>Month:</strong> {payslip.month}</p>
        <p><strong>Year:</strong> {payslip.year}</p>
        <p><strong>Basic Salary:</strong> {formatCurrency(payslip.basicSalary)}</p>
        <p><strong>HRA:</strong> {formatCurrency(payslip.hra)}</p>
        <p><strong>Conveyance:</strong> {formatCurrency(payslip.conveyance)}</p>
        <p><strong>Medical Allowance:</strong> {formatCurrency(payslip.medicalAllowance)}</p>
        <p><strong>LTA:</strong> {formatCurrency(payslip.lta)}</p>
        <p><strong>Deductions:</strong> {formatCurrency(payslip.deductions)}</p>
        <p><strong>Net Salary:</strong> {formatCurrency(payslip.netSalary)}</p>
      </div>
      <button onClick={downloadPayslip} className="download-btn">Download Payslip</button>
    </div>
  );
};

export default MyPayslip;
