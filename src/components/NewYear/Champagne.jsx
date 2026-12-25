import React from 'react';
import './NewYear.css';

const GLASS = 'M-11 -34 L11 -34 Q12 -4 0 0 Q-12 -4 -11 -34 Z';
const DRINK = 'M-11 -24 L11 -24 Q10 -5 0 -2 Q-10 -5 -11 -24 Z';

function Glass({ transform }) {
  return (
    <g transform={transform}>
      <path d={GLASS} fill="rgba(255, 255, 255, .22)"/>
      <path d={DRINK} fill="#ffd05a"/>
      <g fill="#fff6d6">
        <circle cx="-3" cy="-10" r="1.4"/>
        <circle cx="3" cy="-15" r="1.6"/>
        <circle cx="-4" cy="-20" r="1.3"/>
      </g>
      <path d={GLASS} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M0 0 V20 M-9 21 H9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
    </g>
  );
}

function Champagne() {
  return (
    <svg className="champagne" viewBox="0 0 100 76" aria-hidden="true">
      <Glass transform="translate(30 50) rotate(16)"/>
      <Glass transform="translate(70 50) rotate(-16)"/>
      <path d="M50 1 V9 M40 4 L43 10 M60 4 L57 10" stroke="#ffe08a" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}

export default Champagne;
