import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Google, Facebook } from 'react-bootstrap-icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


export default function Registration() {
  const [form, setForm] = useState({ username: '', email: '', mobilenumber: '', password: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.username.trim()) newErrors.username = 'Username is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!form.mobilenumber.trim()) {
      newErrors.mobilenumber = 'mobilenumber number is required';
    } else if (!/^\d{10}$/.test(form.mobilenumber)) {
      newErrors.mobilenumber = 'Enter a valid 10-digit number';
    }
    if (!form.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', form, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    navigate('/');

  } catch (error) {
    console.error('Registration error:', error.response?.data || error.message);
    setErrors({ api: error.response?.data?.error || 'Registration failed' });
  }
  };

  return (
    <div className="d-flex vh-100">
      <div
        className="d-none d-md-flex flex-column justify-content-center align-items-center text-white p-5"
        style={{
          flex: 1,
          background: 'url("https://images.unsplash.com/photo-1581091870626-8c9f823387dd?auto=format&fit=crop&w=800&q=80") center/cover no-repeat',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <h1
          className="fw-bold mb-3"
          style={{
            fontSize: '2.2rem',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
          }}
        >
          Welcome to Resume Builder
        </h1>
        <p
          className="lead text-white"
          style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.5)' }}
        >
          Create your account and showcase your skills professionally.
        </p>
      </div>

      {/* Right Side */}
      <div
        className="d-flex flex-column justify-content-center align-items-center p-4"
        style={{ flex: 1, backgroundColor: '#f8f9fa' }}
      >
        <div
          className="card shadow-lg p-3"
          style={{ width: '100%', maxWidth: '360px', borderRadius: '15px' }}
        >
          <h2 className="text-center fw-bold mb-2 text-primary">Sign Up</h2>
          <p className="text-center text-muted mb-3">Create your account to get started</p>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-2">
              <input
                type="text"
                name="username"
                className={`form-control form-control-lg ${errors.username ? 'is-invalid' : ''}`}
                placeholder="Username"
                onChange={handleChange}
              />
              {errors.username && <div className="invalid-feedback">{errors.username}</div>}
            </div>

            {/* Email */}
            <div className="mb-2">
              <input
                type="email"
                name="email"
                className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
                placeholder="Email"
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            {/* mobilenumber */}
            <div className="mb-2">
              <input
                type="tel"
                name="mobilenumber"
                className={`form-control form-control-lg ${errors.mobilenumber ? 'is-invalid' : ''}`}
                placeholder="mobilenumber Number"
                onChange={handleChange}
              />
              {errors.mobilenumber && <div className="invalid-feedback">{errors.mobilenumber}</div>}
            </div>

            {/* Password */}
            <div className="mb-3">
              <input
                type="password"
                name="password"
                className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Password"
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 fw-bold mb-2"
              style={{ borderRadius: '10px', padding: '10px', fontSize: '0.95rem' }}
            >
              Register
            </button>
          </form>

          <div className="text-center mb-2 fw-semibold text-muted">OR</div>

          <div className="d-grid gap-2">
            <button className="btn btn-outline-danger d-flex align-items-center justify-content-center" style={{ borderRadius: '10px', gap: '8px', padding: '8px' }}>
              <Google /> Sign up with Google
            </button>
            <button className="btn btn-outline-primary d-flex align-items-center justify-content-center" style={{ borderRadius: '10px', gap: '8px', padding: '8px' }}>
              <Facebook /> Sign up with Facebook
            </button>
          </div>

          <p className="text-center text-muted mt-3" style={{ fontSize: '0.9rem' }}>
            Already have an account? <a href="/" className="text-primary fw-semibold">Login</a>
          </p>

          <p className="text-center text-muted mt-1" style={{ fontSize: '0.75rem' }}>
            © {new Date().getFullYear()} MyPortfolio. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
