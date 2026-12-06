// Entry for make.fun u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01:
// "Word Bloom" — a self-contained browser word game.
// The game lives in game/ (index.html + style.css + words.js + game.js,
// no network, no build step). This program copies the whole game into
// the grader's output directory, checks the files it needs are there,
// and writes nothing else. Two runs write the same bytes.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open out/game/index.html in any browser — or serve it:
//   python3 -m http.server --directory out/game 8000
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const srcDir = new URL("./game/", import.meta.url);
const destDir = join(outDir, "game");

mkdirSync(destDir, { recursive: true });
for (const name of readdirSync(srcDir)) {
  const src = new URL(`./game/${name}`, import.meta.url);
  if (statSync(src).isFile()) copyFileSync(src, join(destDir, name));
}

const needed = ["index.html", "style.css", "words.js", "game.js"];
for (const name of needed) {
  if (!existsSync(join(destDir, name))) {
    console.error(`main.ts: game/${name} is missing from the output`);
    process.exitCode = 1;
  }
}
const bytes = readdirSync(destDir).reduce((n, f) => n + statSync(join(destDir, f)).size, 0);
console.log(`Word Bloom: copied ${needed.length} game files (${bytes} bytes) to ${destDir}`);
