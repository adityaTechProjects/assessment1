import React from 'react';
import { Code2, MessageSquare, Globe, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="logo">
              <div className="logo-icon small">
                <Code2 size={20} />
              </div>
              <span className="logo-text">CodeCraft</span>
            </a>
            <p className="footer-description">
              Empowering the next generation of software engineers with world-class education and mentorship.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Social"><MessageSquare size={20} /></a>
              <a href="#" aria-label="Website"><Globe size={20} /></a>
              <a href="#" aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>
          
          <div className="footer-links-group">
            <h4>Curriculum</h4>
            <a href="#">Frontend Path</a>
            <a href="#">Backend & APIs</a>
            <a href="#">Full Stack</a>
            <a href="#">AI & Machine Learning</a>
          </div>
          
          <div className="footer-links-group">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
          </div>
          
          <div className="footer-links-group">
            <h4>Legal</h4>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} CodeCraft Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
