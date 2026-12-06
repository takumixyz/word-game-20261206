// Word Bloom — game orchestration.
// Boggle-style word hunt with a twist: every word you find plants a
// flower in the garden below, and each grid hides one "seed word".
// Find the seed word and the whole garden blooms (+50).
// Golden tiles double a word's points; touching a thorn tile mid-word
// loses the traced word (−5). 90 seconds, no setup, no network.
//
// This file only orchestrates: grid generation lives in grid.js,
// scoring in scoring.js, sound in audio.js, the clock in timer.js,
// DOM updates in render.js, demo states in demo.js.
import { WORDS, SEED_WORDS, BONUS_WORDS } from "./words.js";
import { SIZE, neighbors, buildGrid } from "./grid.js";
import { scoreWord, rankFor } from "./scoring.js";
import { beep, tickBeep, bloomChime, thud } from "./audio.js";
import { RoundTimer, formatTime } from "./timer.js";
import { renderGrid, renderPath, plantFlower, say } from "./render.js";
import { buildDemoState } from "./demo.js";

// Every seed / bonus word must be a legal word, whatever the list says.
SEED_WORDS.forEach((w) => WORDS.add(w));
BONUS_WORDS.forEach((w) => WORDS.add(w));

const GAME_SECONDS = 90;

const $ = (id) => document.getElementById(id);
const gridEl = $("grid"), wordEl = $("current-word"), scoreEl = $("score"),
  timerEl = $("timer"), timerFill = $("timer-fill"), foundEl = $("found-list"),
  gardenEl = $("garden"), feedbackEl = $("feedback"), seedHintEl = $("seed-hint"),
  overlayEl = $("overlay"), overlayTitle = $("overlay-title"),
  overlayText = $("overlay-text"), finalScoreEl = $("final-score"),
  breakdownEl = $("breakdown"), rankEl = $("rank"), bestEl = $("best"),
  startOverlayEl = $("start-overlay");

let grid = [];
let seedWord = "";
let seedCells = [];
let goldenCell = -1, thornCell = -1;
let path = [];
let found = new Set();
let foundList = [];           // {word, pts, isSeed, usedGolden}, in order
let score = 0, bestWord = "";
let playing = false;
let hintsUsed = 0, seedRevealed = 0;

const timer = new RoundTimer(GAME_SECONDS, (left) => {
  timerEl.textContent = formatTime(left);
  timerFill.style.width = `${(left / GAME_SECONDS) * 100}%`;
  timerFill.classList.toggle("low", left <= 10);
}, () => endGame());

function drawGrid() {
  const built = buildGrid();
  grid = built.grid; seedWord = built.seedWord; seedCells = built.seedCells;
  goldenCell = built.goldenCell; thornCell = built.thornCell;
  renderGrid(gridEl, grid, goldenCell, thornCell, onTile);
}

function showPath() {
  renderPath(gridEl, grid, path, wordEl);
}

function onTile(i) {
  if (!playing) return;
  if (i === thornCell) {
    if (path.length) {
      // Thorn ends your trace — and costs you the word you were tracing.
      const lost = path.map((c) => grid[c]).join("");
      path = []; showPath();
      score = Math.max(0, score - 5);
      scoreEl.textContent = score;
      say(feedbackEl, `🌵 Thorn! “${lost}” is lost (−5 points). Trace around the thorn next time.`, "bad");
      thud();
    } else {
      say(feedbackEl, "🌵 That's a thorn tile — touching it mid-word loses your traced word (−5).", "bad");
      thud();
    }
    return;
  }
  if (path.length && path[path.length - 1] === i) { path.pop(); showPath(); return; }
  if (path.includes(i)) return;
  if (path.length && !neighbors(path[path.length - 1]).includes(i)) {
    say(feedbackEl, "Letters must touch — pick a neighbour (including diagonals).", "bad");
    return;
  }
  path.push(i);
  tickBeep(path.length);
  showPath();
}

function recordFound(word, pts, isSeed, usedGolden) {
  found.add(word);
  foundList.push({ word, pts, isSeed, usedGolden });
  const li = document.createElement("li");
  li.textContent = `${word}  +${pts}${isSeed ? "  🌱 SEED WORD!" : ""}${usedGolden ? "  ✦ golden ×2" : ""}`;
  foundEl.prepend(li);
  plantFlower(gardenEl, word);
}

function submitWord() {
  if (!playing) return;
  const word = path.map((i) => grid[i]).join("");
  const usedGolden = path.includes(goldenCell);
  path = []; showPath();
  if (word.length < 3) { say(feedbackEl, "Too short — words need at least 3 letters.", "bad"); return; }
  if (found.has(word)) { say(feedbackEl, `“${word}” already bloomed. Find a new one!`, "bad"); return; }
  if (!WORDS.has(word)) { say(feedbackEl, `“${word}” is not in the garden dictionary.`, "bad"); beep(160, 0.15); return; }
  const isSeed = word === seedWord;
  const pts = scoreWord(word, usedGolden, isSeed);
  score += pts;
  if (word.length > bestWord.length) bestWord = word;
  scoreEl.textContent = score;
  recordFound(word, pts, isSeed, usedGolden);
  bloomChime();
  say(feedbackEl, isSeed
    ? `🌱 SEED WORD! “${word}” — the whole garden blooms! +${pts} points.`
    : `“${word}” bloomed! +${pts} points.`, "good");
  if (isSeed) document.body.classList.add("seed-found");
}

