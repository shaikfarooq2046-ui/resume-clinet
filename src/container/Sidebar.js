// src/Container/Sidebar.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { PersonCircle, BoxArrowRight, House, FileText } from 'react-bootstrap-icons';

export default function Sidebar() {
  const[name, setNaame] = useState('');
  const navigate = useNavigate();

useEffect( () => {
   userData();
}, []);

const userData = async () => {
  const res = localStorage.getItem('user');

  if (res) {
    const user = JSON.parse(res);
    setNaame(user.username);
  } else {
    console.log("No user found in localStorage");
  }
};

const handleLogout = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  navigate('/');
};

  return (
    <div
      className="d-flex flex-column bg-light"
      style={{ width: '250px', minHeight: '100vh', padding: '20px' }}
    >
      {/* User Profile */}
      <div className="text-center mb-4">
        <PersonCircle size={80} className="text-primary mb-2" />
        <h5 className="fw-bold">{name}</h5>
        {/* <p className="text-muted">Admin</p> */}
      </div>

      {/* Navigation Links */}
      <div className="flex-grow-1">
        <button
          className="btn btn-light w-100 text-start mb-2 d-flex align-items-center"
          onClick={() => navigate('/dashboard')}
        >
          <House className="me-2" /> Dashboard
        </button>
        <button
          className="btn btn-light w-100 text-start mb-2 d-flex align-items-center"
          onClick={() => navigate('/cvs')}
        >
          <FileText className="me-2" /> My CVs
        </button>
        {/* Add more navigation buttons here */}
      </div>

      {/* Logout Button */}
      <div className="mt-auto">
        <button
          className="btn btn-danger w-100 d-flex align-items-center justify-content-center"
          onClick={handleLogout}
        >
          <BoxArrowRight className="me-2" /> Logout
        </button>
      </div>
    </div>
  );
}
