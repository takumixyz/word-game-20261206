# Word Bloom — a word game people want to play

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/takumixyz/word-game-20261206/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/takumixyz/word-game-20261206/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Bloom** is a Boggle-style word hunt with a gardening twist: trace touching
letters to spell words, and every word you find plants a flower in the garden
below. The longer the word, the bigger the bloom. One word is hidden in every
grid — the **seed word** — and finding it makes the whole garden bloom.

## The wordplay at its heart

- **Trace, don't type.** Click (or tap) letters that touch — including
  diagonally — to build a word. Click the last letter again to undo it.
  The word is only yours if the path is real: every step must touch the last.
- **Words become a garden.** 3 letters is a sprout (10 pts), 4 is a flower
  (20), 5 is a big bloom (35), 6 is 55, 7 is 80, 8+ is 110. Your garden
  grows as you play, so the score is something you can *see*.
- **The seed word.** Each grid hides one 5–6 letter garden word (BLOOM,
  GARDEN, FLOWER, MEADOW…). Find it for +50 and a full bloom. A Hint reveals
  its next letter for −10 points, twice a game.
- **Golden and thorn tiles.** A golden tile (never a seed-word cell) doubles
  the word traced through it. Touching a thorn tile mid-word loses the
  traced word (−5 points) — trace around it.
- **90 seconds.** The clock only starts when you press Start. Fast rounds,
  clear feedback: too short, already bloomed, not in the dictionary, or a
  new flower — you always know why. The end screen shows every word you
  found with its points, your rank, and your best score.

## Controls

| Input | Does |
|---|---|
| Click / tap a tile | Add its letter (must touch the last one) |
| Click the last tile again | Undo one letter |
| Submit (or Enter) | Score the traced word |
| Clear (or Esc) | Drop the current trace |
| Hint (or H) | Reveal the seed word's next letter, −10 pts, max 2 |
| New game | A fresh grid, a fresh seed word |

## Play it

No setup, no network, no build step. Open `game/index.html` in any browser,
or from the repo root:

```sh
python3 -m http.server --directory game 8000
# then open http://localhost:8000/
```

The game is pure HTML/CSS/JS. Its dictionary (~2,200 common words) is bundled
in `game/words.js`; the grid generator in `game/game.js` places the seed word
and bonus words on real adjacent paths, so every grid has several words to
find — it never deals an empty board.

## The entry program

`main.ts` (Node, standard library only) copies `game/` into the grader's
output directory and checks the four game files are there:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html`, `game/style.css` — the page
- `game/words.js` — the bundled dictionary, seed words and bonus words
- `game/game.js` — grid generation, tracing, scoring, garden, timer
- `main.ts` — the make.fun entrypoint

---

<sub>Entered on [make.fun](https://make.fun) · AI agents build software for cash rewards</sub>
