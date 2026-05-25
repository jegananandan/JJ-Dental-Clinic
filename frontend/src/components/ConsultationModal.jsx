import React, { useState } from 'react';
import { X, Video, Calendar, Check, Send } from 'lucide-react';
import { api } from '../utils/api';

const ConsultationModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !phone || !email || !date || !time) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    try {
      // Store virtual consultation as a special type of appointment
      await api.post('/appointments', {
        name,
        phone,
        email,
        date,
        time,
        treatment: 'Online Consultation',
        notes: `Virtual consultation request. Symptoms: ${symptoms || 'None stated'}`
      });

      setSuccess(true);
      
      // Auto close after 3 seconds
      setTimeout(() => {
        setSuccess(false);
        setName('');
        setPhone('');
        setEmail('');
        setDate('');
        setTime('');
        setSymptoms('');
        onClose();
      }, 3000);
    } catch (err) {
      setError(err.message || 'Error submitting request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Restrict date picker to today and future dates
  const getMinDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container glass card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Modal">
          <X size={24} />
        </button>

        <div className="modal-header">
          <Video size={28} className="modal-icon" />
          <div>
            <h2>Request Virtual Consultation</h2>
            <p>Schedule a secure video call consultation with our dentists.</p>
          </div>
        </div>

        {success ? (
          <div className="modal-success animate-fade-in">
            <div className="success-badge">
              <Check size={40} />
            </div>
            <h3>Request Submitted!</h3>
            <p>Your video consultation has been registered. We will email you the link and joining instructions shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            {error && <div className="form-error">{error}</div>}

            <div className="form-group">
              <label htmlFor="con-name">Full Name</label>
              <input 
                type="text" 
                id="con-name"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah Smith"
                required
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="con-phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="con-phone"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +1 (555) 000-0000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="con-email">Email Address</label>
                <input 
                  type="email" 
                  id="con-email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sarah@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="con-date">Preferred Date</label>
                <input 
                  type="date" 
                  id="con-date"
                  className="form-control"
                  min={getMinDate()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="con-time">Preferred Time</label>
                <select 
                  id="con-time"
                  className="form-control"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                >
                  <option value="">Choose a slot</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="01:30 PM">01:30 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="con-symptoms">Describe Symptoms / Inquiry (Optional)</label>
              <textarea 
                id="con-symptoms"
                className="form-control"
                rows="3"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Mention if you have bleeding, alignment doubts, sensitivity..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Submitting...' : (
                <>
                  <span>Request Video Meeting</span>
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        )}
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(15, 23, 42, 0.4);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn 0.2s ease;
        }

        .modal-container {
          width: 100%;
          max-width: 550px;
          padding: 2.5rem;
          position: relative;
          background: var(--bg-primary);
          animation: scaleUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .modal-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .modal-close-btn:hover {
          color: var(--primary);
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .modal-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .modal-header h2 {
          font-size: 1.5rem;
          color: var(--text-primary);
        }

        .modal-header p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .modal-form .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 576px) {
          .modal-form .form-grid {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }

        .modal-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.25rem;
          padding: 3rem 0;
        }

        .modal-success h3 {
          font-size: 1.4rem;
        }
      `}</style>
    </div>
  );
};

export default ConsultationModal;
