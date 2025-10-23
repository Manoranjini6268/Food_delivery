import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  // If authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-card" style={{maxWidth: '600px'}}>
        <h1 style={{textAlign: 'center', marginBottom: '20px', color: '#667eea'}}>
          📋 Welcome to Survey App
        </h1>
        <p style={{textAlign: 'center', marginBottom: '30px', fontSize: '18px', color: '#666'}}>
          A complete MERN stack survey application with admin panel
        </p>

        <div style={{marginBottom: '30px'}}>
          <h3 style={{color: '#333', marginBottom: '15px'}}>Features:</h3>
          <ul style={{lineHeight: '2', color: '#666'}}>
            <li>✅ User authentication and authorization</li>
            <li>✅ Take surveys with random questions</li>
            <li>✅ Admin panel to manage questions</li>
            <li>✅ View all survey responses (Admin)</li>
          </ul>
        </div>

        <div className="alert alert-info" style={{marginBottom: '20px'}}>
          <strong>Demo Credentials:</strong><br/>
          <strong>Admin:</strong> username: <code>admin</code>, password: <code>admin123</code><br/>
          <strong>User:</strong> username: <code>user</code>, password: <code>user123</code>
        </div>

        <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
          <button 
            onClick={() => navigate('/login')} 
            className="btn btn-primary"
            style={{padding: '12px 30px'}}
          >
            Login
          </button>
          <button 
            onClick={() => navigate('/register')} 
            className="btn btn-secondary"
            style={{padding: '12px 30px'}}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
