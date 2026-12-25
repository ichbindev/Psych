import React from 'react';
import { HolidayHat } from '../Holiday';
import './Picture.css'

function Picture(props) {
  return (
    <div className="picture-container">
      <HolidayHat character={props.name}/>
      <img className="game-picture rounded" src={props.src} onClick={() =>props.onClick(props.value)} alt={props.name} style={{backgroundColor: props.name}}/>
    </div>
  );
}

export default Picture;
