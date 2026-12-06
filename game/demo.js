// Word Bloom — demo states for screenshots.
// One job: describe a real played state built from the live grid, so
// screenshots show the game as it is actually played — never a mock-up.
// The orchestrator applies these to the live game; nothing here draws.
//
// Mid-round (play): the player has found a real word, but NOT the seed
// word yet — the seed is still hidden, as the feedback says. End: the
// seed word is found too, so the garden is in full bloom.
import { playableWords } from "./grid.js";

export function buildDemoState(seedWord, seedCells, words, grid, thornCell) {
  const others = [...playableWords(grid, thornCell)]
    .filter((w) => w !== seedWord && w.length >= 3 && w.length <= 4)
    .sort();
  const extra = others[0] || null;
  return {
    // Words already found in this played state (never the seed word).
    foundWords: extra ? [extra] : [],
    // Mid-round: the first three seed cells traced, 42 seconds left.
    playPath: seedCells.slice(0, 3),
    playTimeLeft: 42,
  };
}
