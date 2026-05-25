import React from 'react';
import { CheckCircle2, Award } from 'lucide-react';

const About = ({ content = {}, onLearnMoreClick }) => {
  const {
    sectionTitle = 'Welcome to JJ Dental Clinic',
    title = 'We are dedicated to providing the highest quality dental treatments',
    description = 'For over a decade, JJ Dental Clinic has been a leader in comprehensive and cosmetic dentistry. We believe in customized treatment plans designed specifically for your goals, keeping you comfortable, informed, and involved in every step of the way. Our clinic features advanced diagnostic tools, dental laser systems, and ergonomic dental suites that make your visit stress-free.',
    bulletPoints = [
      'Comfortable, spa-like clinic environment',
      'Digitally guided implants for precise restoration',
      'Specialized, gentle care for children and seniors',
      'Strict adherence to international sterilization standards'
    ],
    stats = [
      { label: 'Happy Patients', value: '15,000+' },
      { label: 'Years of Smiles', value: '12+' },
      { label: 'Specialist Doctors', value: '6+' },
      { label: 'Success Rate', value: '99.8%' }
    ]
  } = content;

  return (
    <section id="about" className="about-section section-padding">
      <div className="container about-container">
        {/* Left Stats Grid */}
        <div className="about-stats-grid">
          <div className="about-visual-box card glass">
            <Award className="award-icon animate-pulse" size={48} />
            <h3>Accredited Facility</h3>
            <p>Certified by the International Dental Association</p>
          </div>
          
          <div className="stats-inner-grid">
            {stats.map((stat, idx) => (
              <div className="stat-card card" key={idx}>
                <span className="stat-value text-gradient">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Info Column */}
        <div className="about-info">
          <span className="sub-title">{sectionTitle}</span>
          <h2>{title}</h2>
          <p className="desc">{description}</p>
          
          <ul className="bullet-points">
            {bulletPoints.map((point, index) => (
              <li key={index}>
                <CheckCircle2 size={20} className="check-icon" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          
          <button className="btn btn-outline" onClick={onLearnMoreClick}>
            Meet Our Specialists
          </button>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: var(--bg-secondary);
        }

        .about-container {
          display: grid;
          grid-template-columns: 1.1fr 1.2fr;
          gap: 5rem;
          align-items: center;
        }

        @media (max-width: 992px) {
          .about-container {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
        }

        .about-stats-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .about-visual-box {
          padding: 2.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          border-left: 4px solid var(--primary);
        }

        .award-icon {
          color: var(--primary);
        }

        .about-visual-box h3 {
          font-size: 1.3rem;
          color: var(--text-primary);
        }

        .about-visual-box p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .stats-inner-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .stat-card {
          padding: 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .stat-value {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 550;
        }

        /* Right column styling */
        .about-info .sub-title {
          color: var(--primary);
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 0.85rem;
          margin-bottom: 0.75rem;
          display: block;
        }

        .about-info h2 {
          font-size: 2.3rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
          line-height: 1.25;
        }

        .about-info .desc {
          color: var(--text-secondary);
          font-size: 1.05rem;
          margin-bottom: 2rem;
        }

        .bullet-points {
          list-style: none;
          margin-bottom: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bullet-points li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--text-primary);
        }

        .check-icon {
          color: var(--primary);
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
};

export default About;
