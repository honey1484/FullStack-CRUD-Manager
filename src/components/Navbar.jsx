import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard, UserPlus, LogIn } from 'lucide-react';

const Navbar = () => {
  const { token, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel" style={{ margin: '1rem', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
          KURise
        </h1>
      </Link>
      
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {token ? (
          <>
            <span style={{ color: 'var(--text-secondary)' }}>Welcome, <span style={{ color: 'var(--text-primary)' }}>{user?.username}</span></span>
            <Link to="/" className="btn btn-secondary">
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <button onClick={handleLogout} className="btn btn-danger">
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary">
              <LogIn size={18} /> Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              <UserPlus size={18} /> Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
