
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api/auth';

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { handleLogin } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username.trim() || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username.trim(),
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.');
      }

      handleLogin({
        id: data.id,
        username: data.username
      });

      navigate('/home');
    } catch (err) {
      setError(err.message || 'Unable to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <span className="eyebrow">WELCOME BACK ✳</span>

        <h1>HEY AGAIN!</h1>

        <p className="section-description">
          Your ISGS people are waiting. Let's get you in.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">USERNAME</label>
            <input
              id="username"
              className="form-control"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Your username"
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">PASSWORD</label>
            <input
              id="password"
              className="form-control"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Your password"
              autoComplete="current-password"
              required
            />
          </div>

          {error && <div className="form-message">{error}</div>}

          <button
            className="btn btn-purple"
            type="submit"
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? 'LOGGING IN...' : 'LET ME IN ↗'}
          </button>
        </form>

        <div className="form-footer">
          New around here? <Link to="/register">JOIN THE COMMUNITY</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
