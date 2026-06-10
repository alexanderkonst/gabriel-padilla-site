/* Adaptive CEFR placement engine.
   Staircase rules per level:
   - Ask 2 questions. 2/2 correct → level cleared, move up.
   - 1/2 → ask a tie-breaker. 2/3 → cleared, move up. Otherwise stop.
   - 0/2 → stop.
   Placement = highest level cleared (PRE_A1 if none). Clearing C2 places C2. */

class PlacementTest {
  constructor(language) {
    this.language = language;
    this.levelIdx = 0;
    this.cleared = [];
    this.levelCorrect = 0;
    this.levelAsked = 0;
    this.totalAsked = 0;
    this.history = {}; // level -> { correct, asked }
    this.pool = this.shuffledPool(0);
    this.finished = false;
  }

  shuffledPool(levelIdx) {
    const level = LEVELS[levelIdx];
    const items = [...QUESTION_BANK[this.language][level]];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  currentLevel() {
    return LEVELS[this.levelIdx];
  }

  /* Returns { level, q, options:[{text, correct}] } with options shuffled. */
  nextQuestion() {
    const item = this.pool[this.levelAsked];
    const options = item.options.map((text, i) => ({ text, correct: i === item.answer }));
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return { level: this.currentLevel(), q: item.q, options };
  }

  /* Record an answer; returns "continue" | "finished". */
  recordAnswer(correct) {
    this.levelAsked += 1;
    this.totalAsked += 1;
    if (correct) this.levelCorrect += 1;

    const level = this.currentLevel();
    if (!this.history[level]) this.history[level] = { correct: 0, asked: 0 };
    this.history[level].asked += 1;
    if (correct) this.history[level].correct += 1;

    if (this.levelAsked === 2) {
      if (this.levelCorrect === 2) return this.clearLevel();
      if (this.levelCorrect === 0) return this.finish();
      return "continue"; // 1/2 → tie-breaker
    }
    if (this.levelAsked === 3) {
      if (this.levelCorrect >= 2) return this.clearLevel();
      return this.finish();
    }
    return "continue";
  }

  clearLevel() {
    this.cleared.push(this.currentLevel());
    if (this.levelIdx === LEVELS.length - 1) return this.finish();
    this.levelIdx += 1;
    this.levelCorrect = 0;
    this.levelAsked = 0;
    this.pool = this.shuffledPool(this.levelIdx);
    return "continue";
  }

  finish() {
    this.finished = true;
    return "finished";
  }

  placement() {
    if (this.cleared.length === 0) return "PRE_A1";
    return this.cleared[this.cleared.length - 1];
  }

  placementLabel() {
    const p = this.placement();
    return p === "PRE_A1" ? "Starter" : p;
  }
}
