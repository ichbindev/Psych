import React, { useEffect, useReducer } from 'react';
import Header from '../Header';
import MemoryCard from '../MemoryCard';
import { FLIP_MS, REVEAL_MS, SAD_MS, newDeck, newGame, reducer } from './memory';
import './MemoryGame.css';

const timings = { '--flip': `${FLIP_MS}ms`, '--sad': `${SAD_MS}ms` };

// every character is on two cards, and a turn is two cards: find the pairs
function MemoryGame() {
  const [state, dispatch] = useReducer(reducer, null, () => newGame(newDeck()));
  const { deck, best, flips, up, matched, sad, message } = state;
  const pairs = deck.length / 2;

  // two cards are only ever up together when they don't match
  useEffect(() => {
    if (up.length < 2) return undefined;
    const mismatch = setTimeout(() => dispatch({ type: 'mismatch' }), FLIP_MS + REVEAL_MS);
    const turnBack = setTimeout(() => dispatch({ type: 'turnBack' }), FLIP_MS + REVEAL_MS + SAD_MS);
    return () => {
      clearTimeout(mismatch);
      clearTimeout(turnBack);
    };
  }, [up]);

  return (
    <div>
      <Header stats={[['Matches Left', pairs - matched.length], ['Card Flips', flips], ['Fewest Flips', best ?? '–']]}>
        <span role="status">{message}</span>
        {matched.length === pairs && (
          <button type="button" className="btn btn-light play-again" onClick={() => dispatch({ type: 'deal', deck: newDeck() })}>
            Play again
          </button>
        )}
      </Header>
      <div className="memory-board" style={timings}>
        {deck.map((card, index) => (
          <MemoryCard
            // a new deck gets new cards, so nobody sees the new faces as the old ones turn over
            key={`${index} ${card.name}`}
            name={card.name}
            src={card.src}
            position={index + 1}
            faceUp={up.includes(index)}
            matched={matched.includes(card.name)}
            sad={sad && up.includes(index)}
            onClick={() => dispatch({ type: 'flip', index })}
          />
        ))}
      </div>
    </div>
  );
}

export default MemoryGame;
