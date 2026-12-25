import React from 'react';
import SantaHat from '../Christmas/SantaHat';
import './Logo.css'

const Logo = () => {
  return ( 
  <div className="row">
    <div className="logo">
      <SantaHat/>
      <img className="img-fluid" alt="psych logo" src="https://upload.wikimedia.org/wikipedia/commons/b/b3/Psych_logo_season_1_colors.png"/>
    </div>
  </div> );
}
 
export default Logo;