function hint() {
  if (!playing) return;
  if (hintsUsed >= 2) { say(feedbackEl, "No hints left — two per game.", "bad"); return; }
  if (seedRevealed >= seedWord.length) return;
  hintsUsed++; seedRevealed++;
  score = Math.max(0, score - 10);
  scoreEl.textContent = score;
  seedHintEl.textContent = "Seed word: " + seedWord.slice(0, seedRevealed) + "_ ".repeat(seedWord.length - seedRevealed).trim();
  say(feedbackEl, `Hint: the seed word starts ${seedWord.slice(0, seedRevealed)}… (−10 points)`, "");
}

function startGame() {
  timer.stop();
  drawGrid();
  found = new Set(); foundList = []; score = 0; bestWord = "";
  hintsUsed = 0; seedRevealed = 0;
  path = []; playing = true;
  scoreEl.textContent = "0";
  timerEl.textContent = "1:30";
  timerFill.style.width = "100%";
  foundEl.innerHTML = ""; gardenEl.innerHTML = "";
  seedHintEl.textContent = "Seed word: " + "_ ".repeat(seedWord.length).trim() + `  (${seedWord.length} letters, hidden in the grid)`;
  document.body.classList.remove("seed-found");
  overlayEl.classList.add("hidden");
  startOverlayEl.classList.add("hidden");
  say(feedbackEl, "Trace touching letters to spell a word, then Submit. Find the hidden seed word!");
  showPath();
  timer.start();
}

function endGame() {
  timer.stop();
  playing = false;
  const seedFound = found.has(seedWord);
  overlayTitle.textContent = seedFound ? "🌻 Garden in full bloom!" : "⏰ Time's up!";
  overlayText.textContent = seedFound
    ? `You found the seed word “${seedWord}”. ${found.size} word${found.size === 1 ? "" : "s"} bloomed.`
    : `The hidden seed word was “${seedWord}”. ${found.size} word${found.size === 1 ? "" : "s"} bloomed.`;
  finalScoreEl.textContent = `${score} points`;
  rankEl.textContent = `Rank: ${rankFor(score)}${bestWord ? ` · longest word: “${bestWord}”` : ""}`;
  breakdownEl.innerHTML = "";
  for (const entry of foundList) {
    const li = document.createElement("li");
    li.textContent = `${entry.word}  +${entry.pts}${entry.isSeed ? "  🌱 SEED" : ""}${entry.usedGolden ? "  ✦ ×2" : ""}`;
    breakdownEl.appendChild(li);
  }
  if (!foundList.length) {
    const li = document.createElement("li");
    li.textContent = "No words bloomed this round — try again!";
    breakdownEl.appendChild(li);
  }
  let best = 0;
  try {
    best = Number(localStorage.getItem("wordbloom-best") || 0);
    if (score > best) { best = score; localStorage.setItem("wordbloom-best", String(best)); }
  } catch { /* private mode: best score just isn't kept */ }
  bestEl.textContent = `Best score: ${best} points`;
  overlayEl.classList.remove("hidden");
  say(feedbackEl, `Game over — ${score} points, best word “${bestWord || "—"}”. Play again?`, "");
}

$("submit").addEventListener("click", submitWord);
$("clear").addEventListener("click", () => { path = []; showPath(); say(feedbackEl, "Cleared — trace a new word."); });
$("hint").addEventListener("click", hint);
$("new-game").addEventListener("click", startGame);
$("play-again").addEventListener("click", startGame);
$("start-button").addEventListener("click", startGame);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitWord();
  else if (e.key === "Escape") { path = []; showPath(); }
  else if (e.key.toLowerCase() === "h") hint();
});

// The board is drawn behind the start overlay, so the menu screenshot
// shows the game itself. The 90-second timer only starts on Start.
drawGrid();
showPath();

// Demo states for screenshots: ?demo=play / ?demo=end (or ?shot=play /
// ?shot=end) render a real game state from the live grid, using real
// words from the dictionary. ?shot=start is the default menu state.
const params = new URLSearchParams(location.search);
const demo = params.get("demo") || params.get("shot");
if (demo === "play" || demo === "end") {
  startGame();
  const state = buildDemoState(seedWord, seedCells, WORDS, grid, thornCell);
  timer.freezeAt(state.playTimeLeft);
  playing = demo === "play";
  const toAdd = demo === "end" ? [seedWord, ...state.foundWords] : state.foundWords;
  toAdd.forEach((w) => {
    found.add(w);
    const pts = scoreWord(w, false, w === seedWord);
    score += pts;
    foundList.push({ word: w, pts, isSeed: w === seedWord, usedGolden: false });
    const li = document.createElement("li");
    li.textContent = `${w}  +${pts}${w === seedWord ? "  🌱 SEED WORD!" : ""}`;
    foundEl.prepend(li);
    plantFlower(gardenEl, w);
  });
  if (demo === "end" && found.has(seedWord)) document.body.classList.add("seed-found");
  scoreEl.textContent = score;
  if (demo === "play") {
    path = state.playPath; showPath();
    const shown = state.foundWords[0] || "—";
    say(feedbackEl, `“${shown}” bloomed! Keep going — the seed word is still hidden.`, "good");
  } else {
    endGame();
  }
}
