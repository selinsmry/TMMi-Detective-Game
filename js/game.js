/* The Assessor's Desk — game layer: XP, ranks, stars, badges, sound, confetti.
   Game XP is separate from task points, so learning results stay comparable. */
(function () {
  "use strict";
  const C = window.CONTENT;
  const G = C.game;
  const SOUND_KEY = "assessorsDesk_sound";
  const calm = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const fresh = () => ({ xp: 0, streak: 0, bestStreak: 0, hintsLeft: G.hints, hinted: {}, awards: {}, badges: [], sharp: 0, cred: CRED_START });

  /* Credibility: Buse's trust in the learner's judgement (0–100). Game layer only: it never changes task points or test scores. */
  const CRED_START = 70, CRED_BY_STARS = [-6, -3, 3, 6];
  function credit(S, delta) {
    const g = S.game; if (g.cred == null) g.cred = CRED_START;
    g.cred = Math.max(0, Math.min(100, g.cred + delta));
    return delta;
  }
  function credWord(c) {
    return c >= 85 ? "The board trusts your word." : c >= 60 ? "Buse trusts your judgement." : c >= 40 ? "Buse is double-checking your work." : "The client is questioning our findings.";
  }

  const ratio = r => r && r.max ? r.score / r.max : 0;
  const stars = r => !r ? 0 : ratio(r) >= 0.999 ? 3 : ratio(r) >= 0.7 ? 2 : ratio(r) > 0 ? 1 : 0;

  function rank(xp) {
    let i = 0;
    G.ranks.forEach((r, n) => { if (xp >= r.xp) i = n; });
    const cur = G.ranks[i], next = G.ranks[i + 1];
    return { title: cur.title, next, pct: next ? Math.round((xp - cur.xp) / (next.xp - cur.xp) * 100) : 100 };
  }

  /* Called once per task, after it is scored. S is the whole saved state. */
  function award(S, task) {
    const g = S.game, res = S.results[task.id];
    if (g.awards[task.id]) return g.awards[task.id];
    const q = ratio(res), lines = [];
    const add = (label, xp) => { if (xp) lines.push({ label, xp }); };
    add("Answer quality", Math.round(q * 100));
    if (q >= 0.999) add("Perfect file", 25);
    const inv = (S.inv || {})[task.id], kase = window.CASES[task.id];
    add("Clues found", window.Detective.clueXP(S, task.id));
    if (inv && kase && kase.clues && kase.clues.length && inv.found.length === kase.clues.length && !inv.torched.length) g.sharp = (g.sharp || 0) + 1;
    if (kase && kase.confront && inv && inv.found.length) add("Broke the suspect's story", Math.max(10, 40 - inv.tries * 15));
    if (kase && kase.type === "hearing" && inv && inv.objection) add("Objection sustained", Math.max(10, 40 - inv.tries * 15));
    g.streak = q >= 0.7 ? g.streak + 1 : 0;
    g.bestStreak = Math.max(g.bestStreak, g.streak);
    if (g.streak > 1) add(`Streak ×${g.streak}`, (g.streak - 1) * 10);
    if (g.hinted[task.id]) add("Asked Buse for a hint", -G.hintCost);
    const total = Math.max(0, lines.reduce((s, l) => s + l.xp, 0));
    const before = rank(g.xp).title;
    g.xp += total;
    const after = rank(g.xp).title;
    const a = { lines, total, stars: stars(res), promoted: before !== after ? after : null, badges: newBadges(S, task),
      cred: credit(S, CRED_BY_STARS[stars(res)]) };
    g.awards[task.id] = a;
    return a;
  }

  function newBadges(S, task) {
    const g = S.game, got = [];
    const give = (id, cond) => { if (cond && !g.badges.includes(id)) { g.badges.push(id); got.push(id); } };
    const done = C.tasks.filter(t => S.results[t.id]);
    const room = C.tasks.filter(t => t.room === task.room);
    give("first", done.length >= 1);
    give("perfect", stars(S.results[task.id]) === 3);
    give("reader", g.sharp >= 4);
    give("streak", g.streak >= 3);
    give("myth", room.every(t => S.results[t.id] && !S.results[t.id].mis.length));
    give("budget", task.id === "T9" && ratio(S.results.T9) >= 0.999);
    give("solo", done.length === C.tasks.length && !Object.keys(g.hinted).length);
    return got;
  }

  /* ---------- sound (synthesised, no files needed) ---------- */
  let ctx = null, on = true;
  try { on = localStorage.getItem(SOUND_KEY) !== "off"; } catch (e) {}
  function tone(freq, at, dur, type, vol) {
    const o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(v); v.connect(ctx.destination); o.start(t); o.stop(t + dur);
  }
  const SOUNDS = {
    tap: () => tone(520, 0, .06, "triangle", .08),
    paper: () => { tone(300, 0, .05, "sine", .07); tone(420, .03, .05, "sine", .05); },
    stamp: () => { tone(120, 0, .16, "square", .14); tone(70, .01, .2, "sine", .22); },
    good: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .25, "triangle", .11)),
    mid: () => [440, 554].forEach((f, i) => tone(f, i * .12, .25, "triangle", .1)),
    bad: () => [330, 247].forEach((f, i) => tone(f, i * .14, .28, "sine", .12))
  };
  function sound(name) {
    if (!on) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      SOUNDS[name]();
    } catch (e) { /* audio not available */ }
  }
  function toggleSound() {
    on = !on;
    try { localStorage.setItem(SOUND_KEY, on ? "on" : "off"); } catch (e) {}
    return on;
  }

  function confetti() {
    if (calm()) return;
    const box = document.createElement("div");
    box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    const colors = ["#e9b04f", "#b4572e", "#2f7d4f", "#2d4f7c", "#fbf8f1"];
    for (let i = 0; i < 90; i++) {
      const p = document.createElement("i");
      p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s`;
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3600);
  }

  window.Game = { fresh, stars, rank, award, sound, toggleSound, soundOn: () => on, confetti, credit, credWord, CRED_START };
})();
