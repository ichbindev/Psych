// Best scores are kept in the browser, so they are still there on the next visit.
// A browser can refuse to store anything, and then a best only lasts until the page is closed.

// the saved score, or null if there isn't one
export function loadBest(key) {
  try {
    const saved = window.localStorage.getItem(key);
    return /^\d+$/.test(saved) ? Number(saved) : null;
  } catch {
    return null;
  }
}

export function saveBest(key, score) {
  try {
    window.localStorage.setItem(key, score);
  } catch {
    // nothing to do: the game plays on without saving
  }
}
