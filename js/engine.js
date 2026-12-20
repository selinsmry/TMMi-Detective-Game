/* The Assessor's Desk — engine (vanilla JS, no build step, works on file://) */
(function () {
  "use strict";
  const C = window.CONTENT;
  const Game = window.Game;
  const Detective = window.Detective;
  const Story = window.Story;
  const Board = window.Board;
  const L = window.L;
  const KEY = "assessorsDesk_v1";
  const SESS_KEY = "assessorsDesk_sessions_v1";
  const RATINGS = ["N", "P", "L", "F"];
  const RNAME = { N: L("Not Achieved"), P: L("Partially Achieved"), L: L("Largely Achieved"), F: L("Fully Achieved") };
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- flow ---------- */
  const FLOW = ["start", "pre", "training"];
  C.rooms.forEach(r => { FLOW.push("room" + r.id); C.tasks.filter(t => t.room === r.id).forEach(t => FLOW.push(t.id)); });
  FLOW.push("post", "results");
  const taskById = id => C.tasks.find(t => t.id === id);
  const evById = id => C.evidence.find(e => e.id === id);
  const misById = id => C.misconceptions.find(m => m.id === id);

  /* ---------- storage (safe) ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable: keep in memory */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const fresh = () => ({ v: 2, code: "", step: 0, maxStep: 0, answers: {}, results: {}, pre: {}, post: {},
    preDone: false, postDone: false, times: {}, seen: {}, startedAt: null, finishedAt: null, game: Game.fresh() });
  const saved = store.get(KEY);
  /* v1 saves had no training step: shift their screen positions by one so a learner in progress keeps their place. */
  if (saved && !saved.v) { ["step", "maxStep"].forEach(k => { if (saved[k] >= 2) saved[k]++; }); saved.v = 2; }
  let S = Object.assign(fresh(), saved || {});
  if (S.game.cred == null) S.game.cred = Game.CRED_START;
  let qIndex = 0;          // which test question is showing
  let held = null;         // match card picked up by tap
  let tied = null;         // match card just tied (its string animates)
  let stamped = null;      // rating button just pressed (for the stamp animation)
  let lastScreen = null;
  let partIndex = 0;       // which deduction is showing
  let instructor = false;
  const openEv = new Set();
  const modal = document.getElementById("modal");
  let enterTime = Date.now();
  const save = () => store.set(KEY, S);

  function trackTime() {
    const id = FLOW[S.step];
    const now = Date.now();
    S.times[id] = (S.times[id] || 0) + Math.round((now - enterTime) / 1000);
    enterTime = now;
  }
  function go(step) {
    trackTime();
    S.step = Math.max(0, Math.min(FLOW.length - 1, step));
    openEv.clear(); held = null; qIndex = 0; partIndex = 0; Detective.reset();
    if (S.step > S.maxStep) S.maxStep = S.step;
    save(); render(); window.scrollTo(0, 0);
  }

  /* ---------- progress ---------- */
  function progress() {
    const pct = Math.round((S.step / (FLOW.length - 1)) * 100);
    $("#progBar").style.width = pct + "%";
    const id = FLOW[S.step];
    let label = L("Start");
    if (id === "pre") label = L("Entrance check (pre-test)");
    else if (id === "post") label = L("Exit check (post-test)");
    else if (id === "training") label = L("Training desk");
    else if (id === "results") label = L("Results");
    else if (id.startsWith("room")) label = L("Room {n}", { n: id.slice(4) });
    else if (taskById(id)) { const t = taskById(id); label = L("Room {r} · Task {t} of {n}", { r: t.room, t: id.slice(1), n: C.tasks.length }); }
    $("#progText").textContent = label;
  }

  /* ---------- scoring ---------- */
  function partMax(p) {
    if (p.type === "match") return p.items.length;
    if (p.type === "budget") return p.maxValue;
    return 2;
  }
  function scorePart(p, a) {
    const r = { score: 0, max: partMax(p), status: "bad", mis: [] };
    if (p.type === "rating") {
      if (a === p.correct) r.score = 2;
      else if ((p.partial || []).includes(a)) r.score = 1;
      if (p.misOn && p.misOn[a]) r.mis.push(p.misOn[a]);
    } else if (p.type === "single") {
      if (a === p.correct) r.score = 2;
      const o = p.options.find(o => o.id === a); if (o && o.mis) r.mis.push(o.mis);
    } else if (p.type === "multi") {
      const sel = a || []; let hit = 0, wrong = 0;
      p.options.forEach(o => { const want = p.correct.includes(o.id), got = sel.includes(o.id); if (want && got) hit++; if (!want && got) wrong++; });
      r.score = Math.max(0, Math.round(((hit - wrong) / p.correct.length) * 2 * 10) / 10);
      Object.keys(p.misIfMissing || {}).forEach(k => { if (!sel.includes(k)) r.mis.push(p.misIfMissing[k]); });
    } else if (p.type === "match") {
      const m = a || {};
      p.items.forEach(it => {
        if (m[it.id] === p.correct[it.id]) r.score++;
        if (p.misOn && p.misOn[it.id] && p.misOn[it.id][m[it.id]]) r.mis.push(p.misOn[it.id][m[it.id]]);
      });
    } else if (p.type === "number") {
      if (Number(a) !== Number(a) || a === "" || a == null) r.score = 0;
      else if (Math.abs(Number(a) - p.correct) <= (p.tolerance || 0)) r.score = 2;
      else if (Math.abs(Number(a) - p.correct) <= 1) r.score = 1;
    } else if (p.type === "budget") {
      const sel = a || [];
      sel.forEach(id => { const c = p.cards.find(c => c.id === id); r.score += c.value; if (c.mis) r.mis.push(c.mis); });
      r.score = Math.min(r.score, p.maxValue);
    }
    r.status = r.score >= r.max ? "ok" : r.score > 0 ? "mid" : "bad";
    return r;
  }
  function isAnswered(p, a) {
    if (p.type === "multi") return Array.isArray(a) && a.length > 0;
    if (p.type === "match") return a && p.items.every(it => a[it.id]);
    if (p.type === "budget") return Array.isArray(a) && a.length > 0;
    if (p.type === "number") return a !== undefined && a !== null && String(a).trim() !== "";
    return a !== undefined && a !== null && a !== "";
  }

  /* ---------- evidence drawer ---------- */
  function drawer(ids) {
    if (!ids || !ids.length) return "";
    return `<aside class="drawer" aria-label="${L("Evidence")}"><h4>📁 ${L("Evidence on your desk")} <span id="evCount">${ids.filter(id => S.seen[id]).length}/${ids.length} ${L("read")}</span></h4>${ids.map(id => {
      const e = evById(id);
      const op = openEv.has(id);
      return `<div class="ev-card ${S.seen[id] ? "seen" : ""} ${op ? "open" : ""}" data-ev="${id}">
        <button type="button" aria-expanded="${op}"><span class="ev-type">${esc(L(e.type))}${S.seen[id] ? "" : ` <em class="new">${L("new")}</em>`}</span><span class="ev-id">${id}</span><span class="ev-title">${esc(e.title)}</span></button>
        <div class="ev-body ${op ? "" : "hidden"}">${e.body}</div></div>`;
    }).join("")}</aside>`;
  }
  function bindDrawer(root) {
    root.querySelectorAll(".ev-card > button").forEach(b => b.addEventListener("click", () => {
      const card = b.parentElement, body = card.querySelector(".ev-body"), open = body.classList.toggle("hidden") === false;
      card.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
      if (open) { openEv.add(card.dataset.ev); S.seen[card.dataset.ev] = true; card.classList.add("seen"); save(); Game.sound("paper");
        const n = card.querySelector(".new"); if (n) n.remove();
        const cards = root.querySelectorAll(".ev-card"); $("#evCount").textContent = `${root.querySelectorAll(".ev-card.seen").length}/${cards.length} ${L("read")}`; } else openEv.delete(card.dataset.ev);
    }));
  }

  /* ---------- part renderers ---------- */
  function renderPart(p, a, locked) {
    const dis = locked ? "disabled" : "";
    if (p.type === "rating") {
      return `<div class="part" data-part="${p.id}"><div class="ratings"><span class="rlabel">${esc(p.label)}${p.desc ? `<small>${esc(p.desc)}</small>` : ""}</span>
        ${RATINGS.map(r => `<button type="button" class="rbtn ${stamped === p.id + r ? "slam" : ""}" data-val="${r}" aria-pressed="${a === r}" ${dis}><b>${r}</b><small>${RNAME[r]}</small></button>`).join("")}</div></div>`;
    }
    if (p.type === "single" || p.type === "multi") {
      const multi = p.type === "multi", sel = multi ? (a || []) : a;
      return `<div class="part" data-part="${p.id}"><div class="part-q">${esc(p.prompt)}</div>
        ${p.options.map(o => { const on = multi ? sel.includes(o.id) : sel === o.id;
          return `<label class="opt ${on ? "sel" : ""}"><input type="${multi ? "checkbox" : "radio"}" name="${p.id}" value="${o.id}" ${on ? "checked" : ""} ${dis}><span>${esc(o.text)}</span></label>`; }).join("")}</div>`;
    }
    if (p.type === "match") {
      /* Matching on the cork board: tie each card to a box with red string. */
      const m = a || {};
      return `<div class="part" data-part="${p.id}"><div class="part-q">${esc(p.prompt)}</div>
        ${locked ? "" : `<div class="howto">${L("Click a card on the left, then the box it belongs to. A string ties them. Click a tied card again to re-tie it.")}</div>`}
        <div class="cork match-board" data-board="${p.id}"><svg class="yarn" aria-hidden="true"></svg><div class="mb-grid">
          <div class="mb-col">${p.items.map(it => `<button type="button" class="pinned mcard ${held === it.id ? "sel" : ""} ${m[it.id] ? "tied" : ""}" data-item="${it.id}" aria-pressed="${held === it.id}" style="--r:${Board.tilt(it.id, 1.4)}deg" ${dis}>${Board.pin(0)}${esc(it.text)}</button>`).join("")}</div>
          <div class="mb-gap"></div>
          <div class="mb-col">${p.targets.map((t, i) => `<button type="button" class="pinned mtarget ${held ? "ready" : ""}" data-target="${t.id}" style="--r:${Board.tilt(t.id, 1.4)}deg;--tc:${Board.PINS[(i + 1) % Board.PINS.length]}" ${dis}>${Board.pin(i + 1)}${esc(t.text)}</button>`).join("")}</div>
        </div></div></div>`;
    }
    if (p.type === "number") {
      return `<div class="part" data-part="${p.id}"><div class="part-q">${esc(p.prompt)}</div>
        <input type="number" min="0" step="1" placeholder="${L("Type here")}" value="${a == null ? "" : esc(a)}" aria-label="${esc(p.prompt)}" ${dis}></div>`;
    }
    if (p.type === "budget") {
      const sel = a || [], used = sel.reduce((s, id) => s + p.cards.find(c => c.id === id).cost, 0);
      return `<div class="part" data-part="${p.id}"><div class="budget-bar"><b>${L("Budget used:")} <span class="used">${used}</span> / ${p.budget}</b>
        <div class="meter"><i style="width:${Math.min(100, used / p.budget * 100)}%"></i></div></div>
        <div class="cards">${p.cards.map(c => { const on = sel.includes(c.id), over = !on && used + c.cost > p.budget;
          return `<button type="button" class="icard" data-card="${c.id}" aria-pressed="${on}" ${locked || over ? "disabled" : ""}>
            <span class="cost">${c.cost}</span><b>${c.id}. ${esc(c.title)}</b><small>${esc(c.desc)}</small></button>`; }).join("")}</div></div>`;
    }
    return "";
  }
  function bindParts(root, task) {
    const ans = S.answers[task.id] = S.answers[task.id] || {};
    const refresh = () => {
      const f = document.activeElement, part = f && f.closest && f.closest("[data-part]");
      const keep = part && ["data-val", "data-card", "data-item", "value"].map(k => f.hasAttribute(k) ? `[data-part="${part.dataset.part}"] [${k}="${f.getAttribute(k)}"]` : null).find(Boolean);
      save(); render(); stamped = null;
      if (keep) { const el2 = document.querySelector(keep); if (el2) el2.focus({ preventScroll: true }); }
    };
    task.parts.forEach(p => {
      const el = root.querySelector(`[data-part="${p.id}"]`); if (!el) return;
      if (p.type === "rating") el.querySelectorAll(".rbtn").forEach(b => b.addEventListener("click", () => { ans[p.id] = b.dataset.val; stamped = p.id + b.dataset.val; Game.sound("stamp"); refresh(); }));
      if (p.type === "single") el.querySelectorAll("input").forEach(i => i.addEventListener("change", () => { ans[p.id] = i.value; Game.sound("tap"); refresh(); }));
      if (p.type === "multi") el.querySelectorAll("input").forEach(i => i.addEventListener("change", () => {
        const s = new Set(ans[p.id] || []); i.checked ? s.add(i.value) : s.delete(i.value); Game.sound("tap"); ans[p.id] = [...s]; refresh(); }));
      if (p.type === "match") {
        el.querySelectorAll(".mcard").forEach(c => c.addEventListener("click", () => {
          held = held === c.dataset.item ? null : c.dataset.item; Game.sound("tap"); refresh();
        }));
        el.querySelectorAll(".mtarget").forEach(z => z.addEventListener("click", () => {
          if (!held) return;
          ans[p.id] = Object.assign({}, ans[p.id], { [held]: z.dataset.target }); tied = held; held = null; Game.sound("paper"); refresh();
        }));
      }
      if (p.type === "number") { const i = el.querySelector("input"); i.addEventListener("input", () => { ans[p.id] = i.value; save(); updateSubmit(task); objective(); }); }
      if (p.type === "budget") el.querySelectorAll(".icard").forEach(b => b.addEventListener("click", () => {
        const s = new Set(ans[p.id] || []); s.has(b.dataset.card) ? s.delete(b.dataset.card) : s.add(b.dataset.card); Game.sound("tap"); ans[p.id] = [...s]; refresh(); }));
    });
  }
  function updateSubmit(task) {
    const ans = S.answers[task.id] || {};
    const todo = task.parts.filter(p => !isAnswered(p, ans[p.id])).length;
    const sub = $("#btnSubmit"), nxt = $("#btnPart");
    if (sub) sub.disabled = todo > 0;
    if (nxt) { const p = task.parts[Math.min(partIndex, task.parts.length - 1)]; nxt.disabled = !isAnswered(p, ans[p.id]); }
    $("#left").textContent = todo ? L(todo > 1 ? "{n} answers still needed" : "{n} answer still needed", { n: todo }) : L("Ready to stamp ✓");
  }

  /* ---------- answer text for feedback ---------- */
  function answerText(p, a) {
    if (p.type === "rating") return a ? `${a} (${RNAME[a]})` : "—";
    if (p.type === "single") { const o = p.options.find(o => o.id === a); return o ? o.text : "—"; }
    if (p.type === "multi") return (a || []).map(id => p.options.find(o => o.id === id).text.split(" ")[0]).join(", ") || "—";
    if (p.type === "number") return a;
    if (p.type === "budget") return (a || []).join(" + ") || "—";
    if (p.type === "match") return "";
    return String(a);
  }
  function expertText(p) {
    if (p.type === "rating") return `${p.correct} (${RNAME[p.correct]})`;
    if (p.type === "single") return p.options.find(o => o.id === p.correct).text;
    if (p.type === "multi") return p.correct.map(id => p.options.find(o => o.id === id).text.split(" ")[0]).join(", ");
    if (p.type === "number") return p.correct;
    if (p.type === "budget") return p.best.join(" + ");
    return "";
  }
  function feedbackHTML(task) {
    const res = S.results[task.id], ans = S.answers[task.id] || {};
    const pills = { ok: ["var(--ok-bg)", "var(--ok)"], mid: ["var(--mid-bg)", "var(--mid)"], bad: ["var(--bad-bg)", "var(--bad)"] };
    const st = res.score >= res.max ? "ok" : res.score > 0 ? "mid" : "bad";
    let h = `<div class="feedback"><h3 style="margin-top:0">${L("Buse's feedback")} <span class="score-pill" style="background:${pills[st][0]};color:${pills[st][1]}">${res.score} / ${res.max} ${L("points")}</span></h3>`;
    task.parts.forEach(p => {
      const pr = res.parts[p.id];
      if (p.type === "match") {
        h += `<div class="part-q" style="margin-top:8px">${esc(p.prompt)}</div>`;
        p.items.forEach(it => {
          const got = (ans[p.id] || {})[it.id], ok = got === p.correct[it.id];
          const tgt = id => (p.targets.find(t => t.id === id) || { text: "—" }).text;
          h += `<div class="res ${ok ? "ok" : "bad"}">${ok ? "✓" : "✗"} ${esc(it.text)}<br><span class="lbl">${L("You:")}</span> ${esc(tgt(got))}${ok ? "" : `<br><span class="lbl">${L("Expert:")}</span> ${esc(tgt(p.correct[it.id]))}`}</div>`;
        });
        h += `<div class="muted" style="font-size:14px">${esc(p.explain)}</div>`;
      } else if (p.type === "budget") {
        const sel = ans[p.id] || [];
        h += `<div class="res ${pr.status}"><span class="lbl">${L("Your choice:")}</span> ${esc(sel.join(" + "))} — ${L("value {a} of {b}", { a: pr.score, b: p.maxValue })} · <span class="lbl">${L("Expert:")}</span> ${p.best.join(" + ")}</div>`;
        p.cards.forEach(c => { const on = sel.includes(c.id), best = p.best.includes(c.id);
          h += `<div class="res ${best ? (on ? "ok" : "mid") : (on ? "bad" : "")}" style="${!best && !on ? "background:#fff;border-left:4px solid var(--line)" : ""}"><b>${c.id}. ${esc(c.title)}</b> ${on ? "· " + L("chosen") : ""} ${best ? "· " + L("expert pick") : ""}<br>${esc(c.fb)}</div>`; });
        h += `<div class="muted" style="font-size:14px">${esc(p.explain)}</div>`;
      } else {
        const label = p.label || p.prompt;
        h += `<div class="res ${pr.status}"><span class="lbl">${esc(label)}</span><br>${L("You:")} ${esc(answerText(p, ans[p.id]))}${pr.status === "ok" ? " ✓" : `<br>${L("Expert:")} ${esc(expertText(p))}`}<br><span class="muted">${esc(p.explain)}</span></div>`;
      }
    });
    const mis = [...new Set(res.mis)];
    mis.forEach(id => { const m = misById(id);
      h += `<div class="mis"><div class="mh">⚠ ${L("Common misconception")} (${id})</div><p style="margin:4px 0"><b>${L("The belief:")}</b> "${esc(m.belief)}"</p><p style="margin:4px 0"><b>${L("Why it is wrong:")}</b> ${esc(m.truth)}</p></div>`; });
    h += `<details class="why"><summary>${L("Why? Read Buse's full reasoning (optional)")}</summary>${task.why}</details>
      <details class="basis"><summary>${L("TMMi / TAMAR basis (optional: where this rule comes from)")}</summary><div class="refs"><ul>${task.refs.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div></details></div>`;
    return h;
  }

  /* ---------- screens ---------- */
  const ada = text => `<div class="ada"><div class="ada-face">${window.Art.portrait("ada")}</div><div class="ada-say"><b>Dr. Buse Morgan</b>${text}</div></div>`;
  const starRow = n => `<span class="stars" aria-label="${L("{n} of 3 stars", { n })}">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}">★</i>`).join("")}</span>`;

  function screenStart() {
    return `<div class="desk no-ev"><section class="panel hero">
      <div class="scene-open">
        <div class="alarm">● ${L("INCIDENT INC-2291 · 13 OCT 2026 · 09:00")}</div>
        <h2>${esc(C.meta.title)}</h2><p>${esc(C.meta.subtitle)}</p>
        <svg class="pulse" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M0 40H150l15-8 12 14 14-38 16 48 14-22 12 6H330l10-26 12 42 14-50 18 56 14-24 16 4H600"/></svg>
        <div class="vitals"><div><b>${L("14.2 s")}</b><span>${L("per page (p95)")}</span></div><div><b>22%</b><span>${L("of bookings failed")}</span></div><div><b>${L("47 min")}</b><span>${L("of chaos")}</span></div></div>
        <div class="secret">${L("Confidential")}</div>
      </div>
      <div class="kicker">${L("Case file")} · ${esc(C.meta.team)}</div>
      ${ada(`<p>${L("Detective, Flu Monday broke our client's app and nobody can say why. You are my junior assessor at <b>Pinecrest Health Tech</b>. Search their desks, catch the stories that do not add up, and tell me if they deserve <b>TMMi Level 3</b>.")}</p>`)}
      <p class="startline">${L("🏢 3 rooms · 🗂️ 9 cases · ⏱️ about {m} minutes · everything you need is inside the game", { m: esc(C.meta.minutes) })}</p>
      <div class="codebox"><label for="code"><b>${L("Your learner code")}</b><small>${L("Not your name. Use the code your facilitator gives you, for example P1.")}</small></label>
        <input type="text" id="code" maxlength="20" value="${esc(S.code)}" placeholder="${L("e.g. P1")}"></div>
      <details><summary>${L("Case briefing, how to play and learning outcomes (optional)")}</summary>${C.intro.story}
        <h4>${L("How to play")}</h4><ul>${C.intro.howToPlay.map(x => `<li>${x}</li>`).join("")}
        <li>${L("Earn <b>XP</b> and <b>stars</b>, keep a <b>streak</b>, and climb from Trainee to Lead Assessor.")}</li>
        <li>${L("Stuck? You have <b>{n} hints</b> for the whole case. Each one costs {c} XP.", { n: C.game.hints, c: C.game.hintCost })}</li></ul>
        <h4>${L("What you will be able to do")}</h4><ul>${C.learningOutcomes.map(l => `<li><b>${l.id}</b> (${L(l.level)}) ${esc(l.text)}</li>`).join("")}</ul></details>
      <div class="actions"><span></span>
        <span>${S.maxStep > 0 ? `<button class="btn ghost" id="btnReset" type="button">${L("Start over")}</button> ` : ""}<button class="btn big" id="btnStart" type="button">${S.maxStep > 0 ? L("Continue the case") : L("Open the case")} →</button></span></div>
    </section></div>`;
  }
  /* Display order of test options: stable for one learner (same in pre- and post-test).
     Answers are still saved as the original option index, so scoring and exports are unchanged. */
  function optionOrder(q) {
    let h = 2166136261;
    for (const ch of `${S.startedAt}|${S.code}|${q.id}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rand = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
    const order = q.options.map((_, j) => j);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return order;
  }
  function screenTest(kind) {
    const done = kind === "pre" ? S.preDone : S.postDone, ans = S[kind], n = C.test.length;
    const t = C.test[qIndex], answered = C.test.filter(q => ans[q.id] !== undefined).length;
    const intro = kind === "pre"
      ? `<p>${L("Before I send you in, I need to know where you stand. {n} quick questions. No feedback, no XP, and guessing is fine.", { n })}</p><p>${L("You take the same check when the case is closed, so you can see how much sharper you got.")}</p>`
      : `<p>${L("Case closed. Same {n} questions as this morning. Let us see what the case taught you. Then I show you your report.", { n })}</p>`;
    return `<div class="desk no-ev"><section class="panel">
      <div class="kicker">${kind === "pre" ? L("Northgate entrance check · pre-test") : L("Northgate exit check · post-test")}</div><h2>${kind === "pre" ? L("Entrance check: what do you know already?") : L("Exit check: what do you know now?")}</h2>
      ${ada(intro)}
      <div class="dots">${C.test.map((q, i) => `<button type="button" class="dot ${ans[q.id] !== undefined ? "filled" : ""}" data-qi="${i}" aria-current="${i === qIndex}" aria-label="${L("Question")} ${i + 1}${ans[q.id] !== undefined ? ", " + L("answered") : ""}">${i + 1}</button>`).join("")}</div>
      <div class="tq"><div class="part-q"><span class="qn">${L("{a} of {b}", { a: qIndex + 1, b: n })}</span>${esc(t.q)}</div>
        ${optionOrder(t).map(j => `<label class="opt ${ans[t.id] === j ? "sel" : ""}"><input type="radio" name="${kind}_${t.id}" data-q="${t.id}" value="${j}" ${ans[t.id] === j ? "checked" : ""} ${done ? "disabled" : ""}><span>${esc(t.options[j])}</span></label>`).join("")}
        <div class="actions"><button class="btn ghost" id="qPrev" type="button" ${qIndex === 0 ? "disabled" : ""}>‹ ${L("Previous")}</button>
          <button class="btn ghost" id="qNext" type="button" ${qIndex === n - 1 ? "disabled" : ""}>${L("Next question")} ›</button></div></div>
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button>
        <span class="muted">${L("{a} of {b} answered", { a: answered, b: n })}</span>
        <button class="btn" id="btnTestDone" type="button" ${answered < n && !done ? "disabled" : ""}>${done ? L("Continue") : L("Submit test")} →</button></div>
    </section></div>`;
  }
  function screenRoom(id) {
    const r = C.rooms.find(r => "room" + r.id === id), tasks = C.tasks.filter(t => t.room === r.id);
    return `<div class="desk no-ev"><section class="panel">
      <div class="room-icon" aria-hidden="true">${C.game.roomIcon[r.id]}</div>
      <div class="kicker">${r.code}</div><h2>${esc(r.title)}</h2>${Story.chat(r.id)}<div class="howroom">${HOW_ROOM[r.id]}</div>${ada(r.intro)}
      <h3>${L("Your cases")}</h3><div class="caselist">${tasks.map(t => `<div class="caserow"><b>${t.id}</b><span>${esc(window.CASES[t.id] ? window.CASES[t.id].title : t.title)}</span>${starRow(Game.stars(S.results[t.id]))}</div>`).join("")}</div>
      <p class="muted">${L("Tip: open the 📘 Field Guide to see the goals of each process area.")}</p>
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button><button class="btn big" id="btnNext" type="button">${L("Enter room")} →</button></div>
    </section></div>`;
  }
  function hintHTML(t) {
    const g = S.game;
    if (g.hinted[t.id]) return ada(`<p>${esc(C.game.hint[t.id])}</p>`);
    if (S.results[t.id]) return "";
    return `<button type="button" class="btn ghost hint-btn" id="btnHint" ${g.hintsLeft ? "" : "disabled"}>💡 ${L("Ask Buse for a hint ({n} left · −{c} XP)", { n: g.hintsLeft, c: C.game.hintCost })}</button>`;
  }
  const HOWTO = {
    rating: L("Press <b>one</b> of the four ratings."),
    single: L("Choose <b>one</b> answer."),
    multi: L("Tick <b>every</b> answer that applies."),
    match: L("Tie <b>every card</b> to a box with string."),
    number: L("Type a <b>number</b>."),
    budget: L("Pick the action cards you recommend, within the budget.")
  };
  /* Room 3: the board's wall chart fills in with the player's own ratings. */
  function tower(ans, now) {
    const keys = ["t8to", "t8tpi", "t8nft", "t8ml2", "t8c"];          // same order as the task's questions
    const block = (name, key) => { const v = key === "t8c" ? (ans[key] ? "✓" : "") : ans[key], on = key === now;
      return `<button type="button" class="block ${v ? "r" + v : ""} ${on ? "now" : ""}" data-pi="${keys.indexOf(key)}" aria-pressed="${on}"><span>${name}</span><b>${v || "?"}</b></button>`; };
    const given = name => `<div class="block given"><span>${name}</span><small>${L("not asked: read its goals in the table above")}</small></div>`;
    return `<div class="tower" aria-label="${L("Your maturity chart")}"><h4>${L("The board's wall chart: press a box to rate it")}</h4>
      <div class="floor">${block(L("Test Organization"), "t8to")}${given(L("Test Training Program"))}${block(L("Test Process and Integration"), "t8tpi")}${block(L("Non-Functional Testing"), "t8nft")}${given(L("Peer Reviews"))}<em>${L("Level 3")}</em></div>
      <div class="floor">${block(L("All Level 2 areas"), "t8ml2")}<em>${L("Level 2")}</em></div>
      <div class="floor">${block(L("Final verdict: Pinecrest's maturity level"), "t8c")}<em>${L("Result")}</em></div></div>`;
  }
  const HOW_ROOM = {
    1: L("🔎 <b>Search.</b> Read the papers pinned to the board, pin the clues, then catch the person who is stretching the truth."),
    2: L("🧩 <b>Reconstruct and interrogate.</b> No desk this time: rebuild the outage step by step, then question witnesses."),
    3: L("⚖️ <b>The board hearing.</b> No more searching. Each case opens with testimony: object to the false line with a TAMAR rule or a clue from your Casebook, then plan, weigh the evidence and defend your verdict.")
  };
  function screenTask(id) {
    const t = taskById(id), ans = S.answers[id] || {}, done = !!S.results[id];
    if (!done && Detective.active(S, t)) return `<div class="desk no-ev">${Detective.render(S, t)}</div>`;
    const n = t.parts.length, i = Math.min(partIndex, n - 1), chart = id === "T8", last = chart || i === n - 1;   // the chart is free navigation
    const side = drawer(t.evidence);
    return `<div class="desk ${t.evidence.length ? "" : "no-ev"} ${t.room === 3 ? "board-room" : ""}">${side && `<div class="side">${done ? "" : Detective.notebook(S, t)}${side}</div>`}
      <section class="panel"><div class="kicker">${L("Room")} ${t.room} · ${esc(C.rooms.find(r => r.id === t.room).code)} · ${L("Task")} ${t.id} ${done ? starRow(Game.stars(S.results[id])) : ""}</div>
      <h2>${esc(t.title)}</h2>
      <div class="tagrow"><span class="tag">${esc(t.tmmi.pa)}</span>${t.outcomes.map(o => `<span class="tag lo">${o}</span>`).join("")}</div>
      <div class="brief">${t.brief}</div>
      ${done ? hintHTML(t) : ""}
      ${done ? t.parts.map(p => renderPart(p, ans[p.id], true)).join("") : `
        <div class="lesson">${window.Art.portrait("ada")}<div><b>${L("Buse's briefing: what you need to know")}</b><ul>${C.game.lesson[id].map(x => `<li>${x}</li>`).join("")}</ul></div></div>
        ${id === "T8" ? tower(ans, t.parts[i].id) : ""}
        <div class="step">
          <div class="step-h"><span>${chart ? L("Rate the box you picked on the chart") : L("Deduction {a} of {b}", { a: i + 1, b: n })}</span><div class="deductions ${chart ? "hidden" : ""}">${t.parts.map((p, j) => `<button type="button" class="dot ${isAnswered(p, ans[p.id]) ? "filled" : ""}" data-pi="${j}" aria-current="${j === i}" aria-label="${L("Deduction")} ${j + 1}">${j + 1}</button>`).join("")}</div></div>
          <div class="todo">👉 ${HOWTO[t.parts[i].type]}</div>
          ${renderPart(t.parts[i], ans[t.parts[i].id], false)}
        </div>
        ${hintHTML(t)}`}
      ${done ? feedbackHTML(t) : ""}
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button>
        ${done ? `<button class="btn" id="btnNext" type="button">${L("Next")} →</button>` : `<span class="muted" id="left"></span>${last ? `<button class="btn big" id="btnSubmit" type="button">${L("Stamp &amp; close the case")}</button>` : `<button class="btn big" id="btnPart" type="button">${L("Next deduction")} →</button>`}`}</div>
      </section></div>`;
  }

  /* ---------- verdict pop-up after a task ---------- */
  function showVerdict(t, a) {
    const word = [L("Reopen the file"), L("Partly there"), L("Solid work"), L("Case closed!")][a.stars];
    const lines = C.game.ada[a.stars], say = lines[Number(t.id.slice(1)) % lines.length];
    const badge = id => { const b = C.game.badges[id]; return `<div class="badge got"><span>${b.icon}</span><b>${b.name}</b><small>${b.how}</small></div>`; };
    $("#modalBody").innerHTML = `<div class="verdict">
      <div class="stamp s${a.stars}">${word}</div>
      ${starRow(a.stars)}
      <div class="xp-total">+${a.total} XP</div>
      <ul class="xp-lines">${a.lines.map(l => `<li><span>${esc(l.label.startsWith("Streak") ? l.label.replace("Streak", L("Streak")) : L(l.label))}</span><b>${l.xp > 0 ? "+" : ""}${l.xp}</b></li>`).join("")}</ul>
      ${a.cred != null ? `<div class="cred-line ${a.cred >= 0 ? "up" : "down"}">⚖️ ${L("Credibility")} ${a.cred >= 0 ? "▲ +" : "▼ "}${a.cred} → ${S.game.cred}%<small>${L(Game.credWord(S.game.cred))}</small></div>` : ""}
      ${a.promoted ? `<div class="promo">⬆ ${L("Promoted to")} <b>${L(a.promoted)}</b></div>` : ""}
      ${a.badges.length ? `<div class="badges">${a.badges.map(badge).join("")}</div>` : ""}
      ${ada(`<p>${say}</p>`)}
      ${t.id === "T9" ? `<div class="cto"><div>${window.Art.portrait("cto")}</div><p><b>Cem Çelik, CTO</b>"${[L("This plan does not get us there. I cannot fund it."), L("Some of this helps, but will it unblock Level 3? I am not convinced."), L("Close. Tighten the plan and you have my budget."), L("Not the certificate I wanted today, but a plan I can fund. Approved.")][a.stars]}"</p></div>` : ""}
      <button class="btn big" id="btnCloseModal" type="button">${L("See Buse's feedback")} →</button></div>`;
    modal.classList.remove("hidden");
    $("#btnCloseModal").focus({ preventScroll: true });
    $("#btnCloseModal").addEventListener("click", () => {
      modal.classList.add("hidden");
      const fb = $(".feedback"); if (fb) fb.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    Game.sound(a.stars === 3 ? "good" : a.stars ? "mid" : "bad");
    if (a.stars === 3 || a.promoted) Game.confetti();
  }

  /* ---------- HUD and case map ---------- */
  let lastCred = null, credFlash = "";
  function hud() {
    const g = S.game, r = Game.rank(g.xp);
    credFlash = lastCred == null || lastCred === g.cred ? "" : g.cred > lastCred ? "flash-up" : "flash-down"; lastCred = g.cred;
    $("#hud").innerHTML = S.startedAt ? `<div class="rank"><b>${L(r.title)}</b><div class="xpbar" title="${r.next ? L("{n} XP to {r}", { n: r.next.xp - g.xp, r: L(r.next.title) }) : L("Top rank")}"><i style="width:${r.pct}%"></i></div></div>
      <span class="stat cred ${credFlash}" title="${L("Credibility")}: ${L(Game.credWord(g.cred))}">⚖️ <i class="credbar"><i style="width:${g.cred}%" class="${g.cred < 40 ? "low" : ""}"></i></i> ${g.cred}%</span>
      <span class="stat" title="${L("Experience points")}">⭐ ${g.xp} XP</span><span class="stat" title="${L("Strong answers in a row")}">🔥 ${g.streak}</span><span class="stat" title="${L("Hints left")}">💡 ${g.hintsLeft}</span>` : "";
    $("#btnRestart").classList.toggle("hidden", !S.startedAt);
    $("#btnNotes").classList.toggle("hidden", !S.startedAt);
    $("#btnCase").classList.toggle("hidden", !S.startedAt);
    const fresh = Story.count(S) - (S.cbSeen || 0);
    $("#cbNew").textContent = fresh > 0 ? fresh : ""; $("#cbNew").classList.toggle("hidden", fresh <= 0);
    $("#btnSound").textContent = Game.soundOn() ? "🔊" : "🔇";
  }
  function caseMap() {
    const nav = $("#caseMap");
    if (!S.startedAt) { nav.innerHTML = ""; return; }
    nav.innerHTML = C.rooms.map(r => `<div class="map-room"><span aria-hidden="true">${C.game.roomIcon[r.id]}</span>${C.tasks.filter(t => t.room === r.id).map(t => {
      const step = FLOW.indexOf(t.id), open = step <= S.maxStep, testing = FLOW[S.step] === "post";
      return `<button type="button" class="node ${S.results[t.id] ? "done" : ""}" data-step="${step}" aria-current="${step === S.step}" ${open && !testing ? "" : "disabled"} title="${esc(t.title)}"><b>${open ? t.id : "🔒"}</b>${starRow(Game.stars(S.results[t.id]))}</button>`;
    }).join("")}</div>`).join("");
    nav.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => { instructor = false; go(Number(b.dataset.step)); }));
  }

  function testScore(kind) { return C.test.reduce((s, t) => s + (S[kind][t.id] === t.a ? 1 : 0), 0); }
  function screenResults() {
    const pre = testScore("pre"), post = testScore("post");
    const total = C.tasks.reduce((s, t) => s + (S.results[t.id] ? S.results[t.id].score : 0), 0);
    const max = C.tasks.reduce((s, t) => s + (S.results[t.id] ? S.results[t.id].max : 0), 0);
    const secs = Object.values(S.times).reduce((a, b) => a + b, 0);
    const mis = [...new Set(C.tasks.flatMap(t => S.results[t.id] ? S.results[t.id].mis : []))];
    return `<div class="desk no-ev"><section class="panel"><div class="kicker">${L("Results · learner")} ${esc(S.code || "—")}</div>
      <h2>${L("Your assessment report")}</h2>
      <div class="final"><div class="stamp s3">${L(Game.rank(S.game.xp).title)}</div>
        <p><b>${S.game.xp} XP</b> · ${C.tasks.reduce((s, t) => s + Game.stars(S.results[t.id]), 0)} / ${C.tasks.length * 3} ${L("stars")} · ${L("best streak")} ${S.game.bestStreak}</p></div>
      <h3>🕵️ ${L("Mystery solved: who broke Flu Monday?")}</h3>
      <ol class="timeline">${window.TIMELINE.map(([d, x]) => `<li><b>${d}</b> ${x}</li>`).join("")}</ol>
      <p>${L("No single culprit. The warning signs were written down, and the process let each one pass.")}</p>
      <h3>${L("Badges")}</h3><div class="badges">${Object.entries(C.game.badges).map(([id, b]) => `<div class="badge ${S.game.badges.includes(id) ? "got" : ""}"><span>${b.icon}</span><b>${b.name}</b><small>${b.how}</small></div>`).join("")}</div>
      <div class="kpis"><div class="kpi"><b>${pre} / ${C.test.length}</b><span>${L("Pre-test")}</span></div>
        <div class="kpi"><b>${post} / ${C.test.length}</b><span>${L("Post-test")}</span></div>
        <div class="kpi"><b>${post - pre >= 0 ? "+" : ""}${post - pre}</b><span>${L("Learning gain")}</span></div>
        <div class="kpi"><b>${Math.round(total * 10) / 10} / ${max}</b><span>${L("Task points")}</span></div>
        <div class="kpi"><b>${Math.round(secs / 60)} ${L("min")}</b><span>${L("Total time")}</span></div>
        <div class="kpi"><b>⚖️ ${S.game.cred}%</b><span>${L("Credibility")}: ${esc(L(Game.credWord(S.game.cred)))}</span></div></div>
      <h3>${L("Your path vs the expert path")}</h3>
      <table class="res-table"><tr><th>${L("Task")}</th><th>${L("Points")}</th><th>${L("Time")}</th><th>${L("Misconceptions met")}</th></tr>
      ${C.tasks.map(t => { const r = S.results[t.id]; return `<tr><td><b>${t.id}</b> ${esc(t.title)}</td><td>${r ? r.score + " / " + r.max : "—"}</td><td>${Math.round((S.times[t.id] || 0) / 60 * 10) / 10} ${L("min")}</td><td>${r ? [...new Set(r.mis)].join(", ") || "—" : "—"}</td></tr>`; }).join("")}</table>
      ${mis.length ? `<h3>${L("Misconceptions to remember")}</h3>${mis.map(id => { const m = misById(id); return `<div class="mis"><div class="mh">${id}: "${esc(m.belief)}"</div>${esc(m.truth)}</div>`; }).join("")}` : `<p>${L("You avoided all built-in misconceptions. Well done!")}</p>`}
      <h3>${L("The final assessment result")}</h3>
      <p>${L("Pinecrest stays at <b>TMMi Level 2</b> (ML2 = L). Level 3 is <b>Partially Achieved</b> because TTP, NFT and PR are rated P. The recommended path: fix NFT risk analysis and peak-load testing, resolve review issues before Done, and measure training effectiveness.")}</p>
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button>
        <span><button class="btn ghost" id="btnJSON" type="button">${L("Export JSON")}</button> <button class="btn ghost" id="btnCSV" type="button">${L("Export CSV")}</button> <button class="btn" id="btnNew" type="button">${L("New learner")}</button></span></div>
      <p class="muted" style="font-size:13px">${L("Facilitator: Export downloads all sessions completed in this browser (anonymous codes only).")}</p>
    </section></div>`;
  }

  /* ---------- instructor view ---------- */
  function screenInstructor() {
    const al = C.learningOutcomes.map(lo => {
      const tasks = C.tasks.filter(t => t.outcomes.includes(lo.id));
      const mis = C.misconceptions.filter(m => tasks.some(t => m.task.includes(t.id)));
      const qs = C.test.filter(q => q.lo === lo.id);
      const tm = tasks.map(t => `${t.tmmi.pa} (p.${t.tmmi.pages})`);
      return `<tr><td><b>${lo.id}</b> ${esc(lo.text)}</td><td>${esc([...new Set(tm)].join("; "))}</td><td>${tasks.map(t => t.id).join(", ") || "<b style='color:var(--bad)'>MISSING</b>"}</td><td>${mis.map(m => m.id).join(", ") || "—"} + per-task "why"</td><td>${qs.map(q => q.id).join(", ") || "<b style='color:var(--bad)'>MISSING</b>"}</td></tr>`;
    }).join("");
    return `<div class="desk no-ev"><section class="panel"><div class="kicker">${L("Instructor view")}</div><h2>${L("Answer key and navigation")}</h2>
      <p>${L("Jump to any screen:")}</p><p>${FLOW.map((f, i) => `<button class="btn ghost" style="margin:2px;padding:6px 10px" data-jump="${i}" type="button">${f}</button>`).join("")}</p>
      <h3>${L("Alignment table (generated from content)")}</h3>
      <table class="res-table"><tr><th>${L("Learning outcome")}</th><th>${L("TMMi / TAMAR basis")}</th><th>${L("Task")}</th><th>${L("Feedback &amp; misconception")}</th><th>${L("Test question")}</th></tr>${al}</table>
      <h3>${L("Expert answers")}</h3>
      ${C.tasks.map(t => `<div class="tq"><b>${t.id} — ${esc(t.title)}</b> <span class="muted">(${esc(t.owner)})</span><div class="muted" style="font-size:13px">${L("Sources:")} ${t.refs.map(esc).join(" · ")}</div><ul>${t.parts.map(p => `<li>${esc(p.label || p.prompt)}: <b>${p.type === "match" ? esc(Object.entries(p.correct).map(([k, v]) => k + "→" + v).join(", ")) : esc(expertText(p))}</b> — ${esc(p.explain)}</li>`).join("")}</ul></div>`).join("")}
      <h3>${L("Test answer key")}</h3><ol>${C.test.map(q => `<li>${esc(q.q)} → <b>${esc(q.options[q.a])}</b> <span class="muted">[${q.lo}; ${q.ref}]</span></li>`).join("")}</ol>
      <div class="actions"><button class="btn" id="btnCloseInstr" type="button">${L("Close instructor view")}</button>
        <span><button class="btn ghost" id="btnJSON" type="button">${L("Export all sessions (JSON)")}</button> <button class="btn ghost" id="btnCSV" type="button">${L("Export all sessions (CSV)")}</button></span></div>
    </section></div>`;
  }

  /* ---------- export ---------- */
  function snapshot() {
    return { code: S.code, startedAt: S.startedAt, finishedAt: S.finishedAt, pre: testScore("pre"), post: testScore("post"),
      preAnswers: S.pre, postAnswers: S.post, times: S.times,
      game: { xp: S.game.xp, bestStreak: S.game.bestStreak, badges: S.game.badges, hinted: Object.keys(S.game.hinted) },
      tasks: C.tasks.map(t => ({ id: t.id, score: S.results[t.id] ? S.results[t.id].score : null, max: S.results[t.id] ? S.results[t.id].max : null,
        misconceptions: S.results[t.id] ? [...new Set(S.results[t.id].mis)] : [], answers: S.answers[t.id] || {} })) };
  }
  function allSessions() {
    const list = store.get(SESS_KEY) || [];
    if (S.code && !list.some(x => x.code === S.code && x.startedAt === S.startedAt)) list.push(snapshot());
    return list;
  }
  function download(name, text, type) {
    try {
      const blob = new Blob([text], { type }), url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
    } catch (e) { /* some viewers block downloads */ }
    /* Fallback that always works: show the data with a Copy button */
    $("#modalBody").innerHTML = `<div class="kicker">Export</div><h2>${esc(name)}</h2>
      <p>${L("If the file did not download (some viewers block downloads), copy the text below and paste it into a file or a spreadsheet.")}</p>
      <textarea id="expText" readonly style="width:100%;height:260px;font:13px/1.4 monospace;border:2px solid var(--line);border-radius:8px;padding:8px">${esc(text)}</textarea>
      <div class="actions"><span id="copyMsg" class="muted"></span><span><button class="btn ghost" id="btnCopy" type="button">${L("Copy")}</button> <button class="btn" id="btnCloseModal" type="button">${L("Close")}</button></span></div>`;
    modal.classList.remove("hidden");
    $("#btnCloseModal").addEventListener("click", () => modal.classList.add("hidden"));
    $("#btnCopy").addEventListener("click", () => {
      const ta = $("#expText"); ta.select();
      const ok = () => { $("#copyMsg").textContent = L("Copied ✓"); };
      try { navigator.clipboard.writeText(text).then(ok, () => { try { document.execCommand("copy"); ok(); } catch (e) { $("#copyMsg").textContent = L("Select the text and press Ctrl+C"); } }); }
      catch (e) { try { document.execCommand("copy"); ok(); } catch (e2) { $("#copyMsg").textContent = L("Select the text and press Ctrl+C"); } }
    });
  }
  function exportJSON() { download("assessors-desk-results.json", JSON.stringify(allSessions(), null, 2), "application/json"); }
  function exportCSV() {
    const rows = allSessions();
    const head = ["code", "pre", "post", "gain", "total_minutes"].concat(C.tasks.map(t => t.id + "_score"), C.tasks.map(t => t.id + "_min"), C.tasks.map(t => t.id + "_misconceptions"), C.test.map(q => "pre_" + q.id), C.test.map(q => "post_" + q.id));
    const lines = [head.join(",")].concat(rows.map(r => {
      const tmin = Math.round(Object.values(r.times || {}).reduce((a, b) => a + b, 0) / 6) / 10;
      const cells = [r.code, r.pre, r.post, r.post - r.pre, tmin]
        .concat(r.tasks.map(t => t.score), C.tasks.map(t => Math.round(((r.times || {})[t.id] || 0) / 6) / 10), r.tasks.map(t => t.misconceptions.join(" ")),
          C.test.map(q => r.preAnswers[q.id] === q.a ? 1 : 0), C.test.map(q => r.postAnswers[q.id] === q.a ? 1 : 0));
      return cells.map(c => `"${String(c == null ? "" : c).replace(/"/g, '""')}"`).join(",");
    }));
    download("assessors-desk-results.csv", lines.join("\n"), "text/csv");
  }

  /* ---------- render ---------- */
  function render() {
    progress(); hud(); caseMap();
    timelineToast();
    const app = $("#app");
    const screen = instructor ? "instructor" : FLOW[S.step];
    app.classList.remove("enter");
    if (screen !== lastScreen) { void app.offsetWidth; app.classList.add("enter"); lastScreen = screen; if (screen === "results") Game.confetti();
      const kase = window.CASES[screen];
      if (kase && !S.results[screen]) window.Art.caseCard(screen.slice(1), kase.title, kase.place); }
    if (instructor) { app.innerHTML = screenInstructor(); bindInstructor(app); return; }
    const id = FLOW[S.step];
    if (id === "start") app.innerHTML = screenStart();
    else if (id === "pre" || id === "post") app.innerHTML = screenTest(id);
    else if (id === "training") app.innerHTML = Story.training(S);
    else if (id.startsWith("room")) app.innerHTML = screenRoom(id);
    else if (id === "results") app.innerHTML = screenResults();
    else app.innerHTML = screenTask(id);
    bind(app, id);
    objective();
  }

  /* ---------- objective bar: always say what to do next ---------- */
  function objective() {
    const el = $("#objective"), id = FLOW[S.step];
    let text = "";
    if (instructor) text = L("Instructor view. Close it to return to the case.");
    else if (id === "start") text = S.maxStep ? L("Press Continue the case to pick up where you left off.") : L("Type your learner code, then open the case.");
    else if (id === "pre" || id === "post") {
      const n = C.test.length, k = C.test.filter(q => S[id][q.id] !== undefined).length, done = id === "pre" ? S.preDone : S.postDone;
      text = done ? L("Check submitted. Press Continue.") : k < n ? L("Answer question {q}. {k} of {n} answered.", { q: qIndex + 1, k, n }) : L("All answered. Submit the check.");
    }
    else if (id === "training") text = Story.trainingObjective(S);
    else if (id.startsWith("room")) text = L("Read the messages, then enter the room.");
    else if (id === "results") text = L("Case closed. Read your report, export the results or start a new learner.");
    else {
      const t = taskById(id), ans = S.answers[id] || {};
      if (S.results[id]) text = L("Read Buse's feedback and compare it with yours, then press Next.");
      else if (Detective.active(S, t)) text = Detective.objective(S, t);
      else {
        const todo = t.parts.filter(p => !isAnswered(p, ans[p.id])).length, i = Math.min(partIndex, t.parts.length - 1);
        text = todo ? (id === "T8" ? L("Press a box on the wall chart and rate it. {n} still to rate.", { n: todo }) : `${L("Deduction {a} of {b}", { a: i + 1, b: t.parts.length })}: ${HOWTO[t.parts[i].type].replace(/<[^>]+>/g, "")} ${L(todo > 1 ? "{n} answers still needed" : "{n} answer still needed", { n: todo })}.`)
          : L("All answered. Press Stamp & close the case.");
      }
    }
    el.innerHTML = text ? `<span aria-hidden="true">👉</span> <b>${L("Next:")}</b> ${esc(text)}` : "";
    el.classList.toggle("hidden", !text || !S.startedAt);
  }

  /* ---------- timeline toast: a new piece of the Flu Monday story ---------- */
  function timelineToast() {
    if (!S.startedAt) return;
    const n = Story.timelineOpen(S);
    if (S.tlSeen == null) { S.tlSeen = n; return; }
    if (n > S.tlSeen) { S.tlSeen = n; save(); toast(L("🕰️ New piece of the Flu Monday timeline. Open your 🗂️ Casebook.")); }
  }
  function toast(text) {
    const el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); el.textContent = text;
    document.body.appendChild(el); setTimeout(() => el.remove(), 4200);
  }
  function bind(app, id) {
    const back = $("#btnBack"); if (back) back.addEventListener("click", () => go(S.step - 1));
    const next = $("#btnNext"); if (next) next.addEventListener("click", () => go(S.step + 1));
    if (id === "start") {
      $("#btnStart").addEventListener("click", () => {
        S.code = $("#code").value.trim().slice(0, 20) || "anon";
        if (!S.startedAt) S.startedAt = new Date().toISOString();
        go(S.maxStep > 0 ? S.maxStep : 1);
      });
      const r = $("#btnReset"); if (r) r.addEventListener("click", newLearner);
    } else if (id === "pre" || id === "post") {
      const show = i => { qIndex = Math.max(0, Math.min(C.test.length - 1, i)); render(); };
      app.querySelectorAll("input[type=radio]").forEach(i => i.addEventListener("change", () => {
        S[id][i.dataset.q] = Number(i.value); save(); Game.sound("tap"); render();
      }));
      // auto-advance on a pointer pick only, so arrow keys can still move between options
      app.querySelectorAll(".tq .opt").forEach(l => l.addEventListener("click", ev => {
        if (ev.target.tagName === "INPUT" && ev.detail > 0 && !ev.target.disabled) {
          const at = qIndex; setTimeout(() => { if (qIndex === at && FLOW[S.step] === id && at < C.test.length - 1) show(at + 1); }, 260);
        }
      }));
      app.querySelectorAll("[data-qi]").forEach(d => d.addEventListener("click", () => show(Number(d.dataset.qi))));
      $("#qPrev").addEventListener("click", () => show(qIndex - 1));
      $("#qNext").addEventListener("click", () => show(qIndex + 1));
      $("#btnTestDone").addEventListener("click", () => {
        if (id === "pre") S.preDone = true; else { S.postDone = true; S.finishedAt = new Date().toISOString(); archive(); }
        go(S.step + 1);
      });
    } else if (id === "training") {
      Story.bindTraining(app, S, { save, render, next: () => go(S.step + 1) });
    } else if (id === "results") {
      $("#btnJSON").addEventListener("click", exportJSON); $("#btnCSV").addEventListener("click", exportCSV);
      $("#btnNew").addEventListener("click", newLearner);
    } else if (taskById(id)) {
      const t = taskById(id);
      if (!S.results[id] && Detective.active(S, t)) { Detective.bind(app, S, t, { save, render }); return; }
      bindDrawer(app);
      drawMatch(app, t);
      if (!S.results[id]) {
        app.querySelectorAll("[data-pi]").forEach(b => b.addEventListener("click", () => { partIndex = Number(b.dataset.pi); held = null; render(); }));
        const np = $("#btnPart");
        if (np) np.addEventListener("click", () => { partIndex++; held = null; Game.sound("paper"); render(); });
        bindParts(app, t); updateSubmit(t);
        const hint = $("#btnHint");
        if (hint) hint.addEventListener("click", () => {
          if (!S.game.hintsLeft) return;
          S.game.hintsLeft--; S.game.hinted[id] = true; save(); Game.sound("paper"); render();
        });
        const sb = $("#btnSubmit");
        if (sb) sb.addEventListener("click", () => {
          const ans = S.answers[id] || {}, parts = {}; let score = 0, max = 0, mis = [];
          t.parts.forEach(p => { const r = scorePart(p, ans[p.id]); parts[p.id] = r; score += r.score; max += r.max; mis = mis.concat(r.mis); });
          S.results[id] = { score: Math.round(score * 10) / 10, max, parts, mis, at: new Date().toISOString() };
          const a = Game.award(S, t);
          held = null; save(); render(); showVerdict(t, a);
        });
      }
    }
  }
  /* Red string for every tie on a matching board. After the task is closed, right ties turn green and wrong ones grey. */
  function drawMatch(root, t) {
    const boards = [...root.querySelectorAll(".match-board")]; if (!boards.length) { Board.onResize(null); return; }
    const draw = animate => boards.forEach(b => {
      const p = t.parts.find(p => p.id === b.dataset.board), m = (S.answers[t.id] || {})[p.id] || {}, done = !!S.results[t.id];
      Board.yarn(b.querySelector(".yarn"), Object.entries(m).map(([item, target]) => ({
        from: b.querySelector(`[data-item="${item}"]`), to: b.querySelector(`[data-target="${target}"]`),
        cls: done ? (p.correct[item] === target ? "ok" : "bad") : "red", fresh: animate && item === tied, label: done && p.correct[item] !== target ? "✗" : "" })));
    });
    draw(true); tied = null;
    Board.onResize(() => draw(false));
  }
  function archive() {
    const list = store.get(SESS_KEY) || [];
    const snap = snapshot(); const i = list.findIndex(x => x.code === snap.code && x.startedAt === snap.startedAt);
    if (i >= 0) list[i] = snap; else list.push(snap);
    store.set(SESS_KEY, list);
  }
  function newLearner() { trackTime(); if (S.postDone) archive(); S = fresh(); qIndex = 0; partIndex = 0; held = null; Detective.reset(); Story.reset(); save(); enterTime = Date.now(); render(); window.scrollTo(0, 0); }
  function bindInstructor(app) {
    app.querySelectorAll("[data-jump]").forEach(b => b.addEventListener("click", () => { instructor = false; const n = Number(b.dataset.jump); if (n > S.maxStep) S.maxStep = n; go(n); }));
    $("#btnCloseInstr").addEventListener("click", () => { instructor = false; render(); });
    $("#btnJSON").addEventListener("click", exportJSON); $("#btnCSV").addEventListener("click", exportCSV);
  }

  /* ---------- global UI ---------- */
  $("#btnRestart").addEventListener("click", () => {
    $("#modalBody").innerHTML = `<h2>${L("Start over?")}</h2><p>${L("Your clues, answers, XP and test answers for this run will be cleared. Your notes stay.")}</p>
      <div class="actions"><button class="btn ghost" id="btnCloseModal" type="button">${L("Cancel")}</button><button class="btn" id="btnConfirmRestart" type="button">${L("Yes, start over")}</button></div>`;
    modal.classList.remove("hidden"); $("#btnCloseModal").focus();
    $("#btnCloseModal").addEventListener("click", () => modal.classList.add("hidden"));
    $("#btnConfirmRestart").addEventListener("click", () => { modal.classList.add("hidden"); instructor = false; newLearner(); });
  });
  $("#btnSound").addEventListener("click", () => { Game.toggleSound(); hud(); Game.sound("tap"); });
  $("#btnCase").addEventListener("click", () => {
    S.cbSeen = Story.count(S); save(); hud();
    $("#modalBody").innerHTML = `${Story.casebook(S, S.maxStep >= FLOW.indexOf("room3"))}<div class="actions"><span></span><button class="btn" id="btnCloseModal" type="button">${L("Close")}</button></div>`;
    modal.classList.remove("hidden"); $("#btnCloseModal").focus();
    $("#btnCloseModal").addEventListener("click", () => modal.classList.add("hidden"));
    Game.sound("paper");
  });
  $("#btnGuide").addEventListener("click", () => {
    $("#modalBody").innerHTML = `<div class="kicker">${L("Field Guide")}</div><h2>${L("TMMi reference card")}</h2>${C.fieldGuide}<div class="actions"><span></span><button class="btn" id="btnCloseModal" type="button">${L("Close")}</button></div>`;
    modal.classList.remove("hidden"); $("#btnCloseModal").focus();
    $("#btnCloseModal").addEventListener("click", () => modal.classList.add("hidden"));
  });
  modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") modal.classList.add("hidden"); });
  $("#btnInstr").addEventListener("click", () => { $("#pinBox").classList.toggle("hidden"); $("#pinInput").focus(); });
  const openInstr = () => { if ($("#pinInput").value === C.meta.instructorPin) { instructor = true; S.instructorUsed = true; save(); $("#pinInput").value = ""; $("#pinBox").classList.add("hidden"); render(); window.scrollTo(0, 0); } else { $("#pinInput").value = ""; $("#pinInput").placeholder = L("wrong PIN"); } };
  $("#pinGo").addEventListener("click", openInstr);
  $("#pinInput").addEventListener("keydown", e => { if (e.key === "Enter") openInstr(); });
  window.addEventListener("beforeunload", () => { trackTime(); save(); });

  /* ---------- language switch: reloads the page in the other language; progress is kept ---------- */
  const other = window.I18N.lang === "tr" ? "en" : "tr";
  $("#btnLang").innerHTML = `🌐 <b>${other.toUpperCase()}</b>`;
  $("#btnLang").title = other === "tr" ? "Türkçeye geç" : "Switch to English";
  $("#btnLang").setAttribute("aria-label", $("#btnLang").title);
  $("#btnLang").addEventListener("click", () => { trackTime(); save(); window.I18N.setLang(other); });

  /* ---------- notepad: free notes, saved as you type, kept across "Start over" ---------- */
  const NOTES_KEY = "assessorsDesk_notes";
  const np = $("#notepad"), npText = $("#npText"), npSaved = $("#npSaved");
  npText.value = store.get(NOTES_KEY) || "";
  npText.placeholder = L("Write anything you want to remember: suspects, clues, ratings, questions for later…");
  let npTimer = 0;
  const npSave = () => { store.set(NOTES_KEY, npText.value); npSaved.textContent = L("Saved") + " ✓"; };
  const npOpen = open => {
    np.classList.toggle("hidden", !open); $("#btnNotes").setAttribute("aria-expanded", open);
    $("#btnNotes").classList.toggle("on", open); document.body.classList.toggle("np-open", open);
    if (open) { npSaved.textContent = ""; npText.focus({ preventScroll: true }); Game.sound("paper"); }
  };
  $("#btnNotes").addEventListener("click", () => npOpen(np.classList.contains("hidden")));
  $("#npClose").addEventListener("click", () => { npOpen(false); $("#btnNotes").focus(); });
  npText.addEventListener("input", () => { npSaved.textContent = L("Saving…"); clearTimeout(npTimer); npTimer = setTimeout(npSave, 400); });
  npText.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); npOpen(false); $("#btnNotes").focus(); } });
  $("#npStamp").addEventListener("click", () => {
    const where = $("#progText").textContent, id = FLOW[S.step], kase = window.CASES[id];
    const line = `— ${where}${kase ? " · " + kase.title : ""} —\n`;
    npText.value = (npText.value && !npText.value.endsWith("\n") ? npText.value + "\n" : npText.value) + line;
    npSave(); npText.focus(); npText.selectionStart = npText.selectionEnd = npText.value.length; npText.scrollTop = npText.scrollHeight;
  });
  $("#npClear").addEventListener("click", () => { if (!npText.value || window.confirm(L("Clear all your notes?"))) { npText.value = ""; npSave(); npText.focus(); } });

  render();
})();
