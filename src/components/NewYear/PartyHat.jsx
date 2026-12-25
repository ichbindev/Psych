import React from 'react';
import './NewYear.css';

// sits on the corner of its parent, which must be positioned
function PartyHat() {
  return (
    <svg className="party-hat" viewBox="0 0 80 96" aria-hidden="true">
      <path className="party-hat-cone" d="M40 14 L70 84 Q40 98 10 84 Z" strokeWidth="2" strokeLinejoin="round"/>
      <g fill="none" stroke="#ffe08a" strokeWidth="6">
        <path d="M31 36 Q41 41 50 36"/>
        <path d="M22 58 Q41 68 59 58"/>
      </g>
      <path d="M11 82 Q40 96 69 82" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 8"/>
      <path d="M40 0 L43 9 L52 6 L47 14 L54 21 L44 20 L40 29 L36 20 L26 21 L33 14 L28 6 L37 9 Z" fill="#ffd76a" stroke="#b98916" strokeLinejoin="round"/>
    </svg>
  );
}

export default PartyHat;
