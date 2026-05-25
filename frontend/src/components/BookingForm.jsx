import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, FileText, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { api } from '../utils/api';

const BookingForm = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [bookedDetails, setBookedDetails] = useState(null);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [treatment, setTreatment] = useState('Teeth Cleaning');
  const [notes, setNotes] = useState('');

  const treatments = [
    'Teeth Cleaning & Prevention',
    'Root Canal Treatment',
    'Braces & Aligners',
    'Professional Whitening',
    'Dental Implants',
    'Pediatric Dentistry',
    'Smile Makeover',
    'Tooth Extraction',
    'Cosmetic Dentistry'
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '02:00 PM', '03:00 PM', 
    '04:00 PM', '05:00 PM'
  ];

  // Restrict date picker to today and future dates
  const getMinDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleNextStep = () => {
    setError('');
    if (step === 1 && !treatment) {
      setError('Please select a treatment.');
      return;
    }
    if (step === 2 && (!date || !time)) {
      setError('Please choose a date and time slot.');
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setError('');
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !phone || !email) {
      setError('Please fill in all personal information fields.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const result = await api.post('/appointments', {
        name,
        phone,
        email,
        date,
        time,
        treatment,
        notes
      });
      
      setBookedDetails(result.data);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Error booking appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="booking-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Schedule Visit</span>
          <h2>Book an Appointment</h2>
          <p>Fill out our secure appointment scheduler to secure a slot. We will confirm your timing within 2 hours.</p>
        </div>

        <div className="booking-card-wrapper card glass">
          {success ? (
            <div className="booking-success-state animate-fade-in">
              <CheckCircle2 size={64} className="success-icon" />
              <h2>Appointment Requested!</h2>
              <p className="success-intro">Thank you <strong>{bookedDetails?.name}</strong>. Your appointment request has been recorded. A confirmation message was dispatched to <strong>{bookedDetails?.email}</strong>.</p>
              
              <div className="summary-card">
                <h3>Appointment Summary</h3>
                <div className="summary-row">
                  <span className="label">Treatment:</span>
                  <span className="val">{bookedDetails?.treatment}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Date:</span>
                  <span className="val">{bookedDetails?.date}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Time:</span>
                  <span className="val">{bookedDetails?.time}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Emergency Support:</span>
                  <span className="val">+1 (555) 019-2834</span>
                </div>
              </div>
              
              <button className="btn btn-primary" onClick={() => {
                setSuccess(false);
                setStep(1);
                setName('');
                setPhone('');
                setEmail('');
                setDate('');
                setTime('');
                setNotes('');
              }}>
                Book Another Appointment
              </button>
            </div>
          ) : (
            <div className="booking-form-inner">
              {/* Progress Indicator */}
              <div className="booking-progress">
                <div className={`step-indicator ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                  <span className="num">1</span>
                  <span className="lbl">Treatment</span>
                </div>
                <div className="progress-line"><div className="line-fill" style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}></div></div>
                <div className={`step-indicator ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                  <span className="num">2</span>
                  <span className="lbl">Date & Time</span>
                </div>
                <div className="progress-line"><div className="line-fill" style={{ width: step === 2 ? '50%' : step === 3 ? '100%' : '0%' }}></div></div>
                <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>
                  <span className="num">3</span>
                  <span className="lbl">Details</span>
                </div>
              </div>

              {error && <div className="form-error">{error}</div>}

              {/* Step 1: Select Treatment */}
              {step === 1 && (
                <div className="step-content animate-fade-in">
                  <h3>Select Dental Treatment</h3>
                  <div className="treatment-options-grid">
                    {treatments.map((t, idx) => (
                      <button 
                        key={idx}
                        className={`treatment-opt-btn ${treatment === t ? 'selected' : ''}`}
                        onClick={() => setTreatment(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  
                  <div className="step-actions">
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      <span>Choose Date & Time</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Date and Time Slot */}
              {step === 2 && (
                <div className="step-content animate-fade-in">
                  <h3>Choose Date & Time Slot</h3>
                  <div className="date-time-grid">
                    <div className="form-group">
                      <label htmlFor="book-date">Select Date</label>
                      <input 
                        type="date" 
                        id="book-date"
                        className="form-control"
                        min={getMinDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </div>
                    
                    <div className="time-slots-wrapper">
                      <label>Available Slots</label>
                      <div className="slots-grid">
                        {timeSlots.map((slot, idx) => (
                          <button 
                            key={idx}
                            className={`slot-opt-btn ${time === slot ? 'selected' : ''}`}
                            onClick={() => setTime(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="step-actions">
                    <button className="btn btn-secondary" onClick={handlePrevStep}>
                      <ChevronLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button className="btn btn-primary" onClick={handleNextStep}>
                      <span>Enter Personal Info</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Patient Info */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="step-content animate-fade-in">
                  <h3>Enter Personal Details</h3>
                  <div className="info-form-grid">
                    <div className="form-group">
                      <label htmlFor="pt-name">Full Name</label>
                      <div className="input-with-icon">
                        <User size={18} className="input-icon" />
                        <input 
                          type="text" 
                          id="pt-name"
                          className="form-control"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. John Doe"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="pt-phone">Phone Number</label>
                      <div className="input-with-icon">
                        <Phone size={18} className="input-icon" />
                        <input 
                          type="tel" 
                          id="pt-phone"
                          className="form-control"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +1 (555) 000-0000"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="pt-email">Email Address</label>
                      <div className="input-with-icon">
                        <Mail size={18} className="input-icon" />
                        <input 
                          type="email" 
                          id="pt-email"
                          className="form-control"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. john@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="pt-notes">Symptoms or Special Requests (Optional)</label>
                      <div className="input-with-icon">
                        <FileText size={18} className="input-icon" style={{ top: '15px' }} />
                        <textarea 
                          id="pt-notes"
                          className="form-control"
                          rows="3"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Detail any dental symptoms or toothache..."
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="step-actions">
                    <button type="button" className="btn btn-secondary" onClick={handlePrevStep} disabled={loading}>
                      <ChevronLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Processing...' : 'Confirm Appointment'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .booking-section {
          background-color: var(--bg-primary);
        }

        .booking-card-wrapper {
          max-width: 750px;
          margin: 0 auto;
          padding: 3rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--card-shadow);
        }

        @media (max-width: 576px) {
          .booking-card-wrapper {
            padding: 1.5rem;
          }
        }

        /* Booking Progress bar */
        .booking-progress {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 3rem;
          position: relative;
        }

        .step-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          z-index: 5;
        }

        .step-indicator .num {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--bg-tertiary);
          color: var(--text-muted);
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--border-color);
          transition: var(--transition);
        }

        .step-indicator.active .num {
          background-color: var(--primary);
          color: white;
          border-color: var(--primary);
          box-shadow: 0 4px 10px rgba(13, 148, 136, 0.3);
        }

        .step-indicator.completed .num {
          background-color: var(--success);
          border-color: var(--success);
          color: white;
        }

        .step-indicator .lbl {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .step-indicator.active .lbl {
          color: var(--text-primary);
        }

        .progress-line {
          flex-grow: 1;
          height: 3px;
          background-color: var(--border-color);
          margin-bottom: 1.5rem;
          position: relative;
        }

        .line-fill {
          height: 100%;
          background-color: var(--primary);
          width: 0;
          transition: var(--transition-slow);
        }

        /* Form choices grids */
        .treatment-options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 576px) {
          .treatment-options-grid {
            grid-template-columns: 1fr;
          }
        }

        .treatment-opt-btn {
          background-color: var(--bg-secondary);
          border: 1.5px solid var(--border-color);
          padding: 1rem;
          border-radius: var(--radius-md);
          font-size: 0.95rem;
          font-weight: 550;
          color: var(--text-primary);
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
        }

        .treatment-opt-btn:hover {
          border-color: var(--primary);
          background-color: var(--bg-primary);
        }

        .treatment-opt-btn.selected {
          border-color: var(--primary);
          background-color: var(--primary-light);
          color: var(--primary);
        }

        body.dark-mode .treatment-opt-btn.selected {
          background-color: rgba(45, 212, 191, 0.15);
          color: #2dd4bf;
        }

        /* Step 2 date slots */
        .date-time-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 768px) {
          .date-time-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .time-slots-wrapper label {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
        }

        .slots-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
        }

        .slot-opt-btn {
          background-color: var(--bg-secondary);
          border: 1.5px solid var(--border-color);
          padding: 0.6rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          color: var(--text-primary);
        }

        .slot-opt-btn:hover {
          border-color: var(--primary);
        }

        .slot-opt-btn.selected {
          background-color: var(--primary);
          border-color: var(--primary);
          color: white;
        }

        /* Step 3 Form */
        .info-form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 576px) {
          .info-form-grid {
            grid-template-columns: 1fr;
          }
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .input-with-icon {
          position: relative;
        }

        .input-icon {
          position: absolute;
          top: 13px;
          left: 14px;
          color: var(--text-muted);
        }

        .input-with-icon .form-control {
          padding-left: 2.75rem;
        }

        .step-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 2rem;
        }

        /* Success screen details */
        .booking-success-state {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .booking-success-state .success-icon {
          color: var(--success);
        }

        .success-intro {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 600px;
        }

        .summary-card {
          width: 100%;
          max-width: 500px;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          text-align: left;
        }

        .summary-card h3 {
          font-size: 1.1rem;
          margin-bottom: 1rem;
          border-bottom: 1.5px solid var(--border-color);
          padding-bottom: 0.5rem;
          color: var(--text-primary);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          font-size: 0.95rem;
        }

        .summary-row .label {
          color: var(--text-secondary);
          font-weight: 550;
        }

        .summary-row .val {
          color: var(--text-primary);
          font-weight: 700;
        }
      `}</style>
    </section>
  );
};

export default BookingForm;
