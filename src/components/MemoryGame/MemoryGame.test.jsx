import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../../App';
import pictures from '../../pictures.json';
import { FLIP_MS, REVEAL_MS, SAD_MS, newDeck, newGame, reducer } from './memory';

const names = pictures.map(picture => picture.name);
const board = () => document.querySelector('.memory-board');
const cards = () => within(board()).getAllByRole('button');
const wait = ms => act(() => vi.advanceTimersByTime(ms));
const stats = (left, flips, best) => {
  expect(screen.getByText(`Matches Left: ${left}`)).toBeInTheDocument();
  expect(screen.getByText(`Card Flips: ${flips}`)).toBeInTheDocument();
  expect(screen.getByText(`Fewest Flips: ${best}`)).toBeInTheDocument();
};
const nameOf = card => pictures.find(({ src }) => src === card.querySelector('.card-photo').getAttribute('src')).name;
const pairOf = name => cards().filter(card => nameOf(card) === name);
const matchAll = () => names.forEach(name => pairOf(name).forEach(card => fireEvent.click(card)));
const isUp = card => card.classList.contains('face-up');

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Memory Match' }));
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('deals every character twice, face down', () => {
  expect(cards().map(nameOf).sort()).toEqual([...names, ...names].sort());
  expect(cards().some(isUp)).toBe(false);
  cards().forEach((card, i) => expect(card).toHaveAccessibleName(`Card ${i + 1}, face down`));
  stats(9, 0, '–');
});

it('keeps a match face up and out of play', () => {
  const [first, second] = pairOf('Gus');
  fireEvent.click(first);
  expect(first).toHaveAccessibleName('Gus');
  stats(9, 1, '–');

  fireEvent.click(second);
  stats(8, 2, '–');
  wait(10000);
  [first, second].forEach(card => {
    expect(isUp(card)).toBe(true);
    expect(card).toHaveAccessibleName('Gus, matched');
    expect(card).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(card);
  });
  stats(8, 2, '–');
});

it('shows a mismatch for 2 seconds, is sad about it, then turns both cards back', () => {
  const [shawn] = pairOf('Shawn');
  const [gus] = pairOf('Gus');
  const [juliet] = pairOf('Juliet');
  fireEvent.click(shawn);
  fireEvent.click(gus);

  wait(FLIP_MS + REVEAL_MS - 1);
  expect([shawn, gus].every(isUp)).toBe(true);
  expect(shawn).not.toHaveClass('sad');
  // no third card until these two have turned back
  fireEvent.click(juliet);
  expect(isUp(juliet)).toBe(false);

  wait(1);
  expect(shawn).toHaveClass('sad');
  expect(gus).toHaveClass('sad');

  wait(SAD_MS);
  expect([shawn, gus].some(isUp)).toBe(false);
  stats(9, 2, '–');
});

it('does not count a click on the card that is already up', () => {
  const [shawn] = pairOf('Shawn');
  fireEvent.click(shawn);
  fireEvent.click(shawn);
  expect(isUp(shawn)).toBe(true);
  stats(9, 1, '–');
});

it('remembers the fewest flips over several games', () => {
  // the first game takes one wrong turn
  fireEvent.click(pairOf('Shawn')[0]);
  fireEvent.click(pairOf('Gus')[0]);
  wait(FLIP_MS + REVEAL_MS + SAD_MS);
  matchAll();
  stats(0, 20, 20);

  fireEvent.click(screen.getByRole('button', { name: 'Play again' }));
  expect(cards().some(isUp)).toBe(false);
  stats(9, 0, 20);
  matchAll();
  stats(0, 18, 18);
});

it('does not raise the fewest flips after a worse game', () => {
  const deck = newDeck();
  const start = { ...newGame(deck, 18), flips: 5 };
  const end = deck
    .map((card, index) => ({ ...card, index }))
    .sort((a, b) => a.name.localeCompare(b.name))
    .reduce((state, { index }) => reducer(state, { type: 'flip', index }), start);
  expect(end.flips).toBe(23);
  expect(end.best).toBe(18);
});

it('keeps both games going when the mode is switched', () => {
  fireEvent.click(pairOf('Shawn')[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Classic' }));
  expect(screen.getByText('Score: 0')).toBeVisible();
  expect(board()).not.toBeVisible();
  fireEvent.click(screen.getByAltText('Shawn'));

  fireEvent.click(screen.getByRole('button', { name: 'Memory Match' }));
  expect(board()).toBeVisible();
  expect(screen.getByText('Score: 1')).not.toBeVisible();
  stats(9, 1, '–');
});
