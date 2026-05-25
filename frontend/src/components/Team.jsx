import { Mail, Calendar } from 'lucide-react';

const Team = ({ team = [], onConsultClick }) => {
  const defaultTeam = [
    { id: 1, name: 'Dr. Jonathan Johnson', role: 'Founder & Chief Implantologist', degree: 'DDS, MS (New York University)', desc: 'With over 15 years of experience, Dr. Johnson specializes in advanced dental implants, digital smile design, and complex reconstructions.', image: 'johnson' },
    { id: 2, name: 'Dr. Sarah Lin', role: 'Lead Orthodontist', degree: 'DDS, MS (Boston University)', desc: 'Dr. Lin is certified in Invisalign and advanced orthodontics, helping both children and adults achieve straight, beautiful smiles.', image: 'lin' },
    { id: 3, name: 'Dr. Marcus Vance', role: 'Pediatric Specialist', degree: 'DMD (University of Pennsylvania)', desc: 'Known for his gentle and playful approach, Dr. Vance is dedicated to making dental visits a fun and positive experience for kids.', image: 'vance' },
    { id: 4, name: 'Dr. Chloe Ross', role: 'Cosmetic & Endodontist', degree: 'DDS (Columbia University)', desc: 'Dr. Ross focuses on root canal therapies and cosmetic veneers, restoring function while achieving natural beauty.', image: 'ross' }
  ];

  const activeTeam = team && team.length > 0 ? team : defaultTeam;

  // Render a beautiful custom avatar illustration using SVGs to prevent broken images
  const renderDoctorAvatar = (name) => {
    return (
      <svg className="doctor-avatar-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#avatarGrad)" stroke="#2dd4bf" strokeWidth="2" />
        
        {/* Doctor silhouette with stethoscope */}
        <path d="M 50 30 C 40 30, 38 42, 38 48 C 38 56, 44 60, 50 60 C 56 60, 62 56, 62 48 C 62 42, 60 30, 50 30 Z" fill="#475569" />
        <path d="M 50 62 C 30 62, 22 70, 22 84 L 78 84 C 78 70, 70 62, 50 62 Z" fill="#0d9488" />
        {/* White Lab Coat Collar */}
        <path d="M 40 62 L 50 78 L 60 62 L 68 70 L 50 82 L 32 70 Z" fill="#ffffff" />
        {/* Stethoscope around neck */}
        <path d="M 38 60 C 38 68, 62 68, 62 60" fill="none" stroke="#64748b" strokeWidth="2" />
        <circle cx="38" cy="60" r="1.5" fill="#64748b" />
        <circle cx="62" cy="60" r="1.5" fill="#64748b" />
      </svg>
    );
  };

  return (
    <section id="team" className="team-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Our Specialists</span>
          <h2>Meet Our Doctors</h2>
          <p>Our team consists of board-certified clinical experts dedicated to ensuring you receive professional, gentle treatments.</p>
        </div>

        <div className="team-grid">
          {activeTeam.map((doctor) => (
            <div className="doctor-card card" key={doctor.id}>
              <div className="doctor-image-wrapper">
                {renderDoctorAvatar(doctor.name)}
              </div>
              
              <div className="doctor-info">
                <h3>{doctor.name}</h3>
                <span className="doctor-role">{doctor.role}</span>
                <span className="doctor-degree">{doctor.degree}</span>
                <p>{doctor.desc}</p>
                
                <div className="doctor-actions">
                  <button className="btn btn-outline" onClick={onConsultClick} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                    <Calendar size={14} />
                    <span>Consult Online</span>
                  </button>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="doc-social-link" title="LinkedIn Profile">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .team-section {
          background-color: var(--bg-secondary);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 2.5rem;
        }

        .doctor-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .doctor-image-wrapper {
          width: 100%;
          padding: 2rem 2rem 1rem 2rem;
          background-color: var(--bg-tertiary);
          display: flex;
          justify-content: center;
          align-items: center;
          transition: var(--transition);
        }

        .doctor-avatar-svg {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          box-shadow: 0 8px 20px rgba(0,0,0,0.06);
          transition: var(--transition);
        }

        .doctor-card:hover .doctor-avatar-svg {
          transform: scale(1.05);
        }

        .doctor-info {
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .doctor-info h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .doctor-role {
          color: var(--primary);
          font-weight: 700;
          font-size: 0.9rem;
        }

        .doctor-degree {
          color: var(--text-muted);
          font-size: 0.85rem;
          font-weight: 550;
        }

        .doctor-info p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-top: 0.5rem;
          margin-bottom: 1.25rem;
          line-height: 1.5;
        }

        .doctor-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: auto;
        }

        .doc-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: var(--bg-tertiary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
        }

        .doc-social-link:hover {
          background-color: var(--primary);
          color: white;
        }
      `}</style>
    </section>
  );
};

export default Team;
