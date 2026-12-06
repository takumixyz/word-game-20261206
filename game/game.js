// Word Bloom — game logic.
// Boggle-style word hunt with a twist: every word you find plants a
// flower in the garden below, and each grid hides one "seed word".
// Find the seed word and the whole garden blooms (+50).
// Golden tiles double a word's points; thorn tiles end the word
// you are tracing. 90 seconds, no setup, no network.
import { WORDS, SEED_WORDS, BONUS_WORDS } from "./words.js";

// Every seed / bonus word must be a legal word, whatever the list says.
SEED_WORDS.forEach((w) => WORDS.add(w));
BONUS_WORDS.forEach((w) => WORDS.add(w));

const SIZE = 4;
const GAME_SECONDS = 90;
const LETTER_BAG = "EEEEEEEEAAAAAAIIIIOOOONNRRTTLLSSUUUDDGGGBBCCMPPFFHHVVWWYYKJXQZ";
const FLOWERS = ["🌸", "🌼", "🌻", "🌺", "🌷", "🌹", "🪻"];
const FLOWER_COLORS = ["#f472b6", "#facc15", "#fb923c", "#c084fc", "#34d399", "#f87171"];

const $ = (id) => document.getElementById(id);
const gridEl = $("grid"), wordEl = $("current-word"), scoreEl = $("score"),
  timerEl = $("timer"), timerFill = $("timer-fill"), foundEl = $("found-list"),
  gardenEl = $("garden"), feedbackEl = $("feedback"), seedHintEl = $("seed-hint"),
  overlayEl = $("overlay"), overlayTitle = $("overlay-title"),
  overlayText = $("overlay-text"), finalScoreEl = $("final-score");

let grid = [];            // 16 letters
let seedWord = "";
let seedCells = [];       // cell indices of the seed word
let goldenCell = -1, thornCell = -1;
let path = [];            // cell indices being traced
let found = new Set();
let score = 0, bestWord = "";
let timeLeft = GAME_SECONDS, timerId = null, playing = false;
let hintsUsed = 0, seedRevealed = 0;
let audioCtx = null;

function beep(freq, dur = 0.09) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.08, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch { /* sound is a garnish, never a blocker */ }
}

const neighbors = (i) => {
  const r = Math.floor(i / SIZE), c = i % SIZE, out = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push(nr * SIZE + nc);
  }
  return out;
};

function randomWalk(length) {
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

function placeWord(letters, word) {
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

function newGrid() {
  const letters = new Array(16).fill(null);
  seedWord = SEED_WORDS[Math.floor(Math.random() * SEED_WORDS.length)];
  seedCells = placeWord(letters, seedWord) || randomWalk(seedWord.length);
  if (seedCells) seedCells.forEach((cell, k) => { letters[cell] = seedWord[k]; });
  // Two bonus words, so every grid has several finds even before the seed.
  for (const w of [...BONUS_WORDS].sort(() => Math.random() - 0.5).slice(0, 3)) {
    if (WORDS.has(w)) placeWord(letters, w);
  }
  for (let i = 0; i < 16; i++) {
    if (!letters[i]) letters[i] = LETTER_BAG[Math.floor(Math.random() * LETTER_BAG.length)];
  }
  grid = letters;
  const nonSeed = [...Array(16).keys()].filter((i) => !seedCells.includes(i));
  goldenCell = seedCells[Math.floor(Math.random() * seedCells.length)];
  thornCell = nonSeed[Math.floor(Math.random() * nonSeed.length)];
}

function renderGrid() {
  gridEl.innerHTML = "";
  grid.forEach((letter, i) => {
    const b = document.createElement("button");
    b.className = "tile";
    b.type = "button";
    b.textContent = letter;
    b.setAttribute("aria-label", `letter ${letter}`);
    if (i === goldenCell) { b.classList.add("golden"); b.title = "Golden tile — doubles the word"; }
    if (i === thornCell) { b.classList.add("thorn"); b.title = "Thorn tile — ends your word"; }
    b.addEventListener("click", () => onTile(i));
    gridEl.appendChild(b);
  });
}

function renderPath() {
  [...gridEl.children].forEach((b, i) => {
    b.classList.toggle("selected", path.includes(i));
    b.classList.toggle("last", path[path.length - 1] === i);
  });
  wordEl.textContent = path.map((i) => grid[i]).join("") || "—";
  wordEl.classList.toggle("empty", !path.length);
}

function say(msg, kind = "") {
  feedbackEl.textContent = msg;
  feedbackEl.className = "feedback " + kind;
}

function onTile(i) {
  if (!playing) return;
  if (i === thornCell && !path.includes(i)) {
    say("🌵 Thorn! That tile ends your word — submit first, or trace around it.", "bad");
    beep(140, 0.15);
    return;
  }
  if (path.length && path[path.length - 1] === i) { path.pop(); renderPath(); return; }
  if (path.includes(i)) return;
  if (path.length && !neighbors(path[path.length - 1]).includes(i)) {
    say("Letters must touch — pick a neighbour (including diagonals).", "bad");
    return;
  }
  path.push(i);
  beep(520 + path.length * 40, 0.05);
  renderPath();
}

function plantFlower(word) {
  const f = document.createElement("span");
  f.className = "flower";
  f.textContent = FLOWERS[Math.floor(Math.random() * FLOWERS.length)];
  f.style.fontSize = `${1.2 + Math.min(word.length, 8) * 0.28}rem`;
  f.style.color = FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)];
  f.title = word;
  gardenEl.appendChild(f);
}

