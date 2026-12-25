import React from 'react';
import Mistletoe from './Mistletoe';
import './Christmas.css';

// enough to fill the widest board; the ones that don't fit wrap out of sight
const SWAG_COUNT = 8;
const SWAG = 'M0 12 Q70 62 140 12';
const LIGHTS = [
  { x: 24, y: 32, color: '#ffd23f' },
  { x: 54, y: 43, color: '#ff4d4d' },
  { x: 86, y: 43, color: '#4db8ff' },
  { x: 116, y: 32, color: '#ff8ad8' }
];

function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      <div className="garland-swags">
        {Array.from({ length: SWAG_COUNT }, (_, i) => (
          <svg className="garland-swag" viewBox="0 0 140 56" preserveAspectRatio="none" key={i}>
            {/* dashed strokes of different widths read as pine needles */}
            <path d={SWAG} fill="none" stroke="#0b5d2a" strokeWidth="18" strokeDasharray="3 2"/>
            <path d={SWAG} fill="none" stroke="#1f8a43" strokeWidth="12" strokeDasharray="2 3"/>
            <path d={SWAG} fill="none" stroke="#0b5d2a" strokeWidth="6"/>
            {LIGHTS.map(light => <circle className="garland-light" cx={light.x} cy={light.y} r="5" fill={light.color} key={light.x}/>)}
          </svg>
        ))}
      </div>
      <Mistletoe/>
    </div>
  );
}

export default Garland;
