import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Load Google Sign-In API
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: 'your-google-client-id.apps.googleusercontent.com', // Replace with actual client ID
          callback: handleGoogleSignIn
        });
        
        window.google.accounts.id.renderButton(
          document.getElementById('google-signin-button'),
          { 
            theme: 'outline', 
            size: 'large',
            width: '100%'
          }
        );
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleGoogleSignIn = (response) => {
    // In a real app, you'd verify the JWT token on your backend
    console.log('Google Sign-In response:', response);
    
    // For demo purposes, we'll just set user as authenticated
    const userData = {
      name: 'Google User',
      email: 'user@gmail.com',
      authMethod: 'google'
    };
    
    localStorage.setItem('userAuth', JSON.stringify(userData));
    navigate('/user/hotels');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      // Demo login
      if (formData.email === 'user@demo.com' && formData.password === 'password') {
        const userData = {
          name: 'Demo User',
          email: formData.email,
          authMethod: 'email'
        };
        localStorage.setItem('userAuth', JSON.stringify(userData));
        navigate('/user/hotels');
      } else {
        setError('Invalid credentials. Use: user@demo.com / password');
      }
    } else {
      // Demo registration
      if (formData.name && formData.email && formData.password && formData.phone) {
        const userData = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          authMethod: 'email'
        };
        localStorage.setItem('userAuth', JSON.stringify(userData));
        navigate('/user/hotels');
      } else {
        setError('Please fill all fields');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? 'Sign In' : 'Create Account'}</h2>
        
        <div id="google-signin-button" className="google-signin-container"></div>
        
        <div className="divider">
          <span>or</span>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter your full name"
                  required={!isLogin}
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="Enter your phone number"
                  required={!isLogin}
                />
              </div>
            </>
          )}
          
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="auth-button">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button"
              className="switch-button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setFormData({ email: '', password: '', name: '', phone: '' });
              }}
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>

        {isLogin && (
          <div className="demo-info">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: user@demo.com</p>
            <p>Password: password</p>
          </div>
        )}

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

export default UserAuth;
