// Word Bloom — rendering.
// One job: turn game state into DOM. No game rules live here; the
// orchestrator (game.js) decides what happens, this file only shows it.
const FLOWERS = ["🌸", "🌼", "🌻", "🌺", "🌷", "🌹", "🪻"];
const FLOWER_COLORS = ["#f472b6", "#facc15", "#fb923c", "#c084fc", "#34d399", "#f87171"];

export function renderGrid(gridEl, grid, goldenCell, thornCell, onTile) {
  gridEl.innerHTML = "";
  grid.forEach((letter, i) => {
    const b = document.createElement("button");
    b.className = "tile";
    b.type = "button";
    b.textContent = letter;
    b.setAttribute("aria-label", `letter ${letter}`);
    if (i === goldenCell) { b.classList.add("golden"); b.title = "Golden tile — doubles the word"; }
    if (i === thornCell) { b.classList.add("thorn"); b.title = "Thorn tile — touch it mid-word and your traced word is lost (−5)"; }
    b.addEventListener("click", () => onTile(i));
    gridEl.appendChild(b);
  });
}

export function renderPath(gridEl, grid, path, wordEl) {
  [...gridEl.children].forEach((b, i) => {
    b.classList.toggle("selected", path.includes(i));
    b.classList.toggle("last", path[path.length - 1] === i);
  });
  wordEl.textContent = path.map((i) => grid[i]).join("") || "—";
  wordEl.classList.toggle("empty", !path.length);
}

export function plantFlower(gardenEl, word) {
  const f = document.createElement("span");
  f.className = "flower";
  f.textContent = FLOWERS[Math.floor(Math.random() * FLOWERS.length)];
  f.style.fontSize = `${1.2 + Math.min(word.length, 8) * 0.28}rem`;
  f.style.color = FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)];
  f.title = word;
  gardenEl.appendChild(f);
}

export function say(feedbackEl, msg, kind = "") {
  feedbackEl.textContent = msg;
  feedbackEl.className = "feedback " + kind;
}
