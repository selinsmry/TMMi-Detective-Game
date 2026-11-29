/* The Assessor's Desk — investigation: search the desk, pin clues, confront a suspect. */
(function () {
  "use strict";
  const C = window.CONTENT, CASES = window.CASES, Game = window.Game;
  const CLUE_XP = 10, TORCH_XP = 0;
  const evById = id => C.evidence.find(e => e.id === id);
  let open = null, say = "", torch = null, view = null, chosen = [], heard = null;   // view state only, not saved

  const caseOf = t => CASES[t.id];
  function state(S, id) {
    S.inv = S.inv || {};
    const st = S.inv[id] = S.inv[id] || { found: [], torched: [], tries: 0, confronted: false, ready: false };
    if (CASES[id]) st.found = st.found.filter(f => CASES[id].clues.some(k => k.id === f));   // ignore clues from older versions
    return st;
  }
  function phase(S, t) {
    const c = caseOf(t); if (!c || S.results[t.id]) return "deduce";
    const st = state(S, t.id);
    if (!st.ready) return "search";
    if (c.confront && !st.confronted) return "confront";
    return "deduce";
  }
  function reset() { open = null; say = ""; torch = null; view = null; chosen = []; heard = null; }
  const clueXP = (S, id) => {
    const st = (S.inv || {})[id]; if (!st) return 0;
    return Math.max(0, st.found.filter(c => !st.torched.includes(c)).length * CLUE_XP + st.torched.length * TORCH_XP - (st.misses || 0) * 5);
  };

  /* ---------- notebook ---------- */
  function notebook(S, t, pick) {
    const c = caseOf(t); if (!c) return "";
    const st = state(S, t.id), tag = k => c.type === "interview" ? "" : k.ev;   // spoken answers have no document tag
    return `<div class="notebook"><h4>🗒️ ${st.found.length < c.clues.length ? "Find the answers" : "Your notebook"} <span>${st.found.length}/${c.clues.length}</span></h4>${c.clues.map(k => st.found.includes(k.id)
      ? (pick ? `<button type="button" class="note pick" data-present="${k.id}"><b>${tag(k)}</b> ${k.note}</button>` : `<div class="note"><b>${tag(k)}</b> ${k.note}</div>`)
      : `<div class="note blank">❓ ${k.ask} <em>${tag(k)}</em></div>`).join("")}</div>`;
  }

  /* ---------- evidence with searchable lines ---------- */
  function searchable(e) {
    const box = document.createElement("div");
    box.innerHTML = e.body;
    const lines = [...box.querySelectorAll("li, p, tr, .slide-b")].filter(n => !n.querySelector("th"));
    lines.forEach((n, i) => { n.classList.add("line"); n.setAttribute("tabindex", "0"); n.dataset.line = i; });
    return { box, lines };
  }
  const lineOf = (lines, k) => lines.findIndex(n => n.textContent.includes(k.find));
  function docView(S, t) {
    if (!open) return `<div class="doc empty"><span>🔍</span><p>Pick an item on the desk to read it.</p></div>`;
    const e = evById(open), c = caseOf(t), st = state(S, t.id), { box, lines } = searchable(e);
    c.clues.filter(k => k.ev === open).forEach(k => {
      const n = lines[lineOf(lines, k)]; if (!n) return;
      if (st.found.includes(k.id)) n.classList.add("found");
      else if (torch === k.id) n.classList.add("torch");
    });
    return `<div class="doc"><div class="doc-h"><span class="ev-type">${e.type} · ${e.id}</span><b>${e.title}</b></div><div class="doc-body">${box.innerHTML}</div></div>`;
  }

  function header(t) {
    const c = caseOf(t);
    return `<div class="kicker">Case ${t.id.slice(1)} · ${c.place}</div><h2>${c.title}</h2>`;
  }

  function searchScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), all = st.found.length === c.clues.length;
    return `<div class="panel scene room${t.room}">${header(t)}
      <div class="brief"><b>🎯 Your mission:</b> ${c.goal}<br><span class="muted">Open an item on the desk and click the line that answers a question below. The tag (E1, E2…) shows where to look.</span></div>
      <div class="table">${t.evidence.map(id => {
        const e = evById(id), mine = c.clues.filter(k => k.ev === id), got = mine.filter(k => st.found.includes(k.id)).length;
        return `<button type="button" class="object ${open === id ? "on" : ""} ${mine.length && got === mine.length ? "cleared" : ""}" data-open="${id}">
          <span>${window.Art.icon(e.type)}</span><small>${id} · ${e.type}</small><b>${e.title}</b>${mine.length ? `<em>${got}/${mine.length} found</em>` : ""}</button>`;
      }).join("")}</div>
      <div class="workbench">
        ${docView(S, t)}
        <div class="aside">${notebook(S, t)}
          <p class="say" role="status">${say}</p>
          ${all ? "" : `<button type="button" class="btn ghost" id="btnTorch">🔦 Stuck? Use the torch (no XP for that clue)</button>`}</div>
      </div>
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← Back</button>
        ${S.instructorUsed && !all ? `<button class="btn ghost" id="btnSkip" type="button">Skip search (instructor)</button>` : ""}
        <button class="btn big" id="btnProceed" type="button" ${all ? "" : "disabled"}>${c.confront ? "Confront the suspect" : "Make your deductions"} →</button></div></div>`;
  }

  function confrontScreen(S, t) {
    const c = caseOf(t), f = c.confront, st = state(S, t.id), won = view === "won";
    return `<div class="panel scene room${t.room}">${header(t)}
      <div class="suspect ${view === "wrong" ? "shake" : ""}"><div class="face">${window.Art.portrait(f.face)}</div>
        <div class="bubble"><b>${f.who}</b><p>${won ? f.win : `"${f.claim}"`}</p></div></div>
      ${won ? `<div class="gotcha"><div class="stamp s0">Contradiction!</div></div>
        <div class="actions"><span></span><button class="btn big" id="btnDeduce" type="button">Make your deductions →</button></div>`
      : `<p><b>One clue in your notebook breaks that claim.</b> Present it.</p>
        <p class="say" role="status">${view === "wrong" ? "\"And what does that prove?\" Try another clue." : ""}</p>
        ${notebook(S, t, true)}
        <div class="actions"><button class="btn ghost" id="btnSearchAgain" type="button">← Back</button><span class="muted">Wrong tries: ${st.tries}</span></div>`}</div>`;
  }

  /* ---------- room 2: rebuild the chain of events ---------- */
  const proceed = (S, t, ready) => `<div class="actions"><button class="btn ghost" id="btnBack" type="button">← Back</button>
      ${S.instructorUsed && !ready ? `<button class="btn ghost" id="btnSkip" type="button">Skip (instructor)</button>` : ""}
      <button class="btn big" id="btnProceed" type="button" ${ready ? "" : "disabled"}>${caseOf(t).confront ? "Confront the suspect" : "Make your deductions"} →</button></div>`;
  const mission = (t, how) => `<div class="brief"><b>🎯 Your mission:</b> ${caseOf(t).goal}<br><span class="muted">${how}</span></div>`;

  function timelineScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), solved = st.found.length === c.clues.length;
    const placed = solved ? c.chain.map((_, i) => i) : chosen;
    return `<div class="panel scene room${t.room}">${header(t)}
      ${mission(t, "Tap the events in the order they happened. Tap a placed event to take it back. The evidence below can help.")}
      <ol class="chain">${c.chain.map((_, i) => placed[i] === undefined ? `<li class="slot">?</li>`
        : `<li><button type="button" data-unplace="${i}" ${solved ? "disabled" : ""}>${c.chain[placed[i]]}</button></li>`).join("")}</ol>
      ${solved ? "" : `<div class="events">${c.shuffle.filter(i => !chosen.includes(i)).map(i => `<button type="button" data-event="${i}">${c.chain[i]}</button>`).join("")}</div>`}
      <p class="say" role="status">${say}</p>
      <details class="files"><summary>📁 Open the evidence</summary>${t.evidence.map(id => { const e = evById(id); return `<div class="doc"><div class="doc-h"><span class="ev-type">${e.type} · ${id}</span><b>${e.title}</b></div>${e.body}</div>`; }).join("")}</details>
      ${proceed(S, t, solved)}</div>`;
  }

  /* ---------- room 2: question the witnesses ---------- */
  function interviewScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), all = st.found.length === c.clues.length;
    st.asked = st.asked || [];
    return `<div class="panel scene room${t.room}">${header(t)}
      ${mission(t, "Pick a question. Useful answers go into your notebook. A question that leads nowhere costs 5 XP.")}
      <div class="witnesses">${c.witnesses.map((w, i) => `<div class="witness ${heard && heard[0] === i ? "talking" : ""}">
        <div class="face">${window.Art.portrait(w.face)}</div><b>${w.who}</b>
        ${heard && heard[0] === i ? `<p class="answer">"${w.qs[heard[1]].a}"</p>` : ""}
        ${w.qs.map((q, j) => `<button type="button" class="${st.asked.includes(i + "." + j) ? "asked" : ""}" data-ask="${i}.${j}">${q.q}</button>`).join("")}</div>`).join("")}</div>
      <p class="say" role="status">${say}</p>
      ${notebook(S, t)}
      ${proceed(S, t, all)}</div>`;
  }

  function render(S, t) {
    if (view === "won" || phase(S, t) === "confront") return confrontScreen(S, t);
    const type = caseOf(t).type;
    return type === "timeline" ? timelineScreen(S, t) : type === "interview" ? interviewScreen(S, t) : searchScreen(S, t);
  }
  const active = (S, t) => view === "won" || phase(S, t) !== "deduce";

  function bind(root, S, t, api) {
    const c = caseOf(t), st = state(S, t.id), on = (sel, fn) => root.querySelectorAll(sel).forEach(n => n.addEventListener("click", () => fn(n)));
    const redraw = () => {
      const f = document.activeElement, key = f && ["data-open", "data-line", "data-present", "data-ask", "data-event"].find(k => f.hasAttribute(k));
      const sel = key && `[${key}="${f.getAttribute(key)}"]`;
      api.save(); api.render();
      const n = sel && root.querySelector(sel); if (n) n.focus({ preventScroll: true });
    };
    on("[data-open]", b => {
      open = b.dataset.open; say = ""; S.seen[open] = true; Game.sound("paper"); redraw();
      const d = root.querySelector(".doc"); if (d && d.getBoundingClientRect().top > innerHeight * .6) d.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const inspect = n => {
      const { lines } = searchable(evById(open)), i = Number(n.dataset.line);
      const k = c.clues.find(k => k.ev === open && lineOf(lines, k) === i);
      if (k && !st.found.includes(k.id)) {
        st.found.push(k.id); if (torch === k.id) { st.torched.push(k.id); torch = null; }
        say = `📌 Clue pinned: ${k.note}`; Game.sound(st.found.length === c.clues.length ? "good" : "stamp");
      } else { say = k ? "Already in your notebook." : "That line does not answer any of your questions."; Game.sound("tap"); }
      redraw();
    };
    on(".doc .line", inspect);
    root.querySelectorAll(".doc .line").forEach(n => n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inspect(n); } }));
    on("#btnTorch", () => {
      const k = c.clues.find(k => !st.found.includes(k.id)); if (!k) return;
      torch = k.id; open = k.ev; S.seen[open] = true; say = "🔦 The torch picks out a line."; redraw();
    });
    on("[data-event]", b => {
      chosen.push(Number(b.dataset.event)); say = ""; Game.sound("paper");
      if (chosen.length === c.chain.length) {
        const right = chosen.findIndex((v, i) => v !== i);
        if (right < 0) { st.found = c.clues.map(k => k.id); say = "📌 That is the chain. Three clues pinned to your notebook."; Game.sound("good"); }
        else { st.misses = (st.misses || 0) + 1; chosen = chosen.slice(0, right); say = right ? `The first ${right} fit. Something goes wrong after that.` : "The start is wrong. What was decided first, long before the outage?"; Game.sound("bad"); }
      }
      redraw();
    });
    on("[data-unplace]", b => { chosen.splice(Number(b.dataset.unplace), 1); say = ""; Game.sound("tap"); redraw(); });
    on("[data-ask]", b => {
      const key = b.dataset.ask, [i, j] = key.split(".").map(Number), q = c.witnesses[i].qs[j], fresh = !(st.asked = st.asked || []).includes(key);
      heard = [i, j]; if (fresh) st.asked.push(key);
      if (q.clue && !st.found.includes(q.clue)) { st.found.push(q.clue); say = "📌 Pinned to your notebook."; Game.sound("stamp"); }
      else { if (fresh && !q.clue) st.misses = (st.misses || 0) + 1; say = q.clue ? "Already in your notebook." : "Interesting, but it does not help the case."; Game.sound("tap"); }
      redraw();
    });
    on("#btnProceed", () => { st.ready = true; say = ""; api.save(); api.render(); window.scrollTo(0, 0); });
    on("#btnSkip", () => { st.ready = true; st.confronted = true; api.save(); api.render(); });
    on("[data-present]", b => {
      if (c.confront.answer.includes(b.dataset.present)) { st.confronted = true; view = "won"; Game.sound("stamp"); Game.confetti(); }
      else { st.tries++; view = "wrong"; Game.sound("bad"); }
      redraw(); if (view === "wrong") view = null;
    });
    on("#btnSearchAgain", () => { st.ready = false; view = null; redraw(); });
    on("#btnDeduce", () => { view = null; api.save(); api.render(); window.scrollTo(0, 0); });
  }

  window.Detective = { state, phase, active, render, bind, reset, notebook, clueXP };
})();
