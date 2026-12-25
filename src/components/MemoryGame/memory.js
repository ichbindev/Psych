import pictures from '../../pictures.json';
import shuffle from '../../shuffle';

// how long the cards take to turn over, which MemoryCard.css is told through --flip
export const FLIP_MS = 400;
// how long two cards that don't match stay face up once they have turned over
export const REVEAL_MS = 2000;
// how long the sad animation plays before they turn back, told to the css through --sad
export const SAD_MS = 800;

// two shuffled cards for every character
export const newDeck = () => shuffle([...pictures, ...pictures].map(({ name, src }) => ({ name, src })));

export const newGame = (deck, best = null, round = 1) => ({
  deck,
  round, // goes up with every new deck
  best, // the fewest misses in a finished game, or null before there is one
  misses: 0, // how many times two cards didn't match
  up: [], // the positions of the cards turned over this turn
  matched: [], // the names of the characters that were found
  sad: false,
  message: `Can you find all ${pictures.length} matching pairs?`
});

function winMessage(misses) {
  if (misses === 0) return 'You matched everyone without a miss! I hear that.';
  return `You matched everyone with ${misses} ${misses === 1 ? 'miss' : 'misses'}! I hear that.`;
}

function flip(state, index) {
  const { deck, up, matched, misses, best } = state;
  const { name } = deck[index];
  // two cards that don't match have to turn back before the next turn
  if (up.length === 2 || up.includes(index) || matched.includes(name)) return state;

  if (up.length === 0) {
    return { ...state, up: [index], message: `You found ${name}. Now find the match!` };
  }
  if (deck[up[0]].name !== name) {
    return { ...state, up: [...up, index] };
  }

  const found = [...matched, name];
  if (found.length < deck.length / 2) {
    return { ...state, up: [], matched: found, message: "You know that's right! Keep going." };
  }
  return {
    ...state,
    up: [],
    matched: found,
    best: best === null ? misses : Math.min(best, misses),
    message: winMessage(misses)
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case 'flip':
      return flip(state, action.index);
    case 'mismatch':
      return { ...state, sad: true, misses: state.misses + 1, message: "Those two don't match, c'mon son!" };
    case 'turnBack':
      return { ...state, sad: false, up: [] };
    case 'deal':
      return newGame(action.deck, state.best, state.round + 1);
    default:
      return state;
  }
}
