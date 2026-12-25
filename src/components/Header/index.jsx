import React from 'react';
import './Header.css';

function Header(props) {
  return ( 
    <div>
      <div className="instructions text-left">
          {props.children}
      </div>
      <div className="score text-right">
        {props.stats.map(([name, value]) => <p key={name}>{name}: {value}</p>)}
      </div>  
      <hr/>
    </div>);
}
 
export default Header;