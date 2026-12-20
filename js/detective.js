/* The Assessor's Desk — investigation: search a cork board of pinned papers, pin clues, confront a suspect,
   rebuild a timeline, question witnesses and object in the board hearing. UI text goes through L() (js/i18n.js). */
(function () {
  "use strict";
  const C = window.CONTENT, CASES = window.CASES, Game = window.Game, Board = window.Board, L = window.L;
  const CLUE_XP = 10, TORCH_XP = 0;
  const evById = id => C.evidence.find(e => e.id === id);
  let open = null, say = "", sayGood = false, torch = null, view = null, chosen = [], heard = null;   // view state only, not saved
  let hLine = null, hMode = null;                                                   // hearing: selected line, "press" or "present"
  let fresh = [], snapped = null;                                                   // strings to animate on the next draw
  const CRED_WIN = 8, CRED_WRONG = -8, CRED_MISS = -3;
  /* Paper look for each evidence type (the type stays in English in the data; L() translates the label). */
  const KIND = { Document: "p-memo", Email: "p-email", "Interview note": "p-lined", Record: "p-record", Slide: "p-slide", Metric: "p-record", "Incident report": "p-memo", "Fact sheet": "p-record" };

  const caseOf = t => CASES[t.id];
  function state(S, id) {
    S.inv = S.inv || {};
    const st = S.inv[id] = S.inv[id] || { found: [], torched: [], tries: 0, confronted: false, ready: false };
    if (CASES[id] && CASES[id].clues) st.found = st.found.filter(f => CASES[id].clues.some(k => k.id === f));   // ignore clues from older versions
    return st;
  }
  function phase(S, t) {
    const c = caseOf(t); if (!c || S.results[t.id]) return "deduce";
    const st = state(S, t.id);
    if (c.type === "hearing") return st.confronted ? "deduce" : "hearing";
    if (!st.ready) return "search";
    if (c.confront && !st.confronted) return "confront";
    return "deduce";
  }
  function reset() { open = null; say = ""; sayGood = false; torch = null; view = null; chosen = []; heard = null; hLine = null; hMode = null; fresh = []; snapped = null; }
  const clueXP = (S, id) => {
    const st = (S.inv || {})[id]; if (!st) return 0;
    return Math.max(0, st.found.filter(c => !st.torched.includes(c)).length * CLUE_XP + st.torched.length * TORCH_XP - (st.misses || 0) * 5);
  };
  const who1 = s => s.split(",")[0];

  /* ---------- notebook (interviews and the deduction side panel) ---------- */
  function notebook(S, t, pick) {
    const c = caseOf(t); if (!c || !c.clues || !c.clues.length) return "";
    const st = state(S, t.id), tag = k => c.type === "interview" ? "" : k.ev;   // spoken answers have no document tag
    return `<div class="notebook"><h4>🗒️ ${st.found.length < c.clues.length ? L("Find the answers") : L("Your notebook")} <span>${st.found.length}/${c.clues.length}</span></h4>${c.clues.map(k => st.found.includes(k.id)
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
  const plain = html => { const d = document.createElement("div"); d.innerHTML = html.replace(/<br\s*\/?>/g, " · ").replace(/<\/(p|li|tr|td|th)>/g, " "); return d.textContent.replace(/\s+/g, " ").trim(); };

  function header(t) {
    const c = caseOf(t);
    return `<div class="kicker">${L("Case")} ${t.id.slice(1)} · ${c.place}</div><h2>${c.title}</h2>`;
  }
  const mission = (t, how) => `<div class="brief"><b>🎯 ${L("Your mission:")}</b> ${caseOf(t).goal}<br><span class="muted">${how}</span></div>`;

  /* ---------- the cork board pieces ---------- */
  function paper(e, i, c, st, S) {
    const mine = c.clues.filter(k => k.ev === e.id), got = mine.filter(k => st.found.includes(k.id)).length, seen = !!S.seen[e.id];
    return `<button type="button" class="pinned paper ${KIND[e.type] || "p-memo"} ${mine.length && got === mine.length ? "cleared" : ""}" data-open="${e.id}" style="--r:${Board.tilt(e.id)}deg">
      ${Board.pin(i)}<span class="kind"><span>${L(e.type)}</span><span>${e.id}</span></span>
      <b class="ptitle">${e.title}</b><span class="peek">${plain(e.body).slice(0, 150)}…</span>
      <span class="pfoot"><span class="open-me">${seen ? L("Read again") : L("Read it")} →</span>${mine.length ? `<span class="found">${got}/${mine.length} ${L("found")}</span>` : ""}</span></button>`;
  }
  function sticky(k, c, st, pick) {
    const tag = c.type === "interview" ? "" : k.ev;
    return st.found.includes(k.id)
      ? `<${pick ? "button type=\"button\" data-present=\"" + k.id + "\"" : "div"} class="pinned sticky ${pick ? "pick" : ""}" data-note="${k.id}" style="--r:${Board.tilt(k.id, 3)}deg">${Board.pin(4, "#5b4a87")}<small>${tag ? tag + " · " : ""}${L("clue")}</small>${k.note}</${pick ? "button" : "div"}>`
      : `<div class="pinned sticky blank" data-note="${k.id}">${tag ? `<small>${tag}</small>` : ""}❓ ${k.ask}</div>`;
  }
  function polaroid(f, won) {
    return `<figure class="pinned polaroid ${view === "wrong" ? "shake" : ""}" id="suspect" style="--r:-2.5deg">${Board.pin(3, "#e9b04f")}
      <div class="photo">${window.Art.portrait(f.face)}</div><figcaption>${who1(f.who)}<small>${f.who.split(",").slice(1).join(",").trim()}</small></figcaption>
      ${won ? `<div class="stamp-on">${L("Contradiction!")}</div>` : ""}</figure>
      <div class="pinned speech" style="--r:1.5deg">${Board.pin(1)}<p>"${won ? f.win : f.claim}"</p></div>`;
  }

  /* ---------- reading view: a plain sheet over the board ---------- */
  function reader(S, t) {
    if (!open) return "";
    const e = evById(open), c = caseOf(t), st = state(S, t.id), { box, lines } = searchable(e);
    const mine = c.clues.filter(k => k.ev === open);
    mine.forEach(k => {
      const n = lines[lineOf(lines, k)]; if (!n) return;
      if (st.found.includes(k.id)) n.classList.add("found");
      else if (torch === k.id) n.classList.add("torch");
    });
    const qs = mine.length ? mine.map(k => `<li class="${st.found.includes(k.id) ? "done" : ""}">${st.found.includes(k.id) ? "✓" : "○"} ${k.ask}</li>`).join("") : `<li>${L("Nothing to find on this paper.")}</li>`;
    return `<div class="reader" id="reader" role="dialog" aria-modal="true" aria-label="${e.title}"><div class="sheet">
      <div class="top"><div><div class="kind">${L(e.type)} · ${e.id}</div><h2>${e.title}</h2></div><button class="x" id="xReader" type="button" aria-label="${L("Close")}">✕</button></div>
      <ul class="qs">${qs}</ul><p class="say ${sayGood ? "good" : ""}" role="status">${say || (mine.length ? L("Click the line that answers a question.") : "")}</p>
      <hr><div class="doc-body">${box.innerHTML}</div>
      <button class="done-btn" id="btnDone" type="button">${L("Done")}</button></div></div>`;
  }

  function searchScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), all = st.found.length === c.clues.length;
    return `<div class="panel scene room${t.room}">${header(t)}
      ${mission(t, L("Click a pinned paper to read it, then click the line that answers a question. Each clue is pinned to the board as a note."))}
      <div class="cork"><svg class="yarn" aria-hidden="true"></svg>
        <div class="cork-grid ${c.confront ? "with-side" : ""}">
          <div class="papers">${t.evidence.map((id, i) => paper(evById(id), i, c, st, S)).join("")}</div>
          ${c.confront ? `<div class="side-col">${polaroid(c.confront, false)}</div>` : ""}
          <div class="notes-row">${c.clues.map(k => sticky(k, c, st, false)).join("")}</div>
        </div></div>
      <p class="say" role="status">${open ? "" : say}</p>
      ${all ? "" : `<button type="button" class="btn ghost" id="btnTorch">🔦 ${L("Stuck? Use the torch (no XP for that clue)")}</button>`}
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button>
        ${S.instructorUsed && !all ? `<button class="btn ghost" id="btnSkip" type="button">${L("Skip search (instructor)")}</button>` : ""}
        <button class="btn big" id="btnProceed" type="button" ${all ? "" : "disabled"}>${c.confront ? L("Confront the suspect") : L("Make your deductions")} →</button></div>
      ${reader(S, t)}</div>`;
  }

  function confrontScreen(S, t) {
    const c = caseOf(t), f = c.confront, st = state(S, t.id), won = view === "won" || st.confronted;
    return `<div class="panel scene room${t.room}">${header(t)}
      <div class="brief"><b>💥 ${L("Break the story.")}</b> ${won ? L("The string shows your reasoning: the clue that breaks the claim.") : L("One note on the board breaks this claim. Click it to tie it to {who}.", { who: who1(f.who) })}</div>
      <div class="cork"><svg class="yarn" aria-hidden="true"></svg>
        <div class="cork-grid with-side">
          <div class="notes-row">${c.clues.map(k => sticky(k, c, st, !won)).join("")}</div>
          <div class="side-col">${polaroid(f, won)}</div>
        </div></div>
      <p class="say" role="status">${view === "wrong" ? L("\"And what does that prove?\" The string snaps. Try another note.") : ""}</p>
      ${won ? `<div class="actions"><span></span><button class="btn big" id="btnDeduce" type="button">${L("Make your deductions")} →</button></div>`
        : `<div class="actions"><button class="btn ghost" id="btnSearchAgain" type="button">← ${L("Back")}</button><span class="muted">${L("Wrong tries:")} ${st.tries}</span></div>`}</div>`;
  }

  /* ---------- room 2: rebuild the chain of events ---------- */
  const proceed = (S, t, ready) => `<div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button>
      ${S.instructorUsed && !ready ? `<button class="btn ghost" id="btnSkip" type="button">${L("Skip (instructor)")}</button>` : ""}
      <button class="btn big" id="btnProceed" type="button" ${ready ? "" : "disabled"}>${caseOf(t).confront ? L("Confront the suspect") : L("Make your deductions")} →</button></div>`;
  const files = (t, label) => `<details class="files"><summary>📁 ${label}</summary>${t.evidence.map(id => { const e = evById(id); return `<div class="doc"><div class="doc-h"><span class="ev-type">${L(e.type)} · ${id}</span><b>${e.title}</b></div>${e.body}</div>`; }).join("") || `<div class="doc">${t.brief}</div>`}</details>`;

  function timelineScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), solved = st.found.length === c.clues.length;
    const placed = solved ? c.chain.map((_, i) => i) : chosen;
    return `<div class="panel scene room${t.room}">${header(t)}
      ${mission(t, L("Tap the events in the order they happened. Tap a placed event to take it back. The evidence below can help."))}
      <ol class="chain">${c.chain.map((_, i) => placed[i] === undefined ? `<li class="slot">?</li>`
        : `<li><button type="button" data-unplace="${i}" ${solved ? "disabled" : ""}>${c.chain[placed[i]]}</button></li>`).join("")}</ol>
      ${solved ? "" : `<div class="events">${c.shuffle.filter(i => !chosen.includes(i)).map(i => `<button type="button" data-event="${i}">${c.chain[i]}</button>`).join("")}</div>`}
      <p class="say" role="status">${say}</p>
      ${files(t, L("Open the evidence"))}
      ${proceed(S, t, solved)}</div>`;
  }

  /* ---------- room 2: question the witnesses ---------- */
  function interviewScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), all = st.found.length === c.clues.length;
    st.asked = st.asked || [];
    return `<div class="panel scene room${t.room}">${header(t)}
      ${mission(t, L("Pick a question. Useful answers go into your notebook. A question that leads nowhere costs 5 XP."))}
      <div class="witnesses">${c.witnesses.map((w, i) => `<div class="witness ${heard && heard[0] === i ? "talking" : ""}">
        <div class="face">${window.Art.portrait(w.face)}</div><b>${w.who}</b>
        ${heard && heard[0] === i ? `<p class="answer">"${w.qs[heard[1]].a}"</p>` : ""}
        ${w.qs.map((q, j) => `<button type="button" class="${st.asked.includes(i + "." + j) ? "asked" : ""}" data-ask="${i}.${j}">${q.q}</button>`).join("")}</div>`).join("")}</div>
      <p class="say" role="status">${say}</p>
      ${notebook(S, t)}
      ${proceed(S, t, all)}</div>`;
  }

  /* ---------- room 3: the board hearing ---------- */
  /* Every clue found in Rooms 1–2, as "c:T2.waived" references the hearing accepts. */
  function foundClues(S) {
    return Object.keys(CASES).filter(id => CASES[id].clues).flatMap(id => {
      const st = (S.inv || {})[id]; if (!st) return [];
      return CASES[id].clues.filter(k => st.found.includes(k.id)).map(k => ({ ref: `c:${id}.${k.id}`, task: id, title: CASES[id].title, note: k.note }));
    });
  }
  function hearingScreen(S, t) {
    const c = caseOf(t), st = state(S, t.id), won = !!st.objection, w = c.witness;
    const line = hLine == null ? null : c.testimony[hLine];
    const bubble = won ? c.win : view === "wrong" ? L("And what does that prove?") : hMode === "press" && line && line.press ? line.press
      : line ? line.text : L("Go on, assessor. I am listening.");
    const clues = foundClues(S);
    return `<div class="panel scene room${t.room}">${header(t)}
      ${mission(t, L("Click a line of testimony. <b>Press</b> it to hear more, or <b>present</b> the rule or clue that proves it false. A wrong objection costs credibility."))}
      <div class="suspect ${view === "wrong" ? "shake" : ""}"><div class="face">${window.Art.portrait(w.face)}</div>
        <div class="bubble"><b>${w.who}</b><p>"${bubble}"</p></div></div>
      ${won ? `<div class="gotcha"><div class="stamp s0">${L("Objection sustained!")}</div></div>` : ""}
      <ol class="testimony">${c.testimony.map((l, i) => `<li><button type="button" data-tline="${i}" aria-pressed="${hLine === i}" class="${won && st.objection.line === i ? "broken" : ""}" ${won ? "disabled" : ""}>${l.text}</button></li>`).join("")}</ol>
      ${!won && line ? `<div class="hear-actions"><span class="muted">${L("Line")} ${hLine + 1}:</span>
          <button type="button" class="btn ghost" id="btnPress" ${line.press ? "" : "disabled"}>🔍 ${L("Press for more")}</button>
          <button type="button" class="btn" id="btnObject">✋ ${L("Objection! Present evidence")}</button></div>` : ""}
      ${!won && line && hMode === "present" ? `<div class="present" aria-label="${L("Choose your evidence")}">
          <h4>📕 ${L("Rulebook (TAMAR / TMMi)")}</h4><div class="present-grid">${window.RULES.map(r => `<button type="button" class="note pick" data-present="${r.id}"><b>${r.title}</b> ${r.text}</button>`).join("")}</div>
          <h4>🗂️ ${L("Clues from your Casebook")}</h4><div class="present-grid">${clues.length ? clues.map(k => `<button type="button" class="note pick" data-present="${k.ref}"><b>${k.task}</b> ${k.note}</button>`).join("") : `<p class="muted">${L("No clues yet.")}</p>`}</div></div>` : ""}
      <p class="say" role="status">${say}</p>
      ${files(t, L("Case files"))}
      <div class="actions"><button class="btn ghost" id="btnBack" type="button">← ${L("Back")}</button>
        ${S.instructorUsed && !won ? `<button class="btn ghost" id="btnSkip" type="button">${L("Skip hearing (instructor)")}</button>` : ""}
        ${won ? `<button class="btn big" id="btnDeduce" type="button">${L("Make your deductions")} →</button>` : `<span class="muted">${L("Wrong objections:")} ${st.tries}</span>`}</div></div>`;
  }

  /* ---------- what to do next (shown in the objective bar) ---------- */
  function objective(S, t) {
    const c = caseOf(t); if (!c) return "";
    const st = state(S, t.id), left = c.clues ? c.clues.length - st.found.length : 0;
    if (c.type === "hearing") return st.objection ? L("Objection sustained. Now make your deductions.")
      : hLine == null ? L("Click the line in {who}'s testimony that you think is false.", { who: who1(c.witness.who) })
      : hMode === "present" ? L("Pick the rule or clue that contradicts this line.") : L("Press the line for more, or raise an objection.");
    if (view === "won") return L("Story broken. Now make your deductions.");
    if (phase(S, t) === "confront") return L("Click the note on the board that breaks {who}'s claim.", { who: who1(c.confront.who) });
    if (c.type === "timeline") return left ? L("Put the {n} events in order ({k} placed).", { n: c.chain.length, k: chosen.length }) : L("Chain rebuilt. Continue to the suspect.");
    if (c.type === "interview") return left ? L(left > 1 ? "Question the witnesses: {n} useful answers still to find." : "Question the witnesses: {n} useful answer still to find.", { n: left }) : L("All answers found. Continue to the suspect.");
    if (open) return L("Click the line that answers a question, then press Done.");
    return left ? L(left > 1 ? "Find {n} more clues: click a pinned paper and pick the line that answers a question." : "Find {n} more clue: click a pinned paper and pick the line that answers a question.", { n: left }) : L("All clues found. Continue to the suspect.");
  }

  function render(S, t) {
    if (caseOf(t).type === "hearing") return hearingScreen(S, t);
    if (view === "won" || phase(S, t) === "confront") return confrontScreen(S, t);
    const type = caseOf(t).type;
    return type === "timeline" ? timelineScreen(S, t) : type === "interview" ? interviewScreen(S, t) : searchScreen(S, t);
  }
  const active = (S, t) => view === "won" || phase(S, t) !== "deduce";

  /* ---------- strings on the board, drawn after each render ---------- */
  function strings(root, S, t) {
    const c = caseOf(t), svg = root.querySelector(".cork .yarn"); if (!svg || !c.clues) return;
    const st = state(S, t.id), q = s => root.querySelector(s), links = [];
    if (root.querySelector(".papers")) st.found.forEach(id => { const k = c.clues.find(k => k.id === id);
      links.push({ from: q(`[data-open="${k.ev}"]`), to: q(`.sticky[data-note="${id}"]`), cls: "thin", fresh: fresh.includes(id) }); });
    if (st.presented) links.push({ from: q(`.sticky[data-note="${st.presented}"]`), to: q("#suspect"), cls: "red", fresh: fresh.includes("present") });
    if (snapped) links.push({ from: q(`.sticky[data-note="${snapped}"]`), to: q("#suspect"), cls: "red", fresh: true, snap: true });
    Board.yarn(svg, links);
    fresh = []; snapped = null;
    Board.onResize(() => Board.yarn(svg, links.filter(l => !l.snap).map(l => Object.assign({}, l, { fresh: false }))));
  }

  function bind(root, S, t, api) {
    const c = caseOf(t), st = state(S, t.id), on = (sel, fn) => root.querySelectorAll(sel).forEach(n => n.addEventListener("click", () => fn(n)));
    const redraw = () => {
      const f = document.activeElement, key = f && f.hasAttribute && ["data-open", "data-line", "data-tline", "data-present", "data-ask", "data-event"].find(k => f.hasAttribute(k));
      const sel = key && `[${key}="${f.getAttribute(key)}"]`;
      api.save(); api.render();
      const n = sel && root.querySelector(sel); if (n) n.focus({ preventScroll: true });
    };
    strings(root, S, t);
    on("[data-open]", b => {
      open = b.dataset.open; say = ""; sayGood = false; S.seen[open] = true; Game.sound("paper"); redraw(); const x = root.querySelector("#btnDone"); if (x) x.focus({ preventScroll: true }); });
    const close = () => { open = null; say = ""; sayGood = false; Game.sound("paper"); redraw(); };
    on("#btnDone", close); on("#xReader", close);
    const rd = root.querySelector("#reader");
    if (rd) {
      rd.addEventListener("click", e => { if (e.target === rd) close(); });
      rd.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); close(); } });
    }
    const inspect = n => {
      const { lines } = searchable(evById(open)), i = Number(n.dataset.line);
      const k = c.clues.find(k => k.ev === open && lineOf(lines, k) === i);
      if (k && !st.found.includes(k.id)) {
        st.found.push(k.id); fresh.push(k.id); if (torch === k.id) { st.torched.push(k.id); torch = null; }
        say = `📌 ${L("Pinned to the board:")} ${k.note}`; sayGood = true; Game.sound(st.found.length === c.clues.length ? "good" : "stamp");
      } else { say = k ? L("Already on the board.") : L("That line does not answer any of your questions."); sayGood = false; Game.sound("tap"); }
      redraw();
    };
    on(".sheet .line", inspect);
    root.querySelectorAll(".sheet .line").forEach(n => n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inspect(n); } }));
    on("#btnTorch", () => {
      const k = c.clues.find(k => !st.found.includes(k.id)); if (!k) return;
      torch = k.id; open = k.ev; S.seen[open] = true; say = `🔦 ${L("The torch picks out a line.")}`; sayGood = false; redraw();
    });
    on("[data-event]", b => {
      chosen.push(Number(b.dataset.event)); say = ""; Game.sound("paper");
      if (chosen.length === c.chain.length) {
        const right = chosen.findIndex((v, i) => v !== i);
        if (right < 0) { st.found = c.clues.map(k => k.id); say = `📌 ${L("That is the chain. Three clues pinned to your notebook.")}`; Game.sound("good"); }
        else { st.misses = (st.misses || 0) + 1; Game.credit(S, CRED_MISS); chosen = chosen.slice(0, right); say = right ? L("The first {n} fit. Something goes wrong after that.", { n: right }) : L("The start is wrong. What was decided first, long before the outage?"); Game.sound("bad"); }
      }
      redraw();
    });
    on("[data-unplace]", b => { chosen.splice(Number(b.dataset.unplace), 1); say = ""; Game.sound("tap"); redraw(); });
    on("[data-ask]", b => {
      const key = b.dataset.ask, [i, j] = key.split(".").map(Number), q = c.witnesses[i].qs[j], isNew = !(st.asked = st.asked || []).includes(key);
      heard = [i, j]; if (isNew) st.asked.push(key);
      if (q.clue && !st.found.includes(q.clue)) { st.found.push(q.clue); say = `📌 ${L("Pinned to your notebook.")}`; Game.sound("stamp"); }
      else { if (isNew && !q.clue) { st.misses = (st.misses || 0) + 1; Game.credit(S, CRED_MISS); } say = q.clue ? L("Already in your notebook.") : L("Interesting, but it does not help the case."); Game.sound("tap"); }
      redraw();
    });
    on("#btnProceed", () => { st.ready = true; say = ""; open = null; api.save(); api.render(); window.scrollTo(0, 0); });
    on("#btnSkip", () => { st.ready = true; st.confronted = true; api.save(); api.render(); });
    on("[data-present]", b => {
      const ev = b.dataset.present;
      if (c.type === "hearing") {
        const line = c.testimony[hLine];
        if (line && (line.contra || []).includes(ev)) {
          st.confronted = true; st.objection = { line: hLine, ev }; Game.credit(S, st.tries ? CRED_WIN / 2 : CRED_WIN);
          view = "won"; hMode = null; say = ""; Game.sound("stamp"); Game.confetti();
        } else {
          st.tries++; Game.credit(S, CRED_WRONG); view = "wrong"; Game.sound("bad");
          say = line && line.contra ? L("That does not contradict this line. Try other evidence.") : L("This line may be true. Look for a line that breaks a rule.");
        }
        redraw(); if (view === "wrong") view = null; return;
      }
      if (c.confront.answer.includes(ev)) { st.confronted = true; st.presented = ev; fresh.push("present"); view = "won"; Game.credit(S, st.tries ? CRED_WIN / 2 : CRED_WIN); Game.sound("stamp"); Game.confetti(); }
      else { st.tries++; Game.credit(S, CRED_WRONG); view = "wrong"; snapped = ev; Game.sound("bad"); }
      redraw(); if (view === "wrong") view = null;
    });
    on("[data-tline]", b => { hLine = Number(b.dataset.tline); hMode = null; say = ""; Game.sound("tap"); redraw(); });
    on("#btnPress", () => { hMode = "press"; say = ""; Game.sound("paper"); redraw(); });
    on("#btnObject", () => { hMode = "present"; say = ""; Game.sound("tap"); redraw();
      const pr = root.querySelector(".present"); if (pr) pr.scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    on("#btnSearchAgain", () => { st.ready = false; view = null; redraw(); });
    on("#btnDeduce", () => { view = null; hLine = null; hMode = null; api.save(); api.render(); window.scrollTo(0, 0); });
  }

  const isReading = () => !!open;
  window.Detective = { state, phase, active, render, bind, reset, notebook, clueXP, objective, foundClues, isReading };
})();
