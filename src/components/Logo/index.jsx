import React from 'react';
import { HolidayHat } from '../Holiday';
import './Logo.css'

const Logo = () => {
  return ( 
  <div className="row">
    <div className="logo">
      <HolidayHat/>
      <img className="img-fluid" alt="psych logo" src="https://upload.wikimedia.org/wikipedia/commons/b/b3/Psych_logo_season_1_colors.png"/>
    </div>
  </div> );
}
 
export default Logo;
