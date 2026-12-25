import React from 'react';
import './Christmas.css';

const FLAKE_COUNT = 40;
const FLAKES = ['❄', '❅', '❆'];

const random = (min, max) => min + Math.random() * (max - min);

// built once, so the snow doesn't jump around when the game re-renders
const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  const duration = random(9, 20);
  return {
    character: FLAKES[i % FLAKES.length],
    style: {
      left: `${random(0, 100)}%`,
      fontSize: `${random(10, 28)}px`,
      opacity: random(0.5, 0.95),
      animationDuration: `${duration}s`,
      // a negative delay starts each flake part way down the screen
      animationDelay: `${-random(0, duration)}s`
    }
  };
});

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, i) => <span className="snowflake" style={flake.style} key={i}>{flake.character}</span>)}
    </div>
  );
}

export default Snowfall;
