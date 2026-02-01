import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ReceptionLogin = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [receptionUsers, setReceptionUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load reception users from localStorage
    const savedUsers = JSON.parse(localStorage.getItem('receptionUsers') || '[]');
    setReceptionUsers(savedUsers);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const account = receptionUsers.find(
      acc => acc.username === credentials.username && acc.password === credentials.password
    );

    if (account) {
      const receptionData = {
        username: account.username,
        hotelId: account.hotelId,
        hotelName: account.hotelName,
        fullName: account.fullName,
        role: 'reception'
      };
      localStorage.setItem('receptionAuth', JSON.stringify(receptionData));
      navigate('/reception/dashboard');
    } else {
      setError('Invalid credentials. Please contact your administrator.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Reception Portal Login</h2>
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

export default ReceptionLogin;
