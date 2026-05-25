import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Plus, Check } from 'lucide-react';
import { api } from '../utils/api';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [treatment, setTreatment] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  // Fallback testimonials if API fails
  const fallbackTestimonials = [
    { name: 'Robert Harris', rating: 5, treatment: 'Dental Implants', comment: 'I lost a front tooth in an accident, and Dr. Johnson restored it with a dental implant. The process was explained step-by-step, painless, and the new tooth looks exactly like my natural teeth! Truly life-changing.' },
    { name: 'Jessica Martinez', rating: 5, treatment: 'Teeth Whitening', comment: 'Did the Zoom teeth whitening session and I am blown away by the results. My smile is so bright now! The staff was incredibly welcoming, and the clinic feels like a premium spa.' },
    { name: 'David K.', rating: 5, treatment: 'Invisalign Aligners', comment: 'Excellent orthodontic care! Dr. Lin corrected my crowded teeth using clear aligners in just 10 months. Highly recommend JJ Dental Clinic for their professionalism and advanced technologies.' }
  ];

  const fetchActiveTestimonials = async () => {
    try {
      const data = await api.get('/testimonials/active');
      setTestimonials(data.length > 0 ? data : fallbackTestimonials);
    } catch (err) {
      console.warn('Could not fetch active testimonials. Using fallbacks.');
      setTestimonials(fallbackTestimonials);
    }
  };

  useEffect(() => {
    fetchActiveTestimonials();
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!name || !comment) {
      setError('Please provide your name and review comment.');
      return;
    }

    setLoading(true);

    try {
      await api.post('/testimonials', { name, rating, treatment, comment });
      setSubmitSuccess(true);
      setName('');
      setTreatment('');
      setComment('');
      setRating(5);
      
      // Auto close after 3 seconds
      setTimeout(() => {
        setIsSubmitOpen(false);
        setSubmitSuccess(false);
      }, 3000);
    } catch (err) {
      setError(err.message || 'Failed to submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Testimonials</span>
          <h2>What Our Patients Say</h2>
          <p>Read honest reviews from patients who have completed smile alignments, implants, and whitening therapies at our clinic.</p>
        </div>

        {testimonials.length > 0 && (
          <div className="testimonials-slider-container">
            {/* Slider Navigation */}
            <button className="slider-nav-btn prev-btn" onClick={handlePrev} aria-label="Previous Review">
              <ChevronLeft size={24} />
            </button>

            {/* Testimonial Active Card */}
            <div className="testimonial-slide card glass animate-fade-in" key={activeIndex}>
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={22} 
                    fill={i < testimonials[activeIndex].rating ? 'var(--rating)' : 'none'} 
                    stroke={i < testimonials[activeIndex].rating ? 'var(--rating)' : 'var(--text-muted)'} 
                  />
                ))}
              </div>
              
              <p className="patient-comment">"{testimonials[activeIndex].comment}"</p>
              
              <div className="patient-meta">
                <span className="patient-name">{testimonials[activeIndex].name}</span>
                {testimonials[activeIndex].treatment && (
                  <span className="patient-treatment">{testimonials[activeIndex].treatment}</span>
                )}
              </div>
            </div>

            <button className="slider-nav-btn next-btn" onClick={handleNext} aria-label="Next Review">
              <ChevronRight size={24} />
            </button>
          </div>
        )}

        {/* Carousel Indicators */}
        <div className="slider-indicators">
          {testimonials.map((_, idx) => (
            <button 
              key={idx} 
              className={`indicator-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>

        {/* Submit Review Button */}
        <div className="submit-review-trigger">
          <button className="btn btn-outline" onClick={() => setIsSubmitOpen(true)}>
            <MessageSquare size={18} />
            <span>Leave a Review</span>
          </button>
        </div>
      </div>

      {/* Review Submission Drawer */}
      {isSubmitOpen && (
        <div className="drawer-overlay" onClick={() => setIsSubmitOpen(false)}>
          <div className="drawer-container glass" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close-btn" onClick={() => setIsSubmitOpen(false)}>&times;</button>
            
            <div className="drawer-header">
              <h2>Write a Review</h2>
              <p>Share your dental care experience with us.</p>
            </div>

            {submitSuccess ? (
              <div className="success-state animate-fade-in">
                <div className="success-icon-wrapper">
                  <Check size={40} />
                </div>
                <h3>Review Submitted!</h3>
                <p>Thank you for your feedback. It will be posted once reviewed by our moderation team.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="review-form">
                {error && <div className="form-error">{error}</div>}
                
                <div className="form-group">
                  <label htmlFor="rev-name">Full Name</label>
                  <input 
                    type="text" 
                    id="rev-name" 
                    className="form-control" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="e.g. Robert Harris"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Your Rating</label>
                  <div className="rating-select">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        type="button" 
                        key={star} 
                        onClick={() => setRating(star)}
                        className={`star-select-btn ${star <= rating ? 'active' : ''}`}
                      >
                        <Star size={28} fill={star <= rating ? 'var(--rating)' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="rev-treatment">Treatment Received (Optional)</label>
                  <input 
                    type="text" 
                    id="rev-treatment" 
                    className="form-control" 
                    value={treatment} 
                    onChange={(e) => setTreatment(e.target.value)} 
                    placeholder="e.g. Dental Implants, Invisalign"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="rev-comment">Review Description</label>
                  <textarea 
                    id="rev-comment" 
                    className="form-control" 
                    rows="4" 
                    value={comment} 
                    onChange={(e) => setComment(e.target.value)} 
                    placeholder="Describe your treatment results and clinical comfort..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <style>{`
        .testimonials-section {
          background-color: var(--bg-primary);
        }

        .testimonials-slider-container {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          align-items: center;
        }

        .testimonial-slide {
          flex-grow: 1;
          padding: 4rem 3rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          min-height: 280px;
          justify-content: center;
        }

        .patient-comment {
          font-size: 1.25rem;
          line-height: 1.7;
          color: var(--text-primary);
          font-style: italic;
        }

        .patient-meta {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .patient-name {
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .patient-treatment {
          font-size: 0.85rem;
          color: var(--primary);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .slider-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-primary);
          z-index: 10;
          transition: var(--transition);
        }

        .slider-nav-btn:hover {
          background-color: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .prev-btn {
          left: -25px;
        }

        .next-btn {
          right: -25px;
        }

        @media (max-width: 900px) {
          .slider-nav-btn {
            position: static;
            transform: none;
          }
          .testimonials-slider-container {
            gap: 1rem;
          }
          .prev-btn { left: 0; }
          .next-btn { right: 0; }
          .testimonial-slide {
            padding: 3rem 1.5rem;
          }
        }

        .slider-indicators {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 2rem;
          margin-bottom: 3rem;
        }

        .indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--border-color);
          border: none;
          cursor: pointer;
          transition: var(--transition);
          padding: 0;
        }

        .indicator-dot.active {
          background-color: var(--primary);
          width: 24px;
          border-radius: 4px;
        }

        .submit-review-trigger {
          text-align: center;
        }

        /* Review stars select formatting */
        .rating-select {
          display: flex;
          gap: 0.5rem;
        }

        .star-select-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
          transition: var(--transition);
          padding: 0;
        }

        .star-select-btn.active {
          color: var(--rating);
        }

        .star-select-btn:hover {
          transform: scale(1.1);
        }

        .success-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.5rem;
          padding: 3rem 0;
        }

        .success-icon-wrapper {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background-color: rgba(16, 185, 129, 0.1);
          color: var(--success);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .success-state h3 {
          font-size: 1.5rem;
        }

        .form-error {
          background-color: rgba(239, 68, 68, 0.1);
          color: var(--danger);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          font-weight: 550;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
