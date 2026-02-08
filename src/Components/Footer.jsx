import React from 'react';


const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#333', color: 'white', textAlign: 'center', padding: '20px', marginTop: 'auto' }}>
      <p>&copy; 2023 Your Company. All rights reserved.</p>
      <div>
        <a href="#privacy" style={{ color: 'white', margin: '0 10px' }}>Privacy Policy</a>
        <a href="#terms" style={{ color: 'white', margin: '0 10px' }}>Terms of Service</a>
        <a href="#contact" style={{ color: 'white', margin: '0 10px' }}>Contact Us</a>
        <a href="https://www.instagram.com/direct/inbox/" target="_blank" rel="noopener noreferrer" style={{ color: 'white', margin: '0 10px' }}>Instagram</a>
        <a href="https://www.facebook.com/nshimiyimana.protegenepopo" target="_blank" rel="noopener noreferrer" style={{ color: 'white', margin: '0 10px' }}>Facebook</a>
      </div>
    </footer>
  );
};

export default Footer;
