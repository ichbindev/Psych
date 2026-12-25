import { act, fireEvent, render, screen } from '@testing-library/react';
import App from '../../App';
import pictures from '../../pictures.json';
import heads from './heads';
import { getHoliday, getPreview } from './schedule';

const look = () => document.documentElement.dataset.holiday;
const has = selector => document.querySelector(selector) !== null;
const renderAt = date => {
  vi.setSystemTime(date);
  return render(<App />);
};
const wait = seconds => act(() => vi.advanceTimersByTime(seconds * 1000));

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, 'log').mockImplementation(() => {});
  // jsdom has no canvas, so the fireworks are only seen in a browser
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
});

afterEach(() => {
  window.history.replaceState(null, '', '/');
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it.each([
  ['Christmas Day', new Date(2026, 11, 25), 'christmas'],
  ['the last moment of 2026', new Date(2026, 11, 31, 23, 59, 59, 999), 'christmas'],
  ['midnight on January 1', new Date(2027, 0, 1), 'newyear'],
  ['the last moment of January 6', new Date(2027, 0, 6, 23, 59, 59, 999), 'newyear'],
  ['midnight on January 7', new Date(2027, 0, 7), null],
  ['the next Christmas', new Date(2027, 11, 25), null]
])('picks the right look for %s', (_, date, expected) => {
  expect(getHoliday(date)).toBe(expected);
});

it('reads a preview from the address', () => {
  expect(getPreview('?holiday=newyear')).toBe('newyear');
  expect(getPreview('?holiday=none')).toBeNull();
  expect(getPreview('?holiday=easter')).toBeUndefined();
  expect(getPreview('')).toBeUndefined();
});

it('goes from Christmas to New Year at midnight without losing the game', () => {
  renderAt(new Date(2026, 11, 31, 23, 59, 58));
  expect(look()).toBe('christmas');
  expect(has('.snowfall')).toBe(true);
  expect(has('.santa-hat')).toBe(true);
  fireEvent.click(screen.getByAltText('Shawn'));

  wait(3);
  expect(look()).toBe('newyear');
  expect(has('.snowfall')).toBe(false);
  expect(has('.santa-hat')).toBe(false);
  expect(has('.fireworks')).toBe(true);
  expect(document.querySelector('.banner-year')).toHaveTextContent('2027');
  expect(screen.getByText('Score: 1')).toBeInTheDocument();
});

it('goes back to normal at midnight on January 7', () => {
  const { container } = renderAt(new Date(2027, 0, 6, 23, 59, 58));
  expect(look()).toBe('newyear');

  wait(3);
  expect(look()).toBeUndefined();
  expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(0);
});

it('knows where the head is in every picture', () => {
  expect(Object.keys(heads).sort()).toEqual(pictures.map(picture => picture.name).sort());
});

it('lets the address override the date', () => {
  window.history.replaceState(null, '', '/?holiday=newyear');
  renderAt(new Date(2026, 11, 25));
  expect(look()).toBe('newyear');
  wait(3);
  expect(look()).toBe('newyear');
});
