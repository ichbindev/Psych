import '@testing-library/jest-dom/vitest';

// no test starts with another test's best scores
beforeEach(() => window.localStorage.clear());
