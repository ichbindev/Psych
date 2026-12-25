import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
// first, so that each holiday's own styles can override the shared ones
import './Holiday.css';
import Garland from '../Christmas/Garland';
import Holly from '../Christmas/Holly';
import SantaHat from '../Christmas/SantaHat';
import Snowfall from '../Christmas/Snowfall';
import Banner from '../NewYear/Banner';
import Champagne from '../NewYear/Champagne';
import Fireworks from '../NewYear/Fireworks';
import PartyHat from '../NewYear/PartyHat';
import Sparkles from '../NewYear/Sparkles';
import heads from './heads';
import { getHoliday, getPreview } from './schedule';

const HolidayContext = createContext(null);

const currentHoliday = () => {
  const preview = getPreview();
  return preview === undefined ? getHoliday() : preview;
};

export function HolidayProvider({ children }) {
  const [holiday, setHoliday] = useState(currentHoliday);

  // Looking at the clock every second, rather than setting one long timer,
  // keeps the switch on time after a laptop has been asleep.
  useEffect(() => {
    const timer = setInterval(() => setHoliday(currentHoliday()), 1000);
    return () => clearInterval(timer);
  }, []);

  // the holiday stylesheets hang off this attribute, so without it the game looks normal
  useLayoutEffect(() => {
    if (!holiday) return undefined;
    document.documentElement.dataset.holiday = holiday;
    return () => { delete document.documentElement.dataset.holiday; };
  }, [holiday]);

  return <HolidayContext.Provider value={holiday}>{children}</HolidayContext.Provider>;
}

// a spot in the game that shows a different decoration for each holiday
const decoration = byHoliday => function Decoration() {
  return byHoliday[useContext(HolidayContext)] ?? null;
};

export const HolidayBackdrop = decoration({
  christmas: <Snowfall/>,
  newyear: <><Fireworks/><Sparkles/></>
});
export const HolidayBanner = decoration({ christmas: <Garland/>, newyear: <Banner/> });
export const HolidayFooter = decoration({ christmas: <Holly/>, newyear: <Champagne/> });

const Hat = decoration({ christmas: <SantaHat/>, newyear: <PartyHat/> });

// goes on the head of the named character, or else on the corner of its parent
export function HolidayHat({ character }) {
  const head = heads[character];
  if (!head) return <Hat/>;
  const style = {
    left: `${head.x}%`,
    top: `${head.y}%`,
    width: `${head.width}%`,
    transform: `translateX(-50%) rotate(${head.tilt}deg)`
  };
  return <div className="head" style={style}><Hat/></div>;
}
