import React from 'react';
import './Christmas.css';

const LEAF = 'M50 46 Q42 34 32 38 Q30 26 18 30 Q14 20 2 20 Q6 32 4 42 Q16 42 20 52 Q32 46 38 54 Q46 54 50 46 Z';

function Holly() {
  return (
    <svg className="holly" viewBox="0 0 100 66" aria-hidden="true">
      <g fill="#1f9d4d" stroke="#0a4a21" strokeWidth="2" strokeLinejoin="round">
        <path d={LEAF}/>
        <path d={LEAF} transform="translate(100 0) scale(-1 1)"/>
      </g>
      <g fill="none" stroke="#0a4a21" strokeWidth="1.5">
        <path d="M48 46 L8 25"/>
        <path d="M52 46 L92 25"/>
      </g>
      <g fill="#e02b2b" stroke="#8f1214" strokeWidth="1.5">
        <circle cx="42" cy="48" r="8"/>
        <circle cx="58" cy="48" r="8"/>
        <circle cx="50" cy="36" r="8"/>
      </g>
    </svg>
  );
}

export default Holly;
