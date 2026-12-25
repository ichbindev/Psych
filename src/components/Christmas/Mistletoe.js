import React from 'react';
import './Christmas.css';

const LEAF = 'M40 34 C24 40 18 62 24 82 C38 74 46 54 40 34 Z';

function Mistletoe() {
  return (
    <svg className="mistletoe" viewBox="0 0 80 96" aria-hidden="true">
      <path d="M40 0 V36" stroke="#8a5a2b" strokeWidth="3"/>
      <g fill="#8fce6a" stroke="#3f7d2c" strokeWidth="1.5">
        <path d={LEAF} transform="rotate(38 40 34)"/>
        <path d={LEAF} transform="translate(80 0) scale(-1 1) rotate(38 40 34)"/>
        <path d={LEAF}/>
        <path d={LEAF} transform="translate(80 0) scale(-1 1)"/>
      </g>
      <g fill="#fffdf2" stroke="#c9c5ae">
        <circle cx="34" cy="42" r="6"/>
        <circle cx="46" cy="42" r="6"/>
        <circle cx="40" cy="52" r="6"/>
      </g>
      <path d="M40 24 C28 10 16 16 18 24 C16 33 28 36 40 24 C52 10 64 16 62 24 C64 33 52 36 40 24 Z" fill="#d42426" stroke="#8f1214" strokeWidth="1.5"/>
      <circle cx="40" cy="24" r="4.5" fill="#d42426" stroke="#8f1214" strokeWidth="1.5"/>
    </svg>
  );
}

export default Mistletoe;
