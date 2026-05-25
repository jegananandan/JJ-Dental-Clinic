import React from 'react';
import { ShieldCheck, HeartPulse, Clock, Sparkles, Star, Users } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <ShieldCheck size={28} />,
      title: 'Advanced Sterilization',
      desc: 'We follow stringent OSHA and FDA protocols, operating medical-grade autoclave sterilization processes for all clinical items.'
    },
    {
      icon: <HeartPulse size={28} />,
      title: 'Pain-Free Technology',
      desc: 'We utilize advanced computer-controlled local anesthesia systems and gentle dental lasers for zero-pain therapies.'
    },
    {
      icon: <Clock size={28} />,
      title: '24/7 Emergency Care',
      desc: 'Our emergency dental specialists are on-call round the clock, ensuring rapid diagnostic response and immediate triage.'
    },
    {
      icon: <Sparkles size={28} />,
      title: 'Smile Customization',
      desc: 'We use Digital Smile Design (DSD) to preview your treatment outcomes and customize veneers, caps, and alignments.'
    },
    {
      icon: <Users size={28} />,
      title: 'Multidisciplinary Team',
      desc: 'Our certified specialists coordinate across cosmetic, surgical, and pediatric paths to offer comprehensive care.'
    },
    {
      icon: <Star size={28} />,
      title: 'Affordable Integrity',
      desc: 'Enjoy clear pricing, flexible interest-free monthly installment subscriptions, and major insurance coverages.'
    }
  ];

  return (
    <section className="why-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Our Merits</span>
          <h2>Why Patients Trust Us</h2>
          <p>We deliver an exceptional clinical experience centered on advanced technologies, patient comfort, and long-term results.</p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, idx) => (
            <div className="benefit-card card" key={idx}>
              <div className="benefit-icon">
                {benefit.icon}
              </div>
              <div className="benefit-content">
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .why-section {
          background-color: var(--bg-primary);
        }

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 2.5rem;
        }

        .benefit-card {
          padding: 2.5rem;
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
        }

        .benefit-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 54px;
          height: 54px;
          border-radius: var(--radius-md);
          background-color: var(--secondary-light);
          color: var(--secondary);
          flex-shrink: 0;
          transition: var(--transition);
        }

        body.dark-mode .benefit-icon {
          background-color: rgba(2, 132, 199, 0.15);
          color: #38bdf8;
        }

        .benefit-card:hover .benefit-icon {
          background-color: var(--primary);
          color: white;
          transform: rotate(10deg);
        }

        .benefit-content h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .benefit-content p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;
