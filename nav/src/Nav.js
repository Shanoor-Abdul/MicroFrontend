import React from 'react';
import { Link } from 'react-router-dom';
import './styles.css';

const Nav = () => (
  <nav className="navbar">
    <div className="nav-brand">MicroFrontend</div>
    <ul className="nav-links">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/dashboard">Dashboard</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/calculator">Calculator</Link></li>
    </ul>
  </nav>
);

export default Nav;
