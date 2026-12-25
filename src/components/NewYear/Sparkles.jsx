import React from 'react';
import './NewYear.css';

const SPARKLE_COUNT = 36;
const COLORS = ['#ffe08a', '#ffffff', '#ffc2e2'];

const random = (min, max) => min + Math.random() * (max - min);

// built once, so the sparkles don't jump around when the game re-renders
const sparkles = Array.from({ length: SPARKLE_COUNT }, (_, i) => {
  const duration = random(1.8, 4);
  const size = random(8, 24);
  return {
    left: `${random(0, 100)}%`,
    top: `${random(0, 100)}%`,
    width: size,
    height: size,
    fill: COLORS[i % COLORS.length],
    animationDuration: `${duration}s`,
    // a negative delay starts each sparkle at a different brightness
    animationDelay: `${-random(0, duration)}s`
  };
});

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {sparkles.map((style, i) => (
        <svg className="sparkle" viewBox="0 0 20 20" style={style} key={i}>
          <path d="M10 0 Q11 9 20 10 Q11 11 10 20 Q9 11 0 10 Q9 9 10 0 Z"/>
        </svg>
      ))}
    </div>
  );
}

export default Sparkles;
