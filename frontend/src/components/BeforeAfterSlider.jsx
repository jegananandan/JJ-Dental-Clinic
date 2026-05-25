import React, { useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';

const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current || !e.touches[0]) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  // Custom vector SVG smile renderer
  const renderSmileSVG = (isAfter) => {
    const teethColor = isAfter ? '#ffffff' : '#fef08a'; // Bright white vs yellowish
    const gumsColor = isAfter ? '#fda4af' : '#fecdd3'; // Healthy pink vs pale
    const bracesOpacity = isAfter ? 0 : 0.8; // Aligners/braces removed in after

    return (
      <svg className="smile-vector-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lipsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <filter id="shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15"/>
          </filter>
        </defs>

        {/* Backdrop */}
        <rect width="400" height="300" fill={isAfter ? '#f0fdf4' : '#fffbeb'} rx="20" />
        
        <g transform="translate(0, 10)" filter="url(#shadow)">
          {/* Lips / Mouth outline */}
          <path d="M 80 150 Q 200 80 320 150 Q 200 270 80 150 Z" fill="#4c0519" />
          
          {/* Inner Mouth Dark background */}
          <path d="M 95 150 Q 200 110 305 150 Q 200 240 95 150 Z" fill="#1e0008" />

          {/* Gums */}
          <path d="M 100 150 Q 200 115 300 150 Q 200 135 100 150 Z" fill={gumsColor} />
          
          {/* Teeth Row (Upper) */}
          {/* We render 8 teeth segments */}
          {/* Tooth 1 (Left) */}
          <path d={isAfter ? "M 115 147 Q 125 130 135 147 Z" : "M 115 147 Q 122 135 130 148 Z"} fill={teethColor} stroke="#e2e8f0" strokeWidth="1" />
          {/* Tooth 2 */}
          <path d={isAfter ? "M 135 147 Q 148 125 160 147 Z" : "M 130 148 Q 145 135 155 145 Z"} fill={teethColor} stroke="#e2e8f0" strokeWidth="1" />
          {/* Tooth 3 */}
          <path d={isAfter ? "M 160 147 Q 180 120 200 147 Z" : "M 155 145 Q 170 115 190 146 Z"} fill={teethColor} stroke="#e2e8f0" strokeWidth="1" />
          {/* Tooth 4 (Central Left) */}
          <path d={isAfter ? "M 200 147 Q 220 120 240 147 Z" : "M 190 146 Q 215 125 235 142 Z"} fill={teethColor} stroke="#e2e8f0" strokeWidth="1" />
          {/* Tooth 5 (Central Right) */}
          <path d={isAfter ? "M 240 147 Q 252 125 265 147 Z" : "M 235 142 Q 255 130 270 148 Z"} fill={teethColor} stroke="#e2e8f0" strokeWidth="1" />
          {/* Tooth 6 */}
          <path d={isAfter ? "M 265 147 Q 275 130 285 147 Z" : "M 270 148 Q 280 138 290 147 Z"} fill={teethColor} stroke="#e2e8f0" strokeWidth="1" />
          
          {/* Braces overlay for before state */}
          {!isAfter && (
            <g opacity={bracesOpacity} stroke="#94a3b8" strokeWidth="1.5" fill="none">
              {/* Archwire */}
              <path d="M 115 142 Q 200 130 290 142" />
              {/* Brackets */}
              <rect x="120" y="137" width="5" height="5" fill="#cbd5e1" />
              <rect x="140" y="138" width="5" height="5" fill="#cbd5e1" />
              <rect x="170" y="135" width="5" height="5" fill="#cbd5e1" />
              <rect x="210" y="135" width="5" height="5" fill="#cbd5e1" />
              <rect x="245" y="137" width="5" height="5" fill="#cbd5e1" />
              <rect x="275" y="140" width="5" height="5" fill="#cbd5e1" />
            </g>
          )}

          {/* Outer Lips overlay */}
          <path d="M 80 150 Q 200 80 320 150 Q 200 270 80 150 Z" fill="none" stroke="url(#lipsGrad)" strokeWidth="12" strokeLinecap="round" />
        </g>

        {/* Text Badge inside SVG */}
        <rect x="20" y="20" width="80" height="30" fill="rgba(15,23,42,0.6)" rx="5" />
        <text x="60" y="40" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">
          {isAfter ? "AFTER" : "BEFORE"}
        </text>
      </svg>
    );
  };

  return (
    <section id="gallery" className="gallery-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="sub">Smile Gallery</span>
          <h2>Before & After Smile Makeovers</h2>
          <p>Drag the slider bar left and right to inspect the dramatic alignments and whitening transformations achieved at our clinic.</p>
        </div>

        {/* Interactive Comparison Slider */}
        <div className="slider-wrapper card">
          <div 
            className="slider-container" 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* Before state (Base layer) */}
            <div className="slider-image before-image">
              {renderSmileSVG(false)}
            </div>

            {/* After state (Overlay clipping layer) */}
            <div 
              className="slider-image after-image"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              {renderSmileSVG(true)}
            </div>

            {/* Divider Line */}
            <div className="slider-divider" style={{ left: `${sliderPosition}%` }}>
              <div className="slider-button">
                <span>◀</span>
                <span>▶</span>
              </div>
            </div>
          </div>
          
          <div className="slider-info-footer">
            <div className="slider-legend">
              <span className="legend-item"><span className="dot yellow"></span> Yellowish & Crooked with Braces</span>
              <span className="legend-item"><span className="dot teal"></span> Bright White & Perfectly Aligned</span>
            </div>
            
            <div className="slider-sparkle">
              <Sparkles size={16} className="text-gradient" />
              <span>Drag to compare smile restorations</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .gallery-section {
          background-color: var(--bg-secondary);
        }

        .slider-wrapper {
          max-width: 700px;
          margin: 0 auto;
          overflow: hidden;
          padding: 1.5rem;
          background-color: var(--bg-primary);
        }

        .slider-container {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: ew-resize;
          user-select: none;
          -webkit-user-select: none;
        }

        .slider-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .smile-vector-svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .before-image {
          z-index: 1;
        }

        .after-image {
          z-index: 2;
        }

        .slider-divider {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 4px;
          background-color: var(--primary);
          z-index: 10;
          pointer-events: none;
          transform: translateX(-50%);
          box-shadow: 0 0 10px rgba(13, 148, 136, 0.5);
        }

        .slider-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: var(--primary);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 0.7rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          border: 3px solid white;
        }

        .slider-info-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1.5rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        @media (max-width: 576px) {
          .slider-info-footer {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }
        }

        .slider-legend {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .legend-item .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .legend-item .dot.yellow {
          background-color: #fbbf24;
        }

        .legend-item .dot.teal {
          background-color: var(--primary);
        }

        .slider-sparkle {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: var(--primary);
        }
      `}</style>
    </section>
  );
};

export default BeforeAfterSlider;
