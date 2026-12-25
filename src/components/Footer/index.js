import React from 'react';
import Holly from '../Christmas/Holly';
import './Footer.css';

function Footer(props) {
  return (
    <div className="footer-text">
      <hr/>
      <div className="footer-content">
        <Holly/>
        {props.children}
        <Holly/>
      </div>
    </div>
  );
}
 
export default Footer;
