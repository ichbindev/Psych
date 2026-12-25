import React from 'react';
import './ModeSwitcher.css';

function ModeSwitcher({ modes, current, onChange }) {
  return (
    <div className="mode-switcher" role="group" aria-label="Game mode">
      {modes.map(({ id, name }) => (
        <button key={id} type="button" className="mode" aria-pressed={id === current} onClick={() => onChange(id)}>
          {name}
        </button>
      ))}
    </div>
  );
}

export default ModeSwitcher;
