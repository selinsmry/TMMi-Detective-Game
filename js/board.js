/* The Assessor's Desk — cork board helpers: red string between pinned items. */
(function () {
  "use strict";
  /* links: [{ from: Element, to: Element, cls: "red"|"thin"|"ok"|"bad", fresh, snap, label }]
     Each end attaches to the element's .pin (or its centre). Endpoints are measured live, so any layout works. */
  function yarn(svg, links) {
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const pinOf = el => { const p = el.querySelector(":scope > .pin") || el, r = p.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; };
    svg.innerHTML = links.filter(l => l.from && l.to).map(l => {
      const [x1, y1] = pinOf(l.from), [x2, y2] = pinOf(l.to);
      const d = Math.hypot(x2 - x1, y2 - y1), sag = Math.min(90, d * 0.18), len = Math.round(d * 1.15);
      const dash = l.cls === "bad" ? "7 6" : l.fresh ? len : "none";
      const tag = l.label ? `<text class="tag" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + sag / 2 - 6}" text-anchor="middle">${l.label}</text>` : "";
      return `<path class="${l.cls || "red"} ${l.fresh ? "draw" : ""} ${l.snap ? "snap" : ""}" d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + sag} ${x2},${y2}" style="--len:${len};stroke-dasharray:${dash}"/>${tag}`;
    }).join("");
  }
  /* Redraw on resize: the engine registers one function that redraws the current screen's strings. */
  let current = null, raf = 0;
  function onResize(fn) { current = fn; }
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => current && current()); });
  const tilt = (seed, max) => { let h = 0; for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 100) / 100 * 2 - 1) * (max || 2.2); };
  const PINS = ["#d33a2c", "#2c6e9e", "#2f7d4f", "#c98a1a", "#5b4a87"];
  const pin = (i, color) => `<span class="pin" style="--pin:${color || PINS[i % PINS.length]}"></span>`;
  window.Board = { yarn, onResize, tilt, pin, PINS };
})();
