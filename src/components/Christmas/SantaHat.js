import React from 'react';
import './Christmas.css';

// sits on the corner of its parent, which must be positioned
function SantaHat() {
  return (
    <svg className="santa-hat" viewBox="0 0 100 80" aria-hidden="true">
      <path d="M16 60 C20 26 44 4 66 8 C84 12 92 28 90 46 C82 36 76 32 70 32 C76 42 80 50 82 60 Z" fill="#d42426" stroke="#8f1214" strokeWidth="2" strokeLinejoin="round"/>
      <rect x="6" y="56" width="84" height="18" rx="9" fill="#fff" stroke="#cfd8dc" strokeWidth="2"/>
      <circle cx="89" cy="48" r="9" fill="#fff" stroke="#cfd8dc" strokeWidth="2"/>
    </svg>
  );
}

export default SantaHat;
