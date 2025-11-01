import React from 'react';
import { FaBitcoin } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo"><span className="accent">Crypto</span>Glass</div>
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Markets</a>
        <a href="#">Trends</a>
        <a href="#">Portfolio</a>
      </div>
      <FaBitcoin className="icon" />
    </nav>
  );
};

export default Navbar;