import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { Menu, X, Sun, Moon, LogIn, LogOut, LayoutDashboard, Stethoscope } from 'lucide-react';

const Navbar = ({ onNavClick, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { isAuthenticated, logout } = useContext(AuthContext);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileLinkClick = (viewName, hash) => {
    setIsOpen(false);
    if (onNavClick) onNavClick(viewName, hash);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <a href="#hero" className="logo" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#hero'); }}>
          <Stethoscope size={28} className="logo-icon" />
          <span>JJ Dental Clinic</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <a href="#about" onClick={(e) => { e.preventDefault(); onNavClick('home', '#about'); }}>About</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); onNavClick('home', '#services'); }}>Services</a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); onNavClick('home', '#gallery'); }}>Smile Gallery</a>
          <a href="#testimonials" onClick={(e) => { e.preventDefault(); onNavClick('home', '#testimonials'); }}>Reviews</a>
          <a href="#faq" onClick={(e) => { e.preventDefault(); onNavClick('home', '#faq'); }}>FAQ</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); onNavClick('home', '#contact'); }}>Contact</a>
          
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {isAuthenticated ? (
            <>
              <button className="nav-btn-icon" onClick={() => onNavClick('admin')} title="Admin Dashboard">
                <LayoutDashboard size={20} />
              </button>
              <button className="btn btn-outline" onClick={logout} style={{ padding: '0.5rem 1rem' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <button className="btn btn-outline" onClick={() => onNavClick('login')} style={{ padding: '0.5rem 1rem' }}>
              <LogIn size={16} /> Staff Login
            </button>
          )}

          <a href="#booking" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }} onClick={(e) => { e.preventDefault(); onNavClick('home', '#booking'); }}>
            Book Now
          </a>
        </nav>

        {/* Mobile Toggle & Theme Button */}
        <div className="mobile-actions">
          <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu-drawer ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <a href="#about" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#about'); }}>About Clinic</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#services'); }}>Services</a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#gallery'); }}>Smile Gallery</a>
          <a href="#testimonials" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#testimonials'); }}>Patient Reviews</a>
          <a href="#faq" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#faq'); }}>FAQ</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#contact'); }}>Contact Us</a>
          
          <div className="mobile-nav-divider"></div>
          
          {isAuthenticated ? (
            <>
              <a href="#admin" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('admin'); }} className="mobile-admin-link">
                <LayoutDashboard size={18} /> Admin Dashboard
              </a>
              <button className="btn btn-outline" onClick={() => { logout(); setIsOpen(false); }} style={{ width: '100%' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <button className="btn btn-outline" onClick={() => handleMobileLinkClick('login')} style={{ width: '100%' }}>
              <LogIn size={16} /> Staff Login
            </button>
          )}

          <a href="#booking" className="btn btn-primary" onClick={(e) => { e.preventDefault(); handleMobileLinkClick('home', '#booking'); }} style={{ width: '100%', marginTop: '0.5rem' }}>
            Book Appointment
          </a>
        </nav>
      </div>

      {/* CSS styling for Navbar directly written in index.css or injected via styles */}
      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: var(--transition);
          background-color: transparent;
          border-bottom: 1px solid transparent;
        }

        .navbar-header.scrolled {
          background-color: var(--glass-bg);
          backdrop-filter: var(--glass-filter);
          -webkit-backdrop-filter: var(--glass-filter);
          box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.1);
          border-bottom: 1px solid var(--border-color);
        }

        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
          transition: var(--transition);
        }

        .navbar-header.scrolled .navbar-container {
          height: 70px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.4rem;
          color: var(--primary);
        }

        .logo-icon {
          color: var(--primary);
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .desktop-nav a {
          font-size: 0.95rem;
          font-weight: 550;
          color: var(--text-secondary);
        }

        .desktop-nav a:hover {
          color: var(--primary);
        }

        .theme-toggle-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          background-color: var(--bg-tertiary);
        }

        .theme-toggle-btn:hover {
          background-color: var(--border-color);
          transform: rotate(15deg);
        }

        .nav-btn-icon {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
          background-color: var(--bg-tertiary);
        }

        .nav-btn-icon:hover {
          background-color: var(--border-color);
        }

        .mobile-actions {
          display: none;
          align-items: center;
          gap: 1rem;
        }

        .hamburger-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          display: flex;
          align-items: center;
        }

        /* Mobile Drawer */
        .mobile-menu-drawer {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: calc(100vh - 80px);
          background-color: var(--bg-primary);
          z-index: 999;
          transform: translateX(100%);
          transition: var(--transition-slow);
          padding: 2rem 1.5rem;
          overflow-y: auto;
          border-top: 1px solid var(--border-color);
        }

        .navbar-header.scrolled + .mobile-menu-drawer {
          top: 70px;
          height: calc(100vh - 70px);
        }

        .mobile-menu-drawer.open {
          transform: translateX(0);
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .mobile-nav a {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-secondary);
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .mobile-nav a:hover {
          color: var(--primary);
        }

        .mobile-admin-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary) !important;
        }

        .mobile-nav-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 1rem 0;
        }

        @media (max-width: 992px) {
          .desktop-nav {
            display: none;
          }
          .mobile-actions {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
