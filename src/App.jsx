import React from 'react';
import './App.css';
import Game from './components/Game'
import { HolidayProvider } from './components/Holiday'

function App() {
  return (
    <HolidayProvider>
      <Game/>
    </HolidayProvider>
  );
}

export default App;
