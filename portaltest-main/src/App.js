import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; // <--- WAJIB ADA: Agar CSS terbaca

// Import komponen dari folder components
import Login from './components/Login';
import EmployeeAssessment from './components/EmployeeAssessment';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/assessment" element={<EmployeeAssessment />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;