import React from 'react';
import './NewYear.css';

// enough to fill the widest board; the ones that don't fit wrap out of sight
const SWAG_COUNT = 8;
const SWAG = 'M0 8 Q70 46 140 8';
const STAR = 'M0 -10 L2.9 -3.1 L10 -3.1 L4.4 1.7 L6.2 9 L0 4.6 L-6.2 9 L-4.4 1.7 L-10 -3.1 L-2.9 -3.1 Z';
const STARS = [
  { x: 0, y: 12, color: '#ffd76a' },
  { x: 35, y: 24, color: '#e8ecf8' },
  { x: 70, y: 31, color: '#ffd76a' },
  { x: 105, y: 24, color: '#ff8fc0' },
  { x: 140, y: 12, color: '#ffd76a' }
];

function Banner() {
  return (
    <div className="banner" aria-hidden="true">
      <div className="banner-swags">
        {Array.from({ length: SWAG_COUNT }, (_, i) => (
          <svg className="banner-swag" viewBox="0 0 140 56" preserveAspectRatio="none" key={i}>
            <path d={SWAG} fill="none" stroke="#ffd76a" strokeWidth="2"/>
            {STARS.map(star => <path className="banner-star" d={STAR} transform={`translate(${star.x} ${star.y})`} fill={star.color} key={star.x}/>)}
          </svg>
        ))}
      </div>
      <div className="banner-year">
        {[...'2027'].map((digit, i) => <span className="banner-digit" key={i}>{digit}</span>)}
      </div>
    </div>
  );
}

export default Banner;
