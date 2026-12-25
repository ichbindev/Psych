import React, { useState } from 'react';
import { HolidayHat } from '../Holiday';
import logo from '../Logo/logo';
import './MemoryCard.css';

// what flies out of a card when it is matched
const BURST = ['🍍', '⭐', '🍍', '💛', '🍍', '⭐', '🍍', '💚'];

function label({ name, position, faceUp, matched }) {
  if (matched) return `${name}, matched`;
  return faceUp ? name : `Card ${position}, face down`;
}

function MemoryCard(props) {
  const { src, faceUp, matched, sad, onClick } = props;
  // once a match has been celebrated, coming back from the other mode doesn't celebrate it again
  const [settled, setSettled] = useState(false);
  const handleAnimationEnd = event => {
    if (event.animationName === 'out-of-play') setSettled(true);
  };
  const classes = ['memory-card', (faceUp || matched) && 'face-up', matched && 'matched', settled && 'settled', sad && 'sad'];

  return (
    // aria-disabled rather than disabled, which would lose a keyboard player's place on the board
    <button
      type="button"
      className={classes.filter(Boolean).join(' ')}
      aria-label={label(props)}
      aria-disabled={matched}
      onClick={onClick}
      onAnimationEnd={handleAnimationEnd}
    >
      <span className="card-inner">
        <span className="card-side card-back">
          <HolidayHat/>
          <img className="card-logo" src={logo} alt=""/>
        </span>
        <span className="card-side card-face">
          <HolidayHat character={props.name}/>
          <img className="card-photo" src={src} alt=""/>
          {matched && <span className="card-check">✓</span>}
          {sad && <span className="card-sad">😢</span>}
        </span>
      </span>
      {matched && !settled && BURST.map((emoji, i) => (
        <span key={i} className="burst" style={{ '--angle': `${i * 360 / BURST.length}deg` }}>{emoji}</span>
      ))}
    </button>
  );
}

export default MemoryCard;
