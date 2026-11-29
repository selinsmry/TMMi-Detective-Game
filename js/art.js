/* The Assessor's Desk — original inline drawings (no files, works offline). */
(function () {
  "use strict";
  const PEOPLE = {
    ada:  { skin: "#b9805a", hair: "#2a1c18", coat: "#2c4a5e", style: "bun", glasses: true },
    mert: { skin: "#d9a47c", hair: "#3a2a20", coat: "#5a5148", style: "short", tache: true },
    qa:   { skin: "#e8bb96", hair: "#a8652f", coat: "#7a2e3a", style: "bob" },
    ada2: { skin: "#e3b391", hair: "#1d1512", coat: "#5b4a87", style: "bob" },
    ege:  { skin: "#e0ae86", hair: "#4a3020", coat: "#2f5d66", style: "short" },
    cto:  { skin: "#cf9a74", hair: "#8d8780", coat: "#232a33", style: "short", glasses: true },
    ozan: { skin: "#c68f66", hair: "#17120f", coat: "#3f5a3c", style: "curly", glasses: true }
  };
  const HAIR = {
    bun:   ['<circle cx="60" cy="20" r="13"/>', '<path d="M33 54Q30 25 60 25T87 54Q76 36 60 37T33 54Z"/>'],
    short: ['', '<path d="M34 50Q31 22 61 23Q92 23 86 52L80 38Q60 44 42 36Z"/>'],
    bob:   ['<path d="M28 78Q20 22 60 22T92 78Q80 84 76 72L44 72Q40 84 28 78Z"/>', '<path d="M35 50Q40 26 66 28Q84 32 86 52Q68 48 58 36Q50 48 35 50Z"/>'],
    curly: ['', [[40,37],[49,28],[61,25],[73,29],[81,39],[56,32],[68,34]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="10"/>`).join("")]
  };
  function portrait(key) {
    const p = PEOPLE[key] || PEOPLE.ada, h = HAIR[p.style];
    return `<svg viewBox="0 0 120 130" aria-hidden="true">
      <rect width="120" height="130" fill="#d9c9a3"/><path d="M0 0H55L0 90Z" fill="#fff" opacity=".22"/>
      <g fill="${p.hair}">${h[0]}</g>
      <path d="M14 130Q18 94 46 89L60 100L74 89Q102 94 106 130Z" fill="${p.coat}"/>
      <path d="M49 89L60 112L71 89L60 96Z" fill="#f3ecd8"/>
      <path d="M50 74H70V91L60 99L50 91Z" fill="${p.skin}"/>
      <ellipse cx="60" cy="57" rx="26" ry="30" fill="${p.skin}"/>
      <path d="M60 27Q86 29 86 57T60 87Q76 70 74 50T60 27Z" fill="#000" opacity=".14"/>
      <g fill="${p.hair}">${h[1]}</g>
      <g fill="#221813"><circle cx="50" cy="57" r="2.8"/><circle cx="70" cy="57" r="2.8"/></g>
      <g stroke="#221813" stroke-width="2" fill="none" stroke-linecap="round">
        <path d="M44 49l11-1M65 48l11 1M60 58l-2 9h4M52 75q8 3 16 0"/>
        ${p.glasses ? '<circle cx="50" cy="57" r="8"/><circle cx="70" cy="57" r="8"/><path d="M58 56h4"/>' : ""}</g>
      ${p.tache ? `<path d="M49 72q11-8 22 0q-11-2-22 0Z" fill="${p.hair}"/>` : ""}</svg>`;
  }

  const paper = inner => `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#3a2a1c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;
  const sheet = '<path d="M14 6h27l11 11v41H14Z" fill="#fffdf5"/><path d="M41 6v11h11"/>';
  const ICONS = {
    Document: paper(sheet + '<path d="M22 26h22M22 34h22M22 42h14"/><circle cx="42" cy="48" r="6" fill="#9e2b20" stroke="none"/>'),
    Email: paper('<rect x="7" y="15" width="50" height="34" fill="#fffdf5"/><path d="M7 15l25 20 25-20"/><circle cx="32" cy="36" r="5" fill="#9e2b20" stroke="none"/>'),
    "Interview note": paper('<rect x="23" y="6" width="18" height="32" rx="9" fill="#8a8178"/><path d="M15 30q2 18 17 18t17-18M32 48v10M22 58h20M26 15h12M26 22h12"/>'),
    Record: paper('<rect x="13" y="8" width="40" height="50" fill="#7a5532"/><rect x="21" y="16" width="24" height="12" fill="#fffdf5"/><path d="M19 8v50"/>'),
    Slide: paper('<rect x="6" y="10" width="52" height="34" fill="#2c4a5e"/><path d="M32 44v8M20 58l12-6 12 6M16 34l10-10 8 6 14-13" stroke="#e9b04f"/>'),
    "Incident report": paper('<path d="M32 7L60 55H4Z" fill="#e9b04f"/><path d="M32 23v15M32 47v.5" stroke-width="5"/>'),
    Metric: paper(sheet + '<path d="M23 48V36M33 48V26M43 48V40" stroke-width="6" stroke="#2c4a5e"/>'),
    "Fact sheet": paper(sheet + '<path d="M22 27l3 3 5-6M35 28h10M22 40l3 3 5-6M35 41h10"/>')
  };

  /* Title card shown when a new case opens. Clicks pass through it, so it never blocks play. */
  function caseCard(number, title, place) {
    const old = document.querySelector(".casecard"); if (old) old.remove();
    const d = document.createElement("div");
    d.className = "casecard"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = `<div><small>Case ${number}</small><b></b><span></span></div>`;
    d.querySelector("b").textContent = title;
    d.querySelector("span").textContent = place;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1700);
  }

  window.Art = { portrait, icon: type => ICONS[type] || ICONS.Document, caseCard };
})();
