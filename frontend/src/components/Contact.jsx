import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import { api } from '../utils/api';

const Contact = ({ content = {} }) => {
  const {
    address = '4/39 E, Veerapandiyapuram West Devakottai, Near GH Devakottai, TamilNadu-630302',
    phone = '+91 9751503942',
    email = 'jjdentalclinc@gmail.com',
    workingHours = [
      { days: 'Monday - Friday', hours: '8:00 AM - 7:00 PM' },
      { days: 'Saturday', hours: '9:00 AM - 3:00 PM' },
      { days: 'Sunday', hours: 'Emergency Only' }
    ],
    gmapsEmbedUrl = 'https://maps.google.com/maps?q=4/39%20E,Veerapandiyapuram%20West%20Devakottai,Near%20GH%20Devakottai,TamilNadu-630302&t=&z=15&ie=UTF8&iwloc=&output=embed'
  } = content;

  // Inquiry Form State
  const [name, setName] = useState('');
  const [inqEmail, setInqEmail] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !inqEmail || !subject || !message) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    try {
      await api.post('/inquiries', {
        name,
        email: inqEmail,
        phone: inqPhone,
        subject,
        message
      });
      setSuccess(true);
      setName('');
      setInqEmail('');
      setInqPhone('');
      setSubject('');
      setMessage('');
      
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || 'Error submitting message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Get in touch</span>
          <h2>Contact & Clinic Location</h2>
          <p>Have questions about treatments, insurance coverage, or records? Shoot us a message or visit our clinic.</p>
        </div>

        <div className="contact-grid">
          {/* Column 1: Info Cards */}
          <div className="contact-info-col">
            <div className="contact-card-item card">
              <MapPin size={24} className="info-icon" />
              <div className="info-details">
                <h3>Our Location</h3>
                <p>{address}</p>
              </div>
            </div>

            <div className="contact-card-item card">
              <Phone size={24} className="info-icon" />
              <div className="info-details">
                <h3>Call Helpline</h3>
                <a href={`tel:${phone}`}>{phone}</a>
                <p className="sub-note">Available for appointments & emergencies</p>
              </div>
            </div>

            <div className="contact-card-item card">
              <Mail size={24} className="info-icon" />
              <div className="info-details">
                <h3>Email Address</h3>
                <a href={`mailto:${email}`}>{email}</a>
                <p className="sub-note">For business & general patient records</p>
              </div>
            </div>

            <div className="contact-card-item card">
              <Clock size={24} className="info-icon" />
              <div className="info-details">
                <h3>Clinic Hours</h3>
                <div className="hours-block">
                  {workingHours.map((wh, idx) => (
                    <div className="hours-row" key={idx}>
                      <span className="days">{wh.days}:</span>
                      <span className="time">{wh.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Inquiries Form */}
          <div className="contact-form-col card glass">
            <h3>Send Patient Inquiry</h3>
            
            {success ? (
              <div className="inquiry-success animate-fade-in">
                <div className="success-badge">
                  <Check size={36} />
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. A dental care coordinator will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="inquiry-form">
                {error && <div className="form-error">{error}</div>}

                <div className="form-group">
                  <label htmlFor="inq-name">Your Name</label>
                  <input 
                    type="text" 
                    id="inq-name"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. David Cooper"
                    required
                  />
                </div>

                <div className="form-grid-inner">
                  <div className="form-group">
                    <label htmlFor="inq-email">Email Address</label>
                    <input 
                      type="email" 
                      id="inq-email"
                      className="form-control"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      placeholder="e.g. david@example.com"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="inq-phone">Phone Number (Optional)</label>
                    <input 
                      type="tel" 
                      id="inq-phone"
                      className="form-control"
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="inq-subject">Subject</label>
                  <input 
                    type="text" 
                    id="inq-subject"
                    className="form-control"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Veneers cost pricing, dental records request"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="inq-message">Message Details</label>
                  <textarea 
                    id="inq-message"
                    className="form-control"
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Explain your inquiry details here..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Sending...' : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Embed Frame */}
        <div className="map-frame-wrapper card">
          <iframe 
            src={gmapsEmbedUrl} 
            width="100%" 
            height="400" 
            style={{ border: 0, borderRadius: 'var(--radius-lg)' }} 
            allowFullScreen="" 
            loading="lazy" 
            title="JJ Dental Clinic Location Map"
          ></iframe>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-primary);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3.5rem;
          margin-bottom: 4rem;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .contact-info-col {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-card-item {
          display: flex;
          gap: 1.5rem;
          padding: 1.75rem;
          align-items: flex-start;
        }

        .info-icon {
          color: var(--primary);
          flex-shrink: 0;
          margin-top: 3px;
        }

        .info-details h3 {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .info-details p, .info-details a {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .info-details a:hover {
          color: var(--primary);
        }

        .sub-note {
          font-size: 0.8rem !important;
          color: var(--text-muted) !important;
          margin-top: 0.2rem;
        }

        .hours-block {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-top: 0.5rem;
        }

        .hours-row {
          display: flex;
          gap: 1.5rem;
          font-size: 0.9rem;
        }

        .hours-row .days {
          font-weight: 600;
          width: 140px;
        }

        .hours-row .time {
          color: var(--text-primary);
        }

        /* Contact Form inner */
        .contact-form-col {
          padding: 3rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (max-width: 576px) {
          .contact-form-col {
            padding: 1.5rem;
          }
        }

        .contact-form-col h3 {
          font-size: 1.4rem;
          color: var(--text-primary);
        }

        .form-grid-inner {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        @media (max-width: 576px) {
          .form-grid-inner {
            grid-template-columns: 1fr;
          }
        }

        .inquiry-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.25rem;
          padding: 4rem 0;
        }

        .success-badge {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background-color: rgba(16, 185, 129, 0.1);
          color: var(--success);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-frame-wrapper {
          overflow: hidden;
          padding: 0.5rem;
          background-color: var(--bg-primary);
        }
      `}</style>
    </section>
  );
};

export default Contact;
