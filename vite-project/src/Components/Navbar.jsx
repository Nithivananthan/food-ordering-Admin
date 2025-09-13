import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';


function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false); 

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    navigate('/');
  };

  return (
    <nav className="admin-navbar">
      <div className="menu-icon" onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
      <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
        <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
        <Link to="/orders" onClick={() => setIsMenuOpen(false)}>Orders</Link>
        <Link to="/users" onClick={() => setIsMenuOpen(false)}>View Users</Link>
        <Link to="/foodadd" onClick={() => setIsMenuOpen(false)}>Add Foods</Link>
        <Link to="/foodlist" onClick={() => setIsMenuOpen(false)}>Foods List</Link>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;