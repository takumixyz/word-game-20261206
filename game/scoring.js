// Word Bloom — scoring.
// One job: turn a found word into points, and a final score into a rank.
export const POINTS = { 3: 10, 4: 20, 5: 35, 6: 55, 7: 80, 8: 110 };

export function basePoints(length) {
  return POINTS[length] || 130;
}

// A word traced through the golden tile scores double; finding the
// hidden seed word adds a flat +50 on top.
export function scoreWord(word, usedGolden, isSeed) {
  let pts = basePoints(word.length) * (usedGolden ? 2 : 1);
  if (isSeed) pts += 50;
  return pts;
}

export function rankFor(score) {
  if (score >= 300) return "Master Gardener";
  if (score >= 150) return "Head Gardener";
  if (score >= 80) return "Gardener";
  if (score > 0) return "Sprout";
  return "Seedling";
}
