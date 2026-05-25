import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = ({ faqs = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const defaultFaqs = [
    { q: 'How often should I visit the dentist?', a: 'We recommend visiting the dentist for a routine cleaning and comprehensive checkup at least once every six months to identify and prevent potential dental health issues before they worsen.' },
    { q: 'What should I do in case of a dental emergency?', a: 'If you experience severe tooth pain, a knocked-out tooth, or trauma to the mouth, call our emergency line immediately. We provide prompt 24/7 assistance and priority booking for emergency cases.' },
    { q: 'Are dental implants painful?', a: 'The dental implant procedure is performed under local anesthesia, meaning you will feel little to no discomfort during the surgery. Post-procedure soreness is typically mild and easily managed with standard pain relievers.' },
    { q: 'Do you accept dental insurance?', a: 'Yes, we accept a wide range of dental insurance providers and submit claims on your behalf. Our billing specialists are happy to help you check your coverage and maximize your benefits.' },
    { q: 'What is the difference between braces and clear aligners?', a: 'Braces use fixed metal or ceramic brackets and wires to move teeth, while clear aligners (like Invisalign) are removable plastic trays. Aligners are virtually invisible and make brushing and eating easier, but may not be suitable for highly complex orthodontic cases.' }
  ];

  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Common Questions</span>
          <h2>Frequently Asked Questions</h2>
          <p>Find quick answers to common questions regarding dental checkups, insurance, emergency care, and tooth treatments.</p>
        </div>

        <div className="faq-list">
          {activeFaqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                className={`faq-item card ${isOpen ? 'open' : ''}`} 
                key={index}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question">
                  <h3>{faq.q}</h3>
                  <button className="faq-toggle-icon" aria-label="Toggle Answer">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </div>
                
                <div className="faq-answer">
                  <div className="faq-answer-inner">
                    <p>{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .faq-section {
          background-color: var(--bg-secondary);
        }

        .faq-list {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .faq-item {
          cursor: pointer;
          overflow: hidden;
          transition: var(--transition);
        }

        .faq-item:hover {
          border-color: var(--primary);
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          gap: 1.5rem;
        }

        .faq-question h3 {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin: 0;
        }

        .faq-toggle-icon {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .faq-answer {
          max-height: 0;
          transition: max-height 0.3s cubic-bezier(0, 1, 0, 1);
          background-color: var(--bg-secondary);
          border-top: 1px solid transparent;
        }

        body.dark-mode .faq-answer {
          background-color: rgba(255, 255, 255, 0.02);
        }

        .faq-item.open .faq-answer {
          max-height: 1000px; /* Large enough to fit content */
          transition: max-height 0.3s cubic-bezier(1, 0, 1, 0);
          border-top: 1px solid var(--border-color);
        }

        .faq-answer-inner {
          padding: 1.5rem 2rem;
        }

        .faq-answer p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin: 0;
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
};

export default FAQ;
