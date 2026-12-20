/* The Assessor's Desk — story layer: Casebook, chat interludes, Flu Monday timeline reveal and the training desk.
   Game layer only: nothing here changes task points or test scores. */
(function () {
  "use strict";
  const C = window.CONTENT, CASES = window.CASES, Game = window.Game, L = window.L;
  const RNAME = { N: L("Not Achieved"), P: L("Partially Achieved"), L: L("Largely Achieved"), F: L("Fully Achieved") };
  const portrait = k => window.Art.portrait(k);

  /* ---------- clues and timeline ---------- */
  function clueFound(S, ref) {
    const [tid, cid] = ref.split("."), st = (S.inv || {})[tid];
    return !!st && st.found.includes(cid);
  }
  const timeline = S => window.TIMELINE.map(([d, x, k]) => ({ d, x, open: !k || clueFound(S, k) }));
  const timelineOpen = S => timeline(S).filter(e => e.open).length;

  /* ---------- chat interlude when a room opens ---------- */
  function chat(room) {
    const msgs = (window.CHATS || {})[room] || [];
    if (!msgs.length) return "";
    return `<div class="chat" aria-label="${L("Messages")}">${msgs.map((m, i) => `<div class="msg ${m.leak ? "leak" : ""}" style="animation-delay:${0.35 + i * 0.9}s">
      <div class="msg-face">${portrait(m.face)}</div><div class="msg-body"><b>${m.who}${m.leak ? ` <em>${L("leaked")}</em>` : ""}</b>${m.text}</div></div>`).join("")}</div>`;
  }

  /* ---------- Casebook ---------- */
  function broken(S) {
    return Object.keys(CASES).flatMap(id => {
      const c = CASES[id], st = (S.inv || {})[id]; if (!st || !st.confronted) return [];
      if (c.confront) return [{ id, who: c.confront.who, claim: c.confront.claim, by: L("Broken with a clue from your notebook") }];
      if (c.type === "hearing" && st.objection) {
        const ev = st.objection.ev, rule = window.RULES.find(r => r.id === ev);
        const clue = !rule && window.Detective.foundClues(S).find(k => k.ref === ev);
        return [{ id, who: c.witness.who, claim: c.testimony[st.objection.line].text, by: rule ? `${L("Rule:")} ${rule.title}` : clue ? clue.note : L("Objection sustained") }];
      }
      return [];
    });
  }
  function ratings(S) {
    return C.tasks.filter(t => S.results[t.id]).flatMap(t => t.parts.filter(p => p.type === "rating").map(p => {
      const a = (S.answers[t.id] || {})[p.id];
      return { task: t.id, label: p.label, a, ok: a === p.correct, expert: p.correct };
    }));
  }
  function count(S) {
    const clues = Object.values(S.inv || {}).reduce((n, st) => n + (st.found || []).length, 0);
    return clues + timelineOpen(S) + broken(S).length + ratings(S).length;
  }
  function casebook(S, showRules) {
    const cases = Object.keys(CASES).filter(id => CASES[id].clues && CASES[id].clues.length);
    const tl = timeline(S), br = broken(S), rt = ratings(S);
    return `<div class="kicker">${L("Casebook")} · Pinecrest Health Tech</div><h2>${L("Everything you have found")}</h2>
      <p class="muted">${L("Clues, broken stories and your ratings collect here as you play. In Room 3 you present them as evidence.")}</p>
      <h3>🕰️ ${L("Flu Monday: what happened")}</h3>
      <ol class="timeline cb-tl">${tl.map(e => e.open ? `<li><b>${e.d}</b> ${e.x}</li>` : `<li class="locked"><b>???</b> ${L("Not found yet. Keep investigating in Room 2.")}</li>`).join("")}</ol>
      <h3>🔎 ${L("Clues")}</h3>${cases.map(id => { const c = CASES[id], st = (S.inv || {})[id] || { found: [] };
        return `<div class="cb-case"><b>${id} · ${c.title}</b> <span class="muted">${st.found.length}/${c.clues.length}</span>
          <ul>${c.clues.map(k => st.found.includes(k.id) ? `<li>${k.note}</li>` : `<li class="muted">❓ ${k.ask}</li>`).join("")}</ul></div>`; }).join("")}
      <h3>💥 ${L("Broken stories")}</h3>${br.length ? br.map(b => `<div class="cb-case"><b>${b.id} · ${b.who}</b><p class="cb-claim">"${b.claim}"</p><small>✗ ${b.by}</small></div>`).join("") : `<p class="muted">${L("None yet. Catch a suspect stretching the truth.")}</p>`}
      <h3>🖋️ ${L("Your ratings")}</h3>${rt.length ? `<table class="res-table"><tr><th>${L("Task")}</th><th>${L("Goal or practice")}</th><th>${L("You")}</th><th>${L("Expert")}</th></tr>${rt.map(r => `<tr><td>${r.task}</td><td>${r.label}</td><td>${r.a ? `${r.a} · ${RNAME[r.a]}` : "—"} ${r.ok ? "✓" : ""}</td><td>${r.expert}</td></tr>`).join("")}</table>` : `<p class="muted">${L("Close a task to file its ratings here.")}</p>`}
      ${showRules ? `<h3>📕 ${L("Rulebook")}</h3>${window.RULES.map(r => `<div class="cb-case"><b>${r.title}</b> ${r.text}</div>`).join("")}` : ""}`;
  }

  /* ---------- training desk: a 60-second playable tutorial ---------- */
  const TUT = {
    lines: [L("Pinecrest visit: Monday 09:00, main entrance."), L("Bring your laptop, badge and notebook."),
      L("Interviews are organized by Selin Kaya (Pinecrest PMO)."), L("Lunch is in the canteen, 3rd floor.")],
    clues: [{ id: "when", ask: L("When is the visit?"), line: 0, note: L("The visit is on Monday at 09:00.") },
      { id: "who", ask: L("Who organizes the interviews?"), line: 2, note: L("Selin Kaya organizes the interviews.") }],
    claim: L("Nobody told us who organizes the interviews. We will just have to guess."), answer: "who"
  };
  let tOpen = false, tSay = "", tWrong = false;
  const tut = S => (S.tut = S.tut || { step: 0, found: [] });
  function trainingObjective(S) {
    const t = tut(S);
    if (t.step === 0) return tOpen ? L("Click the line on the note that answers a question ({n}/2 found).", { n: t.found.length }) : L("Click the sticky note on the desk to read it.");
    if (t.step === 1) return L("Present the clue that proves Deniz wrong.");
    return L("Learn your tools, then enter Room 1.");
  }
  function training(S) {
    const t = tut(S), skip = `<button class="btn ghost" id="btnTutSkip" type="button">${L("Skip training")} →</button>`;
    const nb = pick => `<div class="notebook"><h4>🗒️ ${L("Your notebook")} <span>${t.found.length}/2</span></h4>${TUT.clues.map(k => t.found.includes(k.id)
      ? (pick ? `<button type="button" class="note pick" data-tpresent="${k.id}">${k.note}</button>` : `<div class="note">${k.note}</div>`)
      : `<div class="note blank">❓ ${k.ask}</div>`).join("")}</div>`;
    let body;
    if (t.step === 0) {
      body = `<div class="brief">${L("<b>🎯 Step 1 of 3: Search.</b> Every case starts at a desk. Open an item, then click the <b>line</b> that answers a question in your notebook.")}</div>
        <div class="table"><button type="button" class="object ${tOpen ? "on" : "hot"}" id="tutObj"><span>${window.Art.icon("Document")}</span><small>${L("Note")} · ${L("Buse's desk")}</small><b>${L("Sticky note")}</b></button></div>
        <div class="workbench">${tOpen ? `<div class="doc"><div class="doc-h"><span class="ev-type">${L("Note")}</span><b>${L("Sticky note")}</b></div><div class="doc-body">${TUT.lines.map((l, i) => `<p class="line ${TUT.clues.some(k => k.line === i && t.found.includes(k.id)) ? "found" : ""}" tabindex="0" data-tl="${i}">${l}</p>`).join("")}</div></div>`
          : `<div class="doc empty"><span>🔍</span><p>${L("Click the sticky note to read it.")}</p></div>`}
          <div class="aside">${nb(false)}<p class="say" role="status">${tSay}</p></div></div>
        <div class="actions">${skip}<button class="btn big" id="btnTutNext" type="button" ${t.found.length === 2 ? "" : "disabled"}>${L("Next: catch a story")} →</button></div>`;
    } else if (t.step === 1) {
      const won = t.won;
      body = `<div class="brief">${L("<b>🎯 Step 2 of 3: Confront.</b> Some people stretch the truth. Present the clue that breaks their claim. A wrong clue costs nothing here, but in the case it costs <b>credibility</b>.")}</div>
        <div class="suspect ${tWrong ? "shake" : ""}"><div class="face">${window.Art.portrait("ada2")}</div><div class="bubble"><b>${L("Deniz, Northgate intern")}</b><p>"${won ? L("Oh. Selin. Right, I will call her.") : TUT.claim}"</p></div></div>
        ${won ? `<div class="gotcha"><div class="stamp s0">${L("Contradiction!")}</div></div>` : nb(true)}
        <p class="say" role="status">${tSay}</p>
        <div class="actions">${skip}<button class="btn big" id="btnTutNext" type="button" ${won ? "" : "disabled"}>${L("Next: your tools")} →</button></div>`;
    } else {
      body = `<div class="brief">${L("<b>🎯 Step 3 of 3: Your tools.</b> These stay at the top of the screen for the whole case.")}</div>
        <ul class="tools">
          <li><span>👉</span><div>${L("<b>Objective bar</b> Under the case map. It always tells you what to do next.")}</div></li>
          <li><span>⚖️</span><div>${L("<b>Credibility</b> Buse's trust in your judgement. Wrong objections and weak ratings lower it, and sharp work raises it.")}</div></li>
          <li><span>🗂️</span><div>${L("<b>Casebook</b> Every clue, broken story and rating you file. The Flu Monday timeline fills in as you find the facts.")}</div></li>
          <li><span>📝</span><div>${L("<b>Notes</b> Your own notepad. Write down anything you want to remember; it saves by itself.")}</div></li>
          <li><span>⭐</span><div>${L("<b>XP and rank</b> Climb from Trainee to Lead Assessor. Stars show how well you closed each case.")}</div></li>
          <li><span>💡</span><div>${L("<b>Hints</b> Three for the whole case. Each costs XP.")}</div></li>
          <li><span>📘</span><div>${L("<b>Field Guide</b> A one-page TMMi reference card, open at any time.")}</div></li>
          <li><span>🌐</span><div>${L("<b>TR / EN</b> Switch the whole game between Turkish and English. Your progress stays.")}</div></li>
        </ul>
        ${`<div class="ada"><div class="ada-face">${portrait("ada")}</div><div class="ada-say"><b>Dr. Buse Morgan</b><p>${L("That is all you need. After each case I show you my answer and my reasoning next to yours.")}</p></div></div>`}
        <div class="actions"><span></span><button class="btn big" id="btnTutDone" type="button">${L("Enter Room 1")} →</button></div>`;
    }
    return `<div class="desk no-ev"><section class="panel scene room1"><div class="kicker">${L("Training desk")} · Northgate Assurance</div><h2>${L("Learn the job in one minute")}</h2>${body}</section></div>`;
  }
  function bindTraining(root, S, api) {
    const t = tut(S), on = (sel, fn) => root.querySelectorAll(sel).forEach(n => n.addEventListener("click", () => fn(n)));
    const redraw = () => { api.save(); api.render(); };
    on("#tutObj", () => { tOpen = true; tSay = ""; Game.sound("paper"); redraw(); });
    const inspect = n => {
      const i = Number(n.dataset.tl), k = TUT.clues.find(k => k.line === i);
      if (k && !t.found.includes(k.id)) { t.found.push(k.id); tSay = `📌 ${L("Clue pinned:")} ${k.note}`; Game.sound(t.found.length === 2 ? "good" : "stamp"); }
      else { tSay = k ? L("Already in your notebook.") : L("That line does not answer a question in your notebook."); Game.sound("tap"); }
      redraw();
    };
    on("[data-tl]", inspect);
    root.querySelectorAll("[data-tl]").forEach(n => n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inspect(n); } }));
    on("[data-tpresent]", b => {
      if (b.dataset.tpresent === TUT.answer) { t.won = true; tSay = L("That is the move. In the case, the right clue breaks the story and earns XP and credibility."); Game.sound("stamp"); Game.confetti(); }
      else { tWrong = true; tSay = L("\"The time? That does not tell us who organizes anything.\" Try the other clue."); Game.sound("bad"); }
      redraw(); tWrong = false;
    });
    on("#btnTutNext", () => { t.step++; tSay = ""; Game.sound("paper"); redraw(); window.scrollTo(0, 0); });
    on("#btnTutSkip", () => { t.step = 3; api.next(); });
    on("#btnTutDone", () => { t.step = 3; api.next(); });
  }

  const reset = () => { tOpen = false; tSay = ""; tWrong = false; };
  window.Story = { chat, casebook, count, timelineOpen, training, bindTraining, trainingObjective, reset };
})();
