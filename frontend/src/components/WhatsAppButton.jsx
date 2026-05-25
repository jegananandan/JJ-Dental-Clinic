import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = ({ whatsappNumber = '+919751503942' }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleChatRedirect = () => {
    // Standard URL format for whatsapp redirect
    const message = encodeURIComponent("Hello JJ Dental Clinic! I would like to inquire about booking an appointment.");
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="whatsapp-floating-container">
      {showTooltip && (
        <div className="whatsapp-tooltip glass animate-fade-in">
          <button className="close-tooltip" onClick={() => setShowTooltip(false)}>&times;</button>
          <p className="tooltip-title">Need Help?</p>
          <p className="tooltip-body">Chat with a dental care advisor on WhatsApp!</p>
        </div>
      )}
      
      <button 
        className="whatsapp-btn" 
        onClick={handleChatRedirect}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        {/* Simple Message icon */}
        <MessageCircle size={28} />
        <span className="pulse-ring"></span>
      </button>

      <style>{`
        .whatsapp-floating-container {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }

        .whatsapp-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: #25d366;
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
          transition: var(--transition);
          position: relative;
        }

        .whatsapp-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
        }

        /* Pulse wave animation ring around the button */
        .pulse-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 3px solid #25d366;
          top: 0;
          left: 0;
          animation: wavePulse 2s infinite ease-out;
          opacity: 0;
          pointer-events: none;
        }

        @keyframes wavePulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        .whatsapp-tooltip {
          max-width: 200px;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          position: relative;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid var(--border-color);
        }

        .close-tooltip {
          position: absolute;
          top: 2px;
          right: 6px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .close-tooltip:hover {
          color: var(--danger);
        }

        .tooltip-title {
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-primary);
          margin-bottom: 2px;
        }

        .tooltip-body {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.3;
        }
      `}</style>
    </div>
  );
};

export default WhatsAppButton;
