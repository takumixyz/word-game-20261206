// Word Bloom — sound.
// One job: tiny WebAudio bleeps. Sound is a garnish, never a blocker:
// every call is wrapped so a missing AudioContext cannot break the game.
let audioCtx = null;

function ctx() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  } catch {
    return null;
  }
}

export function beep(freq, dur = 0.09, type = "sine") {
  const ac = ctx();
  if (!ac) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.08, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    o.connect(g).connect(ac.destination);
    o.start(); o.stop(ac.currentTime + dur);
  } catch { /* ignore */ }
}

export function tickBeep(step) {
  beep(520 + step * 40, 0.05);
}

export function bloomChime() {
  beep(660, 0.1); setTimeout(() => beep(880, 0.12), 90);
}

export function thud() {
  beep(140, 0.15, "triangle");
}
