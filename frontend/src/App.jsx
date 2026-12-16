import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import VerifyOtp from './pages/VerifyOtp';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import SalarySlip from './pages/SalarySlip';
import Departments from './pages/Departments';
import Attendance from './pages/Attendance';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';
import Leaves from './pages/Leaves';
import AI from './pages/AI';
import Reports from './pages/Reports';

function App() {
  // Clear any legacy persistent localStorage login so browser restarts always require fresh login
  if (localStorage.getItem('user')) {
    localStorage.removeItem('user');
  }

  const PrivateRoute = ({ children }) => {
    try {
      const raw = sessionStorage.getItem('user');
      if (!raw) return <Navigate to="/login" replace />;
      const parsed = JSON.parse(raw);
      const SESSION_MAX_AGE_MS = 60 * 60 * 1000; // 1 hour max session age
      const isExpired = parsed?.loginAt && (Date.now() - parsed.loginAt > SESSION_MAX_AGE_MS);
      if (!parsed?.username || isExpired) {
        sessionStorage.removeItem('user');
        return <Navigate to="/login" replace />;
      }
      return children;
    } catch {
      sessionStorage.removeItem('user');
      return <Navigate to="/login" replace />;
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Navigate to="/signup" />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        {/* Protected Enterprise Routes */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/employees" element={<PrivateRoute><Employees /></PrivateRoute>} />
        <Route path="/salary-slip" element={<PrivateRoute><SalarySlip /></PrivateRoute>} />
        <Route path="/salary-slip/:id" element={<PrivateRoute><SalarySlip /></PrivateRoute>} />
        <Route path="/my-payslip" element={<PrivateRoute><SalarySlip /></PrivateRoute>} />
        <Route path="/departments" element={<PrivateRoute><Departments /></PrivateRoute>} />
        <Route path="/attendance" element={<PrivateRoute><Attendance /></PrivateRoute>} />
        <Route path="/projects" element={<PrivateRoute><Projects /></PrivateRoute>} />
        <Route path="/tasks" element={<PrivateRoute><Tasks /></PrivateRoute>} />
        <Route path="/leaves" element={<PrivateRoute><Leaves /></PrivateRoute>} />
        <Route path="/ai" element={<PrivateRoute><AI /></PrivateRoute>} />
        <Route path="/reports" element={<PrivateRoute><Reports /></PrivateRoute>} />
        
        {/* Default Catch-all */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
