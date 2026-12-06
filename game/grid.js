// Word Bloom — grid generation.
// Pure logic: builds a 4x4 letter grid with the hidden seed word placed
// on a real adjacent path, plus bonus words, a golden tile and a thorn
// tile. No DOM, no timer: importable from Node for playability tests.
import { WORDS, SEED_WORDS, BONUS_WORDS } from "./words.js";

// Every seed / bonus word must be a legal word, whatever the list says.
SEED_WORDS.forEach((w) => WORDS.add(w));
BONUS_WORDS.forEach((w) => WORDS.add(w));

export const SIZE = 4;
export const LETTER_BAG = "EEEEEEEEAAAAAAIIIIOOOONNRRTTLLSSUUUDDGGGBBCCMPPFFHHVVWWYYKJXQZ";

export const neighbors = (i) => {
  const r = Math.floor(i / SIZE), c = i % SIZE, out = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push(nr * SIZE + nc);
  }
  return out;
};

export function randomWalk(length) {
  for (let attempt = 0; attempt < 200; attempt++) {
    const start = Math.floor(Math.random() * 16);
    const walk = [start];
    while (walk.length < length) {
      const next = neighbors(walk[walk.length - 1]).filter((n) => !walk.includes(n));
      if (!next.length) break;
      walk.push(next[Math.floor(Math.random() * next.length)]);
    }
    if (walk.length === length) return walk;
  }
  return null;
}

export function placeWord(letters, word) {
  // Try to lay `word` on empty-or-matching cells, adjacent step by step.
  for (let attempt = 0; attempt < 300; attempt++) {
    const start = Math.floor(Math.random() * 16);
    if (letters[start] && letters[start] !== word[0]) continue;
    const walk = [start];
    let ok = true;
    for (let k = 1; k < word.length; k++) {
      const cands = neighbors(walk[walk.length - 1])
        .filter((n) => !walk.includes(n) && (!letters[n] || letters[n] === word[k]));
      if (!cands.length) { ok = false; break; }
      walk.push(cands[Math.floor(Math.random() * cands.length)]);
    }
    if (!ok) continue;
    walk.forEach((cell, k) => { letters[cell] = word[k]; });
    return walk;
  }
  return null;
}

export function buildGrid() {
  const letters = new Array(16).fill(null);
  const seedWord = SEED_WORDS[Math.floor(Math.random() * SEED_WORDS.length)];
  const seedCells = placeWord(letters, seedWord) || randomWalk(seedWord.length);
  if (seedCells) seedCells.forEach((cell, k) => { letters[cell] = seedWord[k]; });
  // Two bonus words, so every grid has several finds even before the seed.
  for (const w of [...BONUS_WORDS].sort(() => Math.random() - 0.5).slice(0, 3)) {
    if (WORDS.has(w)) placeWord(letters, w);
  }
  for (let i = 0; i < 16; i++) {
    if (!letters[i]) letters[i] = LETTER_BAG[Math.floor(Math.random() * LETTER_BAG.length)];
  }
  // Golden tile: a NON-seed cell, so doubling a word is a separate
  // decision from finding the seed word. Thorn: a different non-seed,
  // non-golden cell, so it is a real hazard on the board.
  const nonSeed = [...Array(16).keys()].filter((i) => !seedCells.includes(i));
  const goldenCell = nonSeed[Math.floor(Math.random() * nonSeed.length)];
  const rest = nonSeed.filter((i) => i !== goldenCell);
  const thornCell = rest[Math.floor(Math.random() * rest.length)];
  return { grid: letters, seedWord, seedCells, goldenCell, thornCell };
}

// All dictionary words traceable on this grid (length 3-8), thorn cell
// excluded: used by the playability simulation, not by the game itself.
export function playableWords(grid, thornCell) {
  const found = new Set();
  const dfs = (i, path, word) => {
    if (word.length >= 3 && WORDS.has(word)) found.add(word);
    if (word.length >= 8) return;
    for (const n of neighbors(i)) {
      if (path.includes(n) || n === thornCell) continue;
      dfs(n, [...path, n], word + grid[n]);
    }
  };
  for (let i = 0; i < 16; i++) {
    if (i === thornCell) continue;
    dfs(i, [i], grid[i]);
  }
  return found;
}
