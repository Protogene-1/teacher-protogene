import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MenuBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav style={{ padding: '10px', textAlign: 'center'}}>
      <button onClick={toggleMenu} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: 'white' }}>
        ☰
      </button>
      {isOpen && (
        <ul style={{ 
          listStyle: 'none', 
          padding: '15px', 
          margin: '10px 0 0 0', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'flex-start', 
          gap: '10px',
          backgroundColor: '#1e293b',
          position: 'absolute',
          border: '1px solid #334155',
          borderRadius: '8px',
          zIndex: 1000,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <li><a href="#home" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}> Home</a></li>
          <li><a href="#about" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}> About</a></li>
          <li><a href="#contact" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Contact</a></li>
          <li><a href="#team" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}> Team</a></li>
          <li><Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}> Logout</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default MenuBar;
