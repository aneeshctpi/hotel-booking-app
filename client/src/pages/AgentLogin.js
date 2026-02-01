import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AgentLogin = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Demo credentials
    if (credentials.username === 'agent' && credentials.password === 'admin123') {
      localStorage.setItem('agentAuth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials. Use: agent/admin123');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Portal Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              placeholder="Enter password"
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="auth-button">Login</button>
        </form>
        <div className="demo-info">
          <p><strong>Demo Credentials:</strong></p>
          <p>Username: agent</p>
          <p>Password: admin123</p>
        </div>
        <button 
          className="back-button"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default AgentLogin;
