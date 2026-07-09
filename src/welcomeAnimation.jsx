import React, { useState, useEffect } from 'react';
import './welcome-animation.css';

export default function WelcomeAnimation({ onContinue }) {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="welcome-container">
      <div className="welcome-bg-circle welcome-bg-1"></div>
      <div className="welcome-bg-circle welcome-bg-2"></div>
      <div className="welcome-bg-circle welcome-bg-3"></div>

      <div className="welcome-content">
        <div className="animation-stage">
          <div className="rabbit-container">
            <svg className="rabbit-svg" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="25" cy="20" rx="8" ry="25" fill="#d4a574" />
              <ellipse cx="75" cy="20" rx="8" ry="25" fill="#d4a574" />
              <ellipse cx="25" cy="25" rx="4" ry="18" fill="#f9e4d4" />
              <ellipse cx="75" cy="25" rx="4" ry="18" fill="#f9e4d4" />
              <circle cx="50" cy="50" r="22" fill="#d4a574" />
              <circle cx="42" cy="45" r="4" fill="#2c2c2c" />
              <circle cx="58" cy="45" r="4" fill="#2c2c2c" />
              <circle cx="43" cy="44" r="1.5" fill="#ffffff" />
              <circle cx="59" cy="44" r="1.5" fill="#ffffff" />
              <circle cx="50" cy="55" r="3" fill="#f0a8a8" />
              <path d="M50 55 Q48 58 46 57" stroke="#2c2c2c" strokeWidth="1" fill="none" strokeLinecap="round" />
              <path d="M50 55 Q52 58 54 57" stroke="#2c2c2c" strokeWidth="1" fill="none" strokeLinecap="round" />
              <ellipse cx="50" cy="80" rx="18" ry="22" fill="#d4a574" />
              <ellipse cx="50" cy="82" rx="12" ry="16" fill="#f9e4d4" />
              <ellipse cx="35" cy="75" rx="7" ry="14" fill="#d4a574" />
              <ellipse cx="65" cy="75" rx="7" ry="14" fill="#d4a574" />
              <ellipse cx="42" cy="102" rx="6" ry="8" fill="#d4a574" />
              <ellipse cx="58" cy="102" rx="6" ry="8" fill="#d4a574" />
            </svg>
          </div>

          <div className="book-container">
            <svg className="book-svg" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
              <rect x="15" y="20" width="70" height="85" rx="6" fill="#c9956f" />
              <rect x="17" y="22" width="66" height="81" rx="5" fill="#e6be96" />
              <rect x="19" y="24" width="62" height="77" rx="4" fill="#faf7f2" />
              <rect x="15" y="20" width="3" height="85" rx="2" fill="#8b7d6b" />
              <circle cx="35" cy="40" r="4" fill="#d4a574" opacity="0.6" />
              <circle cx="50" cy="35" r="5" fill="#e6be96" opacity="0.7" />
              <circle cx="65" cy="42" r="3.5" fill="#d4a574" opacity="0.6" />
              <line x1="25" y1="60" x2="75" y2="60" stroke="#d4a574" strokeWidth="1.5" opacity="0.5" />
              <line x1="25" y1="75" x2="75" y2="75" stroke="#d4a574" strokeWidth="1.5" opacity="0.5" />
              <text x="50" y="88" textAnchor="middle" fontSize="8" fill="#8b7d6b" fontWeight="bold">Self Care</text>
              <circle cx="40" cy="50" r="2" fill="#2c2c2c" />
              <circle cx="60" cy="50" r="2" fill="#2c2c2c" />
              <path d="M40 58 Q50 62 60 58" stroke="#d4a574" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className={`welcome-message ${showText ? 'show' : ''}`}>
          <h2>Welcome to Your Safe Space 🌿</h2>
          <p>You've taken the first step toward growth and healing.</p>
          <p style={{ marginTop: '12px', fontSize: '14px', color: '#d4a574' }}>
            This is a judgment-free zone where your well-being matters.
          </p>
          <button className="welcome-btn" onClick={onContinue}>
            Let's Begin
          </button>
        </div>
      </div>
    </div>
  );
}