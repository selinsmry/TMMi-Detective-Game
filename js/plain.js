/* The Assessor's Desk — writes abbreviations out in full on screen.
   Only the displayed text changes; content.js, scoring and exports stay as they are. */
(function () {
  "use strict";
  const tr = window.I18N && window.I18N.lang === "tr";
  const NAMES = tr
    ? { TO: "Test Organizasyonu", TTP: "Test Eğitim Programı", TPI: "Test Süreci ve Entegrasyonu",
        NFT: "Fonksiyonel Olmayan Test", PR: "Akran İncelemeleri", TCC: "Test Yetkinlik Merkezi", IDL: "Entegre Teslimat Yaşam Döngüsü" }
    : { TO: "Test Organization", TTP: "Test Training Program", TPI: "Test Process and Integration",
        NFT: "Non-Functional Testing", PR: "Peer Reviews", TCC: "Test Competence Center", IDL: "Integrated Delivery Lifecycle" };
  const W = tr ? { goal: "Hedef", practice: "Uygulama", ml: "Olgunluk Seviyesi", lo: "Öğrenme çıktısı", pas: "süreç alanları", pa: "Süreç alanı" }
    : { goal: "Goal", practice: "Practice", ml: "Maturity Level", lo: "Learning outcome", pas: "process areas", pa: "Process area" };
  /* Players do not have the source documents, so page references are not shown to them. */
  const CITES = [
    [/\s*\((?:[^()]|\([^()]*\))*?(?:\bp\.\s?\d|\bAnnex\b)(?:[^()]|\([^()]*\))*\)/g, ""],   // (TMMi p.73) and similar
    [/,\s*p\.\d+(?:[–-]\d+)?(?=\))/g, ""],                     // ", p.74)" left after a bold practice code
    [/\s*—\s*p\.\d+(?:[–-]\d+)?/g, ""],
    [/Annex 2 calls this/g, "This is called"],
    [/\s*&\s*Annex \d+/g, ""]
  ];
  const RULES = [
    [/ \((TO|TTP|TPI|NFT|PR|TCC|IDL)\)/g, ""],                      // "Test Organization (TO)" needs no repeat
    [/\b(TO|TTP|TPI|NFT|PR|TCC|IDL)\b/g, (m, k) => NAMES[k]],
    [/\bG([1-5])\b/g, W.goal + " $1"],
    [/\bP([1-5]\.\d)\b/g, W.practice + " $1"],
    [/\bML([1-5])\b/g, W.ml + " $1"],
    [/\bLO([1-5])\b/g, W.lo + " $1"],
    [/\bPAs\b/g, W.pas],
    [/\bPA\b/g, W.pa],
    [/\b(Goal|goal) (Test [A-Za-z ]+?|Non-Functional Testing|Peer Reviews) Goal (\d)/g, "$2 $1 $3"]
  ];
  const apply = (rules, text) => rules.reduce((s, [a, b]) => s.replace(a, b), text);
  function walk(root) {
    const instructor = !!root.querySelector("[data-jump]");          // facilitator keeps the references
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (n.parentElement.closest("textarea, script, style")) continue;   // keep export data untouched
      const out = apply(RULES, instructor || n.parentElement.closest(".refs") ? n.nodeValue : apply(CITES, n.nodeValue));
      if (out !== n.nodeValue) n.nodeValue = out;
    }
  }
  ["app", "modalBody", "caseMap"].forEach(id => {
    const el = document.getElementById(id);
    new MutationObserver(() => walk(el)).observe(el, { childList: true, subtree: true });
  });
})();
