import React from 'react';
import SantaHat from '../Christmas/SantaHat';
import './Picture.css'

function Picture(props) {
  return (
    <div className="picture-container">
      <SantaHat/>
      <img className="game-picture rounded" src={props.src} onClick={() =>props.onClick(props.value)} alt={props.name} style={{backgroundColor: props.name}}/>
    </div>
  );
}

export default Picture;
