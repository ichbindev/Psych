import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import pictures from './pictures.json';

const names = pictures.map(picture => picture.name);
const pictureNames = () => screen.getAllByRole('img')
  .map(img => img.getAttribute('alt'))
  .filter(alt => names.includes(alt));
const click = name => userEvent.click(screen.getByAltText(name));
const clickAll = async list => {
  for (const name of list) await click(name);
};

beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {});
  render(<App />);
});

afterEach(() => {
  vi.restoreAllMocks();
});

it('shows every character and starts at zero', () => {
  expect(names).toHaveLength(9);
  expect(pictureNames().sort()).toEqual([...names].sort());
  expect(screen.getByText('Score: 0')).toBeInTheDocument();
  expect(screen.getByText('High Score: 0')).toBeInTheDocument();
});

it('scores a point for a new character', async () => {
  await click('Shawn');
  expect(screen.getByText('Score: 1')).toBeInTheDocument();
  expect(screen.getByText('High Score: 1')).toBeInTheDocument();
  expect(screen.getByText("You know that's right! Keep going.")).toBeInTheDocument();
});

it('shuffles the pictures after a click without losing any', async () => {
  // always picking index 0 gives a known order, different from the one before
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const before = pictureNames();
  await click('Shawn');
  const after = pictureNames();
  expect(after).not.toEqual(before);
  expect(after.sort()).toEqual(before.sort());
});

it('ends the game when a character is clicked twice, and keeps the high score', async () => {
  await clickAll(['Shawn', 'Gus', 'Shawn']);
  expect(screen.getByText("You already clicked Shawn, c'mon son!")).toBeInTheDocument();
  expect(screen.getByText('Score: 0')).toBeInTheDocument();
  expect(screen.getByText('High Score: 2')).toBeInTheDocument();
});

it('forgets the clicked characters when a new game starts', async () => {
  await clickAll(['Shawn', 'Gus', 'Shawn', 'Gus']);
  expect(screen.getByText('Score: 1')).toBeInTheDocument();
});

it('wins after every character is clicked once, then starts over', async () => {
  await clickAll(names);
  expect(screen.getByText('You won! I hear that.')).toBeInTheDocument();
  expect(screen.getByText('High Score: 9')).toBeInTheDocument();
  expect(screen.getByText('Score: 0')).toBeInTheDocument();
  await click('Shawn');
  expect(screen.getByText('Score: 1')).toBeInTheDocument();
});

it('still has the high score on the next visit', async () => {
  await clickAll(['Shawn', 'Gus']);
  cleanup();
  render(<App />);
  expect(screen.getByText('Score: 0')).toBeInTheDocument();
  expect(screen.getByText('High Score: 2')).toBeInTheDocument();
});

it('plays on when the browser refuses to save', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('refused'); });
  await click('Shawn');
  expect(screen.getByText('High Score: 1')).toBeInTheDocument();
});
