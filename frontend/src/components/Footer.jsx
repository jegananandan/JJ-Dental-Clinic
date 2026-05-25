import React from 'react';
import { Phone, Mail, MapPin, Stethoscope } from 'lucide-react';

const Footer = ({ onNavClick }) => {
  const handleLinkClick = (e, viewName, hash) => {
    e.preventDefault();
    if (onNavClick) onNavClick(viewName, hash);
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <a href="#hero" className="logo" onClick={(e) => handleLinkClick(e, 'home', '#hero')}>
            <Stethoscope size={28} className="logo-icon" />
            <span>JJ Dental Clinic</span>
          </a>
          <p className="footer-desc">
            Providing exceptional dental care for beautiful, healthy smiles. Experience modern, pain-free treatments from our team of dedicated specialists.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#about" onClick={(e) => handleLinkClick(e, 'home', '#about')}>About Clinic</a></li>
            <li><a href="#services" onClick={(e) => handleLinkClick(e, 'home', '#services')}>Our Services</a></li>
            <li><a href="#gallery" onClick={(e) => handleLinkClick(e, 'home', '#gallery')}>Smile Gallery</a></li>
            <li><a href="#testimonials" onClick={(e) => handleLinkClick(e, 'home', '#testimonials')}>Testimonials</a></li>
            <li><a href="#faq" onClick={(e) => handleLinkClick(e, 'home', '#faq')}>FAQ</a></li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="footer-col">
          <h3>Contact Info</h3>
          <ul className="contact-details">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>123 Medical Plaza, Suite 400, New York, NY 10001</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <a href="tel:+15550192834">+1 (555) 019-2834</a>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <a href="mailto:info@jjdental.com">info@jjdental.com</a>
            </li>
          </ul>
        </div>

        {/* Working Hours Column */}
        <div className="footer-col">
          <h3>Opening Hours</h3>
          <ul className="opening-hours">
            <li>
              <span className="days">Monday - Friday</span>
              <span className="hours">8:00 AM - 7:00 PM</span>
            </li>
            <li>
              <span className="days">Saturday</span>
              <span className="hours">9:00 AM - 3:00 PM</span>
            </li>
            <li>
              <span className="days">Sunday</span>
              <span className="hours emergency">Emergency Only</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} JJ Dental Clinic. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <span className="dot">•</span>
            <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: 5rem 0 0 0;
          color: var(--text-secondary);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr 1.5fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .footer-col h3 {
          color: var(--text-primary);
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          position: relative;
        }

        .footer-col h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 30px;
          height: 2px;
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
        }

        .brand-col .logo {
          margin-bottom: 1.25rem;
          display: inline-flex;
        }

        .footer-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .social-links {
          display: flex;
          gap: 0.75rem;
        }

        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--bg-tertiary);
          color: var(--text-secondary);
          transition: var(--transition);
          border: 1px solid var(--border-color);
        }

        .social-icon:hover {
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          color: white;
          transform: translateY(-3px);
          box-shadow: 0 4px 10px -3px rgba(13, 148, 136, 0.4);
        }

        .footer-links {
          list-style: none;
        }

        .footer-links li {
          margin-bottom: 0.75rem;
        }

        .footer-links a {
          font-size: 0.95rem;
        }

        .footer-links a:hover {
          color: var(--primary);
          padding-left: 5px;
        }

        .contact-details {
          list-style: none;
        }

        .contact-details li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .contact-icon {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 3px;
        }

        .contact-details a:hover {
          color: var(--primary);
        }

        .opening-hours {
          list-style: none;
        }

        .opening-hours li {
          display: flex;
          justify-content: space-between;
          padding-bottom: 0.75rem;
          margin-bottom: 0.75rem;
          border-bottom: 1px dashed var(--border-color);
          font-size: 0.95rem;
        }

        .opening-hours li:last-child {
          border-bottom: none;
        }

        .opening-hours .days {
          font-weight: 550;
        }

        .opening-hours .hours {
          color: var(--text-primary);
        }

        .opening-hours .emergency {
          color: var(--danger);
          font-weight: 600;
        }

        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding: 2rem 0;
          font-size: 0.9rem;
        }

        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        @media (max-width: 576px) {
          .footer-bottom-content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }

        .footer-bottom-links {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .footer-bottom-links a:hover {
          color: var(--primary);
        }

        .dot {
          color: var(--text-muted);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
