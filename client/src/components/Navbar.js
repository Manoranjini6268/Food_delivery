import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          📋 Survey App
        </Link>
        
        {isAuthenticated ? (
          <div className="navbar-menu">
            <Link to="/dashboard" className="navbar-link">Dashboard</Link>
            <Link to="/take-survey" className="navbar-link">Take Survey</Link>
            {isAdmin && (
              <>
                <Link to="/admin" className="navbar-link">Admin Panel</Link>
                <Link to="/admin/responses" className="navbar-link">View Responses</Link>
              </>
            )}
            <div className="navbar-user">
              <span className="user-info">
                {user?.username} 
                {isAdmin && <span className="badge badge-admin">Admin</span>}
              </span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div className="navbar-menu">
            <Link to="/login" className="navbar-link">Login</Link>
            <Link to="/register" className="navbar-link">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
