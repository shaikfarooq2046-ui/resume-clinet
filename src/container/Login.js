import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!form.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    } 
    try {
    const response = await axios.post('http://localhost:5000/api/auth/login', form, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    navigate('/dashboard');

  } catch (error) {
    console.error('Login error:', error.response?.data || error.message);
    setErrors({ api: error.response?.data?.error || 'Login failed' });
  }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        className="card shadow-lg p-5"
        style={{ width: '28rem', borderRadius: '15px', backgroundColor: 'white' }}
      >
        <h2 className="text-center mb-4 fw-bold text-primary">Welcome Back</h2>
        <p className="text-center text-muted mb-4">Login to your account to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="Enter your email"
              onChange={handleChange}
              style={{ borderRadius: '10px', padding: '12px' }}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              placeholder="Enter your password"
              onChange={handleChange}
              style={{ borderRadius: '10px', padding: '12px' }}
            />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 fw-bold"
            style={{ borderRadius: '10px', padding: '10px', fontSize: '1rem' }}
          >
            Login
          </button>

          <div className="text-center mt-3">
            <small className="text-muted">
              Don't have an account?{' '}
              <a href="/register" className="text-primary fw-semibold">
                Register
              </a>
            </small>
          </div>
        </form>

        <div className="text-center mt-4">
          <small className="text-muted">© {new Date().getFullYear()} MyPortfolio. All rights reserved.</small>
        </div>
      </div>
    </div>
  );
}