function submitWord() {
  if (!playing) return;
  const word = path.map((i) => grid[i]).join("");
  const usedGolden = path.includes(goldenCell);
  path = []; renderPath();
  if (word.length < 3) { say("Too short — words need at least 3 letters.", "bad"); return; }
  if (found.has(word)) { say(`“${word}” already bloomed. Find a new one!`, "bad"); return; }
  if (!WORDS.has(word)) { say(`“${word}” is not in the garden dictionary.`, "bad"); beep(160, 0.15); return; }
  found.add(word);
  const base = { 3: 10, 4: 20, 5: 35, 6: 55, 7: 80, 8: 110 }[word.length] || 130;
  let pts = base * (usedGolden ? 2 : 1);
  const isSeed = word === seedWord;
  if (isSeed) pts += 50;
  score += pts;
  if (word.length > bestWord.length) bestWord = word;
  scoreEl.textContent = score;
  const li = document.createElement("li");
  li.textContent = `${word}  +${pts}${isSeed ? "  🌱 SEED WORD!" : ""}${usedGolden ? "  ✦ golden ×2" : ""}`;
  foundEl.prepend(li);
  plantFlower(word);
  beep(660, 0.1); setTimeout(() => beep(880, 0.12), 90);
  say(isSeed
    ? `🌱 SEED WORD! “${word}” — the whole garden blooms! +${pts} points.`
    : `“${word}” bloomed! +${pts} points.`, "good");
  if (isSeed) document.body.classList.add("seed-found");
}

function hint() {
  if (!playing) return;
  if (hintsUsed >= 2) { say("No hints left — two per game.", "bad"); return; }
  if (seedRevealed >= seedWord.length) return;
  hintsUsed++; seedRevealed++;
  score = Math.max(0, score - 10);
  scoreEl.textContent = score;
  seedHintEl.textContent = "Seed word: " + seedWord.slice(0, seedRevealed) + "_ ".repeat(seedWord.length - seedRevealed).trim();
  say(`Hint: the seed word starts ${seedWord.slice(0, seedRevealed)}… (−10 points)`, "");
}

function tick() {
  timeLeft--;
  timerEl.textContent = `0:${String(Math.max(timeLeft, 0)).padStart(2, "0")}`;
  timerFill.style.width = `${(timeLeft / GAME_SECONDS) * 100}%`;
  timerFill.classList.toggle("low", timeLeft <= 10);
  if (timeLeft <= 0) endGame();
}

function startGame() {
  clearInterval(timerId);
  newGrid(); renderGrid();
  found = new Set(); score = 0; bestWord = "";
  timeLeft = GAME_SECONDS; hintsUsed = 0; seedRevealed = 0;
  path = []; playing = true;
  scoreEl.textContent = "0";
  timerEl.textContent = "1:30";
  timerFill.style.width = "100%";
  foundEl.innerHTML = ""; gardenEl.innerHTML = "";
  seedHintEl.textContent = "Seed word: " + "_ ".repeat(seedWord.length).trim() + `  (${seedWord.length} letters, hidden in the grid)`;
  document.body.classList.remove("seed-found");
  overlayEl.classList.add("hidden");
  say("Trace touching letters to spell a word, then Submit. Find the hidden seed word!");
  renderPath();
  timerId = setInterval(tick, 1000);
}

function endGame() {
  clearInterval(timerId);
  playing = false;
  overlayTitle.textContent = seedWord && found.has(seedWord) ? "🌻 Garden in full bloom!" : "⏰ Time's up!";
  overlayText.textContent = found.has(seedWord)
    ? `You found the seed word “${seedWord}”. ${found.size} word${found.size === 1 ? "" : "s"} bloomed.`
    : `The hidden seed word was “${seedWord}”. ${found.size} word${found.size === 1 ? "" : "s"} bloomed.`;
  finalScoreEl.textContent = `${score} points`;
  overlayEl.classList.remove("hidden");
  say(`Game over — ${score} points, best word “${bestWord || "—"}”. Play again?`, "");
}

$("submit").addEventListener("click", submitWord);
$("clear").addEventListener("click", () => { path = []; renderPath(); say("Cleared — trace a new word."); });
$("hint").addEventListener("click", hint);
$("new-game").addEventListener("click", startGame);
$("play-again").addEventListener("click", startGame);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitWord();
  else if (e.key === "Escape") { path = []; renderPath(); }
  else if (e.key.toLowerCase() === "h") hint();
});

// Demo states for screenshots: ?demo=play / ?demo=end render a real
// game state from the live grid, using real words from the dictionary.
const demo = new URLSearchParams(location.search).get("demo");
startGame();
if (demo === "play" || demo === "end") {
  clearInterval(timerId); playing = demo === "play";
  // A real played state: the seed word (a legal word on this grid)
  // plus a 3-letter prefix word, both planted in the garden.
  const demoWords = [seedWord, seedWord.slice(0, 3)].filter((w) => WORDS.has(w) && w.length >= 3);
  demoWords.forEach((w) => {
    found.add(w); score += w.length * 10;
    const li = document.createElement("li"); li.textContent = `${w}  +${w.length * 10}`; foundEl.prepend(li);
    plantFlower(w);
  });
  if (demo === "play") {
    timeLeft = 42; timerEl.textContent = "0:42"; timerFill.style.width = "47%";
    path = seedCells.slice(0, 3); renderPath();
    say(`“${demoWords[0] || seedWord}” bloomed! Keep going — the seed word is still hidden.`, "good");
  } else {
    endGame();
  }
  scoreEl.textContent = score;
}
