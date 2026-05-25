import React, { useState } from 'react';
import { 
  Sparkles, Activity, Grid, Sun, Shield, Heart, Flame, Scissors, Star, 
  ArrowRight, X, Calendar, CheckSquare
} from 'lucide-react';

const Services = ({ services = [], onBookClick }) => {
  const [selectedService, setSelectedService] = useState(null);

  // Fallback defaults if services array is empty
  const defaultServices = [
    { id: 'cleaning', title: 'Teeth Cleaning & Prevention', icon: 'Sparkles', desc: 'Professional scale, polish, and dental exams to maintain healthy teeth, fresh breath, and prevent gum disease.', details: 'Routine check-ups, deep scaling, root planing, and personalized oral hygiene instructions.' },
    { id: 'root-canal', title: 'Root Canal Treatment', icon: 'Activity', desc: 'Gentle, pain-free endodontic therapy using micro-instruments to save infected teeth and eliminate toothache.', details: 'Single-visit root canals, digital pulp imaging, and durable custom crowns.' },
    { id: 'braces', title: 'Braces & Aligners', icon: 'Grid', desc: 'Transform your smile with custom braces or clear invisible aligners (Invisalign) tailored for teens and adults.', details: 'Clear ceramic brackets, metal braces, and 3D-guided custom aligner plans.' },
    { id: 'whitening', title: 'Professional Whitening', icon: 'Sun', desc: 'In-office laser teeth whitening system that brightens your enamel by up to 8 shades in just 45 minutes.', details: 'Custom take-home trays and professional Zoom whitening sessions.' },
    { id: 'implants', title: 'Dental Implants', icon: 'Shield', desc: 'Permanent, natural-looking tooth replacement options using high-quality titanium roots and ceramic crowns.', details: 'Single tooth implants, multiple teeth implants, and All-on-4 full arch rehabilitation.' },
    { id: 'pediatric', title: 'Pediatric Dentistry', icon: 'Heart', desc: 'Friendly, gentle, and fun dental care for infants, children, and teens. We help build lifelong healthy habits.', details: 'Fluoride treatments, dental sealants, space maintainers, and anxiety-free visits.' },
    { id: 'smile-makeover', title: 'Smile Makeover', icon: 'Flame', desc: 'A complete transformation of your smile using a combination of veneers, implants, and alignment therapies.', details: 'Digital smile design, diagnostic mockups, and cosmetic bonding.' },
    { id: 'extraction', title: 'Tooth Extraction', icon: 'Scissors', desc: 'Comfortable, safe extractions of damaged teeth or impacted wisdom teeth under local anesthesia or sedation.', details: 'Surgical extractions, wisdom tooth extraction, and socket preservation.' },
    { id: 'cosmetic', title: 'Cosmetic Dentistry', icon: 'Star', desc: 'Enhance your appearance with cosmetic bonding, composite fillings, and dental veneers that blend in seamlessly.', details: 'Porcelain veneers, cosmetic contouring, and metal-free restorations.' }
  ];

  const activeServices = services && services.length > 0 ? services : defaultServices;

  // Icon Resolver
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles size={26} />;
      case 'Activity': return <Activity size={26} />;
      case 'Grid': return <Grid size={26} />;
      case 'Sun': return <Sun size={26} />;
      case 'Shield': return <Shield size={26} />;
      case 'Heart': return <Heart size={26} />;
      case 'Flame': return <Flame size={26} />;
      case 'Scissors': return <Scissors size={26} />;
      case 'Star': return <Star size={26} />;
      default: return <Sparkles size={26} />;
    }
  };

  return (
    <section id="services" className="services-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">What We Do</span>
          <h2>Comprehensive Dental Services</h2>
          <p>We combine medical expertise with state-of-the-art procedures to offer high-quality care across all dental specialities.</p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {activeServices.map((service) => (
            <div className="service-card card" key={service.id}>
              <div className="service-icon-wrapper">
                {getIcon(service.icon)}
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              
              <button 
                className="learn-more-btn"
                onClick={() => setSelectedService(service)}
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Details Drawer Overlay */}
      {selectedService && (
        <div className="drawer-overlay" onClick={() => setSelectedService(null)}>
          <div className="drawer-container glass" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close-btn" onClick={() => setSelectedService(null)}>
              <X size={24} />
            </button>
            
            <div className="drawer-header">
              <div className="drawer-icon-wrapper">
                {getIcon(selectedService.icon)}
              </div>
              <h2>{selectedService.title}</h2>
            </div>
            
            <div className="drawer-body">
              <p className="drawer-main-desc">{selectedService.desc}</p>
              
              <div className="drawer-features">
                <h4>What's Included in the Treatment:</h4>
                <div className="features-list">
                  {selectedService.details.split(', ').map((detail, idx) => (
                    <div className="feature-item" key={idx}>
                      <CheckSquare size={16} className="feature-icon" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="drawer-alert">
                <p>Have questions? Book a Consultation or consult our dentists online.</p>
              </div>
            </div>

            <div className="drawer-footer">
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  setSelectedService(null);
                  if (onBookClick) onBookClick();
                }}
                style={{ width: '100%' }}
              >
                <Calendar size={18} />
                <span>Book This Treatment</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .services-section {
          background-color: var(--bg-primary);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }

        .service-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.25rem;
        }

        .service-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 54px;
          height: 54px;
          border-radius: var(--radius-md);
          background-color: var(--primary-light);
          color: var(--primary);
          transition: var(--transition);
        }

        body.dark-mode .service-icon-wrapper {
          background-color: rgba(45, 212, 191, 0.15);
          color: #2dd4bf;
        }

        .service-card:hover .service-icon-wrapper {
          background-color: var(--primary);
          color: white;
          transform: scale(1.05);
        }

        .service-card h3 {
          font-size: 1.3rem;
          color: var(--text-primary);
        }

        .service-card p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          flex-grow: 1;
        }

        .learn-more-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--primary);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0;
          transition: var(--transition);
        }

        .learn-more-btn:hover {
          color: var(--primary-hover);
        }

        .learn-more-btn:hover svg {
          transform: translateX(4px);
        }

        /* Drawer Overlay styling */
        .drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(15, 23, 42, 0.4);
          z-index: 1050;
          display: flex;
          justify-content: flex-end;
          animation: fadeIn 0.3s ease;
        }

        .drawer-container {
          width: 100%;
          max-width: 460px;
          height: 100%;
          background: var(--bg-primary);
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          padding: 2.5rem;
          position: relative;
          animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .drawer-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .drawer-close-btn:hover {
          color: var(--primary);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-top: 1rem;
          margin-bottom: 2rem;
        }

        .drawer-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          border-radius: var(--radius-md);
          background-color: var(--primary-light);
          color: var(--primary);
        }

        body.dark-mode .drawer-icon-wrapper {
          background-color: rgba(45, 212, 191, 0.15);
          color: #2dd4bf;
        }

        .drawer-header h2 {
          font-size: 1.6rem;
          color: var(--text-primary);
        }

        .drawer-body {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          overflow-y: auto;
          margin-bottom: 2rem;
        }

        .drawer-main-desc {
          font-size: 1.05rem;
          color: var(--text-primary);
          line-height: 1.7;
        }

        .drawer-features h4 {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .feature-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .drawer-alert {
          background-color: var(--secondary-light);
          border: 1px solid var(--border-color);
          padding: 1.25rem;
          border-radius: var(--radius-md);
        }

        body.dark-mode .drawer-alert {
          background-color: rgba(2, 132, 199, 0.1);
        }

        .drawer-alert p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .drawer-footer {
          margin-top: auto;
        }
      `}</style>
    </section>
  );
};

export default Services;
