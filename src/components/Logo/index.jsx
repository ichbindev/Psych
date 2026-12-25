import React from 'react';
import { HolidayHat } from '../Holiday';
import './Logo.css'
import logo from './logo';

const Logo = () => {
  return ( 
  <div className="row">
    <div className="logo">
      <HolidayHat/>
      <img className="img-fluid" alt="psych logo" src={logo}/>
    </div>
  </div> );
}
 
export default Logo;
