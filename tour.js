// Galerie-Rundgang: gebogene Museumswand mit Barockrahmen (nur auf Klick)
(() => {
  const S = window.SITE || {}, ev = (S.events || []).filter(e => e.src);
  const btn = document.getElementById("tourOpen");
  if (!ev.length || !btn) { if (btn) btn.remove(); return; }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const R = 1500, W = 640, A = W / R, D = 140, WIN = 5.6;

  const el = document.createElement("div");
  el.className = "tour"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Galerie-Rundgang");
  el.innerHTML = `
    <div class="tour-view"><div class="tour-scene" id="tourScene">${ev.map((e, i) => `
      <div class="tp" data-i="${i}"><div class="tp-beam"></div><div class="tp-lamp"><i></i></div>
        <figure class="tf ${e.form === "t" ? "p" : "l"}"><div class="tf-frame"><img class="tf-photo" data-src="${esc(e.src)}" alt="${esc(e.alt || "")}" draggable="false"><img class="tf-gilt" src="media/tour/frame-${e.form === "t" ? "p" : "l"}.webp" alt="" draggable="false"></div>
        <figcaption class="tf-label"><b>Nr. ${String(i + 1).padStart(2, "0")}</b><span>${esc(e.alt || "")}</span></figcaption></figure>
      </div>`).join("")}</div></div>
    <div class="tour-top"><span>Galerie-Rundgang</span><button type="button" class="tour-x" aria-label="Rundgang schließen">Schließen ✕</button></div>
    <div class="tour-bottom">
      <p class="tour-now"><small>Du gehst vorbei an</small><span id="tourNow"></span></p>
      <div class="tour-ctrl"><span class="tour-count" id="tourCount"></span><button type="button" class="tour-arrow" data-d="-1" aria-label="Zurück">←</button><button type="button" class="tour-arrow" data-d="1" aria-label="Weiter">→</button></div>
      <p class="tour-hint">Scrollen oder ziehen zum Gehen · Bild anklicken zum Ranholen</p>
    </div>
    <div class="tour-zoom" id="tourZoom"><img alt=""><button type="button" class="tour-x" aria-label="Zurück zum Rundgang">Zurück ✕</button></div>`;
  document.body.appendChild(el);

  const scene = el.querySelector("#tourScene"), panels = [...el.querySelectorAll(".tp")], now = el.querySelector("#tourNow"),
        count = el.querySelector("#tourCount"), zoom = el.querySelector("#tourZoom"), view = el.querySelector(".tour-view");
  let pos = 0, target = 0, open = false, raf = 0, lastI = -1;
  const clamp = v => Math.max(0, Math.min(ev.length - 1, v));
  const fit = () => { const k = Math.min(1, innerWidth / 660, innerHeight / 900); view.style.setProperty("--k", k.toFixed(3)); };

  const render = () => {
    pos += (target - pos) * (reduce ? 1 : 0.09);
    if (Math.abs(target - pos) < 0.0005) pos = target;
    scene.style.transform = `translateZ(${R - D}px)`;
    panels.forEach((p, i) => {
      const d = i - pos, vis = Math.abs(d) < WIN;
      p.style.display = vis ? "" : "none";
      if (!vis) return;
      if (Math.abs(d) < WIN + 2) { const im = p.querySelector(".tf-photo"); if (!im.src) im.src = im.dataset.src; }
      p.style.transform = `rotateY(${-d * A}rad) translateZ(${-R}px)`;
      p.style.setProperty("--dim", Math.min(0.5, Math.abs(d) * 0.085).toFixed(3));
    });
    const ci = Math.round(pos);
    if (ci !== lastI) { lastI = ci; now.textContent = ev[ci].alt || ""; count.textContent = `${String(ci + 1).padStart(2, "0")} / ${String(ev.length).padStart(2, "0")}`; }
    if (open) raf = requestAnimationFrame(render);
  };

  const show = () => { open = true; fit(); el.classList.add("on"); document.documentElement.classList.add("tour-lock"); cancelAnimationFrame(raf); raf = requestAnimationFrame(render); el.querySelector(".tour-top .tour-x").focus(); };
  const hide = () => { open = false; el.classList.remove("on"); zoom.classList.remove("on"); document.documentElement.classList.remove("tour-lock"); cancelAnimationFrame(raf); btn.focus(); };
  btn.addEventListener("click", show);
  el.querySelector(".tour-top .tour-x").addEventListener("click", hide);
  zoom.querySelector(".tour-x").addEventListener("click", () => zoom.classList.remove("on"));
  zoom.addEventListener("click", e => { if (e.target === zoom) zoom.classList.remove("on"); });
  el.querySelectorAll(".tour-arrow").forEach(b => b.addEventListener("click", () => { target = clamp(Math.round(target) + +b.dataset.d); }));
  addEventListener("resize", () => open && fit());
  addEventListener("keydown", e => {
    if (!open) return;
    if (e.key === "Escape") { zoom.classList.contains("on") ? zoom.classList.remove("on") : hide(); }
    if (e.key === "ArrowRight") target = clamp(Math.round(target) + 1);
    if (e.key === "ArrowLeft") target = clamp(Math.round(target) - 1);
  });
  let snapT = 0;
  el.addEventListener("wheel", e => {
    if (!open || zoom.classList.contains("on")) return; e.preventDefault();
    target = clamp(target + (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) / 420);
    clearTimeout(snapT); snapT = setTimeout(() => { target = Math.round(target); }, 180);
  }, { passive: false });
  let dx = null, moved = 0;
  view.addEventListener("pointerdown", e => { dx = e.clientX; moved = 0; view.setPointerCapture(e.pointerId); });
  view.addEventListener("pointermove", e => { if (dx === null) return; const d = e.clientX - dx; dx = e.clientX; moved += Math.abs(d); target = clamp(target - d / (W * 0.85 * (parseFloat(view.style.getPropertyValue("--k")) || 1))); pos = target; });
  view.addEventListener("pointerup", e => {
    const wasDrag = moved > 6; dx = null; target = Math.round(target);
    if (wasDrag) return;
    const p = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains("tp"));
    if (!p) return; const i = +p.dataset.i;
    if (i !== Math.round(pos)) { target = i; return; }
    const im = zoom.querySelector("img"); im.src = ev[i].src; im.alt = ev[i].alt || ""; zoom.classList.add("on");
  });
})();
