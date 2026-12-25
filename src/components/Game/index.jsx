import React from 'react';
import Picture from '../Picture';
import './Game.css';
import originalPictures from '../../pictures.json';
import Header from "../Header";
import { loadBest, saveBest } from '../../bestScore';
import shuffle from '../../shuffle';

const BEST_KEY = 'psych.classic.highScore';

// the classic game: click every character once without clicking anyone twice
class Game extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      pictures: this.initializePictures(),
      highScore: loadBest(BEST_KEY) ?? 0,
      score: 0,
      message: "Can you click on all 9 characters without clicking one twice?"
    };
  }

  // load stored pictures and add isClicked = false to each picture 
  initializePictures() {
    const pictures = originalPictures;
    pictures.forEach(element => element.isClicked = false);
    console.log(pictures);
    return pictures;
  }

  // Game Logic
  handleClick = (i) => {
    console.log(i);
    // check if picture was already clicked
    const pictures = this.state.pictures;
    let message;

    // if it was clicked, user loses and game restarts
    if (pictures[i].isClicked) {
      message = `You already clicked ${pictures[i].name}, c'mon son!`;
      this.setState({message});
      this.restartGame();

    } else {
      // if it isn't, increase their score 
      const score = this.state.score + 1;
      // if new score > highScore, update highScore
      if (score > this.state.highScore) {
        this.setState({highScore: score});
        saveBest(BEST_KEY, score);
      }

      // if the user's score is equal to the number of pictures, they win and the game restarts
      if (score === pictures.length) {
        message = "You won! I hear that.";
        this.setState({message});
        this.restartGame();

      } else {
        // keep the game running
        // increase the user's score, shuffle the array and save the current state
        pictures[i].isClicked = true;
        shuffle(pictures);
        message = "You know that's right! Keep going.";
        this.setState({
          pictures: pictures,
          score: score,
          message: message
        });
      }
    }
  }

  render() {
    return (
      <div>
        <Header stats={[['Score', this.state.score], ['High Score', this.state.highScore]]}>{this.state.message}</Header>
        <div className="game-board">
          {this.state.pictures.map((pic, idx) => <Picture src={pic.src} name={pic.name} value={idx} key={pic.name} onClick={() => this.handleClick(idx)}/>)}
        </div>
      </div>
    );
  }

  restartGame = () => {
    this.setState({
      // Game manages state of pictures
      pictures: this.initializePictures(),
      score: 0
    });
  }
}

export default Game;