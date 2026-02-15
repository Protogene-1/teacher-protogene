import React from 'react';


const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#ffffff', color: '#111827', textAlign: 'center', padding: '20px', marginTop: 'auto', borderTop: '2px solid #2563eb' }}>
      <p style={{ color: '#6b7280' }}>&copy; 2026 Football Hub. All rights reserved.</p>
      <div>
        <a href="#privacy" style={{ color: '#2563eb', margin: '0 10px' }}>Privacy Policy</a>
        <a href="#terms" style={{ color: '#2563eb', margin: '0 10px' }}>Terms of Service</a>
        <a href="#contact" style={{ color: '#2563eb', margin: '0 10px' }}>Contact Us</a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', margin: '0 10px' }}>Instagram</a>
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', margin: '0 10px' }}>Facebook</a>
      </div>
    </footer>
  );
};

export default Footer;
