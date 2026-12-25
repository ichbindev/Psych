// shuffles the given array in place and returns it
export default function shuffle(array) {
  for (let i = array.length - 1; i >= 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    // swaps elements i and j
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
