import React from 'react';
import './Logo.css'
import logo from './logo';

const Logo = () => {
  return ( 
  <div className="row">
      <img className="logo img-fluid" alt="psych logo" src={logo}/>
  </div> );
}
 
export default Logo;
