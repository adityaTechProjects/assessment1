import React, { useState, useEffect } from 'react';
import { Code2, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'glass' : ''}`}>
      <div className="container header-content">
        <a href="#" className="logo">
          <div className="logo-icon">
            <Code2 size={24} />
          </div>
          <span className="logo-text">CodeCraft<span className="text-secondary">Academy</span></span>
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? 'open glass' : ''}`}>
          <a href="#curriculum" onClick={() => setMobileMenuOpen(false)}>Curriculum</a>
          <a href="#mentorship" onClick={() => setMobileMenuOpen(false)}>Mentorship</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Success Stories</a>
          <button className="btn btn-primary nav-cta">Enroll Now</button>
        </nav>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
