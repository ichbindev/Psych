import React, { useState } from 'react';
import './App.css';
import Footer from './components/Footer';
import Game from './components/Game';
import { HolidayBackdrop, HolidayBanner, HolidayHat, HolidayProvider } from './components/Holiday';
import Logo from './components/Logo';
import MemoryGame from './components/MemoryGame';
import ModeSwitcher from './components/ModeSwitcher';

const MODES = [
  { id: 'psych', name: 'Classic', Component: Game },
  { id: 'memory', name: 'Memory Match', Component: MemoryGame }
];

function App() {
  const [mode, setMode] = useState('psych');

  return (
    <HolidayProvider>
      <HolidayBackdrop/>
      <Logo/>
      <div className="container rounded text-center">
        <HolidayBanner/>
        <ModeSwitcher modes={MODES} current={mode} onChange={setMode}/>
        {/* both games stay mounted, so switching doesn't lose a game or a best score */}
        {MODES.map(({ id, Component }) => (
          <div key={id} hidden={id !== mode}>
            <Component/>
          </div>
        ))}
        <Footer>
          <span className="footer-pineapple">
            <HolidayHat/>
            <span role="img" aria-label="pineapple">🍍</span>
          </span>
        </Footer>
      </div>
    </HolidayProvider>
  );
}

export default App;
