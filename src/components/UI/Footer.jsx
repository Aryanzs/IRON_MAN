import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-logo">
          <svg viewBox="0 0 100 100" className="footer-logo-svg">
            <polygon points="50,10 90,35 90,65 50,90 10,65 10,35" />
          </svg>
        </div>
        <p className="footer-text">Stark Industries • Est. 1939</p>
        <p className="footer-tagline">"I am Iron Man"</p>
      </div>
    </footer>
  );
};

export default Footer;