import React from 'react';
import { HolidayFooter } from '../Holiday';
import './Footer.css';

function Footer(props) {
  return (
    <div className="footer-text">
      <hr/>
      <div className="footer-content">
        <HolidayFooter/>
        {props.children}
        <HolidayFooter/>
      </div>
    </div>
  );
}
 
export default Footer;
