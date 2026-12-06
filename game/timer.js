// Word Bloom — round timer.
// One job: count a round down by seconds and call back on every tick
// and at zero. The timer only runs once the player presses Start.
export class RoundTimer {
  constructor(seconds, onTick, onEnd) {
    this.total = seconds;
    this.left = seconds;
    this.onTick = onTick;
    this.onEnd = onEnd;
    this.id = null;
  }

  start() {
    this.stop();
    this.left = this.total;
    this.onTick(this.left);
    this.id = setInterval(() => {
      this.left -= 1;
      this.onTick(Math.max(this.left, 0));
      if (this.left <= 0) {
        this.stop();
        this.onEnd();
      }
    }, 1000);
  }

  stop() {
    if (this.id !== null) {
      clearInterval(this.id);
      this.id = null;
    }
  }

  // For demo states: freeze the clock at a chosen second.
  freezeAt(seconds) {
    this.stop();
    this.left = seconds;
    this.onTick(this.left);
  }

  get running() {
    return this.id !== null;
  }
}

export function formatTime(seconds) {
  return `0:${String(Math.max(seconds, 0)).padStart(2, "0")}`;
}
