import React from 'react';
import { Calendar, PhoneCall, ShieldCheck, HeartPulse, Award, Video } from 'lucide-react';

const Hero = ({ content = {}, onCtaClick, onConsultationClick }) => {
  const {
    title = 'Premium Dental Care for a Radiant Smile',
    subtitle = 'Experience state-of-the-art treatments with advanced technology in a warm, welcoming environment. Your health and comfort are our top priorities.',
    ctaText = 'Book Appointment',
    emergencyPhone = '+1 (555) 019-2834',
    emergencyText = 'Need Urgent Care? Call our 24/7 emergency line',
    badges = [
      { id: 1, title: 'Experienced Dentists', desc: 'Over 15+ years of clinical excellence' },
      { id: 2, title: 'Advanced Technology', desc: 'Modern equipment and digital scans' },
      { id: 3, title: 'Affordable Care', desc: 'Flexible payments & insurance coverage' }
    ]
  } = content;

  // Render badge icons dynamically based on index/id
  const getBadgeIcon = (id) => {
    switch (id) {
      case 1: return <Award className="badge-icon" size={24} />;
      case 2: return <HeartPulse className="badge-icon" size={24} />;
      case 3: return <ShieldCheck className="badge-icon" size={24} />;
      default: return <ShieldCheck className="badge-icon" size={24} />;
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        {/* Left Info Column */}
        <div className="hero-info animate-fade-in">
          <div className="emergency-badge">
            <PhoneCall size={16} />
            <span>{emergencyPhone}</span>
          </div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onCtaClick}>
              <Calendar size={18} />
              <span>{ctaText}</span>
            </button>
            <button className="btn btn-secondary" onClick={onConsultationClick}>
              <Video size={18} />
              <span>Online Consultation</span>
            </button>
          </div>

          <p className="emergency-note">{emergencyText}</p>
        </div>

        {/* Right Visual Column (Premium CSS / SVG Composition) */}
        <div className="hero-visual">
          <div className="visual-bg-circle pulse-soft"></div>
          <div className="visual-card glass">
            {/* SVG Tooth / Smile Medical Graphic */}
            <svg viewBox="0 0 100 100" className="tooth-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="60%" stopColor="#f0fdfa" />
                  <stop offset="100%" stopColor="#99f6e4" />
                </linearGradient>
                <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Healthy Tooth Shape */}
              <path 
                d="M 50 15 
                   C 36 15, 34 26, 32 35 
                   C 30 45, 27 55, 32 75 
                   C 34 83, 38 88, 41 85 
                   C 44 82, 46 72, 50 72 
                   C 54 72, 56 82, 59 85 
                   C 62 88, 66 83, 68 75 
                   C 73 55, 70 45, 68 35 
                   C 66 26, 64 15, 50 15 Z" 
                fill="url(#toothGrad)" 
                stroke="#2dd4bf" 
                strokeWidth="2.5" 
                filter="url(#glow)"
              />
              {/* Cute Shiny Smile Arc */}
              <path d="M 40 45 Q 50 52 60 45" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
              {/* Sparkle sparkles */}
              <path d="M 22 28 L 24 33 L 29 35 L 24 37 L 22 42 L 20 37 L 15 35 L 20 33 Z" fill="url(#sparkleGrad)" />
              <path d="M 75 22 L 76.5 26 L 80.5 27.5 L 76.5 29 L 75 33 L 73.5 29 L 69.5 27.5 L 73.5 26 Z" fill="url(#sparkleGrad)" />
            </svg>
            <div className="visual-card-info">
              <h4>Modern Facility</h4>
              <p>100% Sterile & Comfort-First</p>
            </div>
          </div>
          
          <div className="visual-badge-overlay badge-1 glass">
            <span className="badge-number">15k+</span>
            <span className="badge-text">Smiles Restored</span>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="trust-badges-container container">
        <div className="trust-badges-grid">
          {badges.map((badge) => (
            <div className="trust-badge-card card" key={badge.id}>
              <div className="badge-icon-wrapper">
                {getBadgeIcon(badge.id)}
              </div>
              <div className="badge-info">
                <h3>{badge.title}</h3>
                <p>{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding-top: 180px;
          padding-bottom: 6rem;
          background: linear-gradient(180deg, var(--secondary-light) 0%, var(--bg-primary) 100%);
          overflow: hidden;
        }

        body.dark-mode .hero-section {
          background: linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 5rem;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }
          .hero-section {
            padding-top: 140px;
            padding-bottom: 4rem;
          }
        }

        .emergency-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-xl);
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 10px rgba(13, 148, 136, 0.1);
        }

        body.dark-mode .emergency-badge {
          color: #2dd4bf;
          background-color: rgba(45, 212, 191, 0.15);
        }

        .hero-info h1 {
          font-size: 3.5rem;
          color: var(--text-primary);
          line-height: 1.15;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }

        .hero-info p {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 600px;
        }

        @media (max-width: 992px) {
          .hero-info p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-info h1 {
            font-size: 2.5rem;
          }
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        @media (max-width: 992px) {
          .hero-actions {
            justify-content: center;
          }
        }

        @media (max-width: 576px) {
          .hero-actions {
            flex-direction: column;
            gap: 1rem;
            align-items: stretch;
          }
        }

        .emergency-note {
          font-size: 0.85rem !important;
          color: var(--text-muted) !important;
          margin-bottom: 0 !important;
        }

        /* Right visual column styling */
        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .visual-bg-circle {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(13, 148, 136, 0.2) 0%, rgba(2, 132, 199, 0.2) 100%);
          z-index: 1;
        }

        .visual-card {
          position: relative;
          width: 280px;
          height: 320px;
          border-radius: var(--radius-xl);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          z-index: 2;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.05);
        }

        .tooth-svg {
          width: 140px;
          height: 140px;
          margin-top: 1rem;
        }

        .visual-card-info {
          text-align: center;
        }

        .visual-card-info h4 {
          color: var(--text-primary);
          font-size: 1.1rem;
        }

        .visual-card-info p {
          color: var(--text-secondary);
          font-size: 0.85rem;
          margin: 0;
        }

        .visual-badge-overlay {
          position: absolute;
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-md);
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          z-index: 3;
        }

        .badge-1 {
          right: 20px;
          top: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .badge-number {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--primary);
          font-family: var(--font-heading);
          line-height: 1.1;
        }

        .badge-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        /* Trust badges row */
        .trust-badges-container {
          position: relative;
          z-index: 5;
        }

        .trust-badges-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 992px) {
          .trust-badges-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .trust-badge-card {
          display: flex;
          gap: 1.25rem;
          padding: 2rem;
          align-items: flex-start;
        }

        .badge-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          border-radius: var(--radius-md);
          background-color: var(--primary-light);
          color: var(--primary);
          flex-shrink: 0;
        }

        body.dark-mode .badge-icon-wrapper {
          background-color: rgba(45, 212, 191, 0.15);
          color: #2dd4bf;
        }

        .badge-info h3 {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .badge-info p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin: 0;
        }
      `}</style>
    </section>
  );
};

export default Hero;
