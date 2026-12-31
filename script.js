"use strict";
/* HUSSEIN NASEF — original code. Black / red / white. */
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------------- Preloader (never holds the user) ---------------- */
const preloader = document.getElementById("preloader");
setTimeout(() => {
  preloader.classList.add("done");
  setTimeout(() => preloader.remove(), 800);
}, REDUCED ? 60 : 820);

/* ---------------- Case data ---------------- */
const REGION = "Egypt, GCC, MENA";
const CONTACT = "+201270193544";
const CASES = [
  { title:"Feature Films & Drama", word:"Cinema", discipline:"Scriptwriting", craft:"Feature films, drama series, plays", tools:"Story structure, dialogue, AI prompt engineering",
    desc:"Cinematic and literary scriptwriting for feature films, drama series and plays — immersive universes built for the screen, where every scene carries a heartbeat and every line earns its place." },
  { title:"Novels & Short Stories", word:"Narrative", discipline:"Narrative Engineering", craft:"Novels, short stories, world-building", tools:"Long-form structure, character arcs, semantic indexing",
    desc:"Elite master storytelling in long form: novels and short stories engineered as living worlds, drafted like digital DNA so the legacy keeps beating long after the last page." },
  { title:"Ads & TV Commercials", word:"Copy", discipline:"Strategic Copywriting", craft:"Ads, TV commercials, ghostwriting", tools:"Conversion copy, brand voice, market research",
    desc:"High-conversion advertising and television copy, plus ghostwriting for market-leading brands — precision language designed to stop the scroll, hold the room and move people to act." },
  { title:"Reels, TikTok & YouTube", word:"Viral", discipline:"Viral Content", craft:"Reels, TikTok, YouTube scripts", tools:"Hook engineering, semantic indexing, platform analytics",
    desc:"Precision-engineered scripts for Reels, TikTok and YouTube, optimized with advanced semantic indexing so short-form stories travel further, faster, on every platform." },
  { title:"Poetry & Songwriting", word:"Poetic", discipline:"The Poetic Pulse", craft:"Classical poetry, professional songwriting", tools:"Meter, imagery, lyrical structure",
    desc:"Classical poetry and professional songwriting where every syllable carries authority — the poetic pulse running underneath the strategy, the brand and the film." },
  { title:"Brand Identity Systems", word:"Identity", discipline:"Visual Authority", craft:"Brand guidelines, naming, taglines", tools:"Adobe Illustrator, Photoshop, identity systems",
    desc:"Holistic branding for market dominance: identity systems, brand guidelines, naming and taglines that articulate your why and define the soul of the brand." },
  { title:"Logo Architecture", word:"Logo", discipline:"Visual Authority", craft:"Minimalist, 3D and vector logos", tools:"Adobe Illustrator, Cinema 4D, vector design",
    desc:"Professional logo architecture — minimalist, 3D and vector marks built like structures, not decorations, designed to hold their authority at any size, anywhere." },
  { title:"Billboards & Packaging", word:"Outdoor", discipline:"Visual Authority", craft:"Billboards, signage, packaging, print", tools:"Adobe Photoshop, Illustrator, large-format design",
    desc:"High-impact visuals for brochures, catalogs and bespoke packaging, and large-format billboards and signage engineered to command attention from across the street." },
  { title:"Oil, Watercolor & Graphite", word:"Fine Art", discipline:"Analog Artistry", craft:"Oil painting, watercolor, graphite illustration", tools:"Oil, watercolor, graphite, wood",
    desc:"Fine art executed by hand — oil painting, watercolors and high-fidelity graphite and wood illustration. The soul remains in the hand, bridging traditional art and modern luxury." },
  { title:"Clay & Ceramic Sculpture", word:"Sculpture", discipline:"Analog Artistry", craft:"Ceramic and clay sculpture, medals, collectibles", tools:"Ceramic paste, clay, hand-molding",
    desc:"Hand-molded legacies in ceramic paste and clay — statues, artisan sculptures, high-detail medals and physical brand tokens for a tactile connection no screen can fake." },
  { title:"Photography & Color Grading", word:"Lens", discipline:"The Cinematic Lens", craft:"Photography, cinematic color grading", tools:"DaVinci Resolve, Adobe Photoshop, Lightroom workflow",
    desc:"Documenting the symmetry of architecture, the power of nature and wildlife through a professional lens, finished with cinematic color grading that turns stillness into story." },
  { title:"Video Editing & 3D Motion", word:"Motion", discipline:"Post-Production", craft:"Video editing, VFX, 3D motion graphics, voice acting", tools:"Adobe Premiere Pro, After Effects, Cinema 4D, DaVinci Resolve",
    desc:"Post-production from first cut to final export: video editing, VFX, 3D motion graphics, storyboarding, creative direction and voice performance — flawless journey, frame by frame." },
  { title:"SEO & Paid Media", word:"Growth", discipline:"Algorithmic Dominance", craft:"Technical and local SEO, paid media, CRO, ORM", tools:"Semrush, Ahrefs, Google Analytics, AI prompt engineering",
    desc:"Full-stack SEO, schema markup and link building, paid media built for return on investment, and growth across Google, LinkedIn, Meta, TikTok, X, Pinterest, Snapchat, YouTube and Behance — visibility as a discipline, not a hope." }
];

/* ---------------- Overlay ---------------- */
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayDesc = document.getElementById("overlay-desc");
const overlayMeta = document.getElementById("overlay-meta");
const overlayPanels = document.getElementById("overlay-panels");
let lastFocus = null;
let savedScroll = 0;

function metaRow(label, value) {
  const row = document.createElement("div");
  const dt = document.createElement("dt"); dt.textContent = label;
  const sep = document.createElement("span"); sep.className = "sep"; sep.textContent = "//";
  const dd = document.createElement("dd"); dd.textContent = value;
  row.append(dt, sep, dd);
  return row;
}
function buildPanels(caseData, index) {
  overlayPanels.textContent = "";
  const variants = ["panel-a", "panel-b", "panel-c"];
  variants.forEach((variant, p) => {
    const panel = document.createElement("div");
    panel.className = "panel " + variant;
    for (let s = 0; s < 5; s++) {
      const shard = document.createElement("span");
      shard.className = "shard";
      const seed = (index + 1) * 37 + p * 53 + s * 29;
      const w = 14 + (seed % 26);
      const h = 34 + ((seed * 7) % 58);
      const x = (seed * 13) % 82;
      const rot = ((seed * 11) % 70) - 35;
      shard.style.cssText =
        "width:" + w + "%;height:" + h + "%;left:" + x + "%;bottom:" + ((seed * 3) % 18) + "%;" +
        "transform:rotate(" + rot + "deg);" +
        "background:linear-gradient(180deg," +
        (s % 2 ? "rgba(225,6,0,.75)" : "rgba(255,255,255,.28)") +
        ",rgba(0,0,0,.05));";
      panel.appendChild(shard);
    }
    const word = document.createElement("span");
    word.className = "panel-word";
    word.textContent = caseData.word;
    panel.appendChild(word);
    overlayPanels.appendChild(panel);
  });
}
function openCase(index, trigger) {
  const c = CASES[index];
  if (!c) return;
  lastFocus = trigger || document.activeElement;
  savedScroll = window.scrollY;
  overlayTitle.textContent = c.title;
  overlayDesc.textContent = c.desc;
  overlayMeta.textContent = "";
  overlayMeta.append(
    metaRow("Discipline", c.discipline),
    metaRow("Craft", c.craft),
    metaRow("Tools", c.tools),
    metaRow("Region", REGION),
    metaRow("Contact", CONTACT)
  );
  buildPanels(c, index);
  overlay.hidden = false;
  document.body.classList.add("overlay-open");
  overlay.scrollTop = 0;
  requestAnimationFrame(() => overlay.classList.add("open"));
  stopStage();
  const closeBtn = overlay.querySelector(".overlay-close-top");
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}
function closeCase() {
  overlay.classList.remove("open");
  document.body.classList.remove("overlay-open");
  window.scrollTo(0, savedScroll);
  setTimeout(() => { overlay.hidden = true; }, REDUCED ? 0 : 460);
  startStage();
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
document.querySelectorAll(".work-row").forEach((btn) => {
  btn.addEventListener("click", () => openCase(Number(btn.dataset.case), btn));
});
overlay.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", closeCase);
});
document.addEventListener("keydown", (e) => {
  if (overlay.hidden) return;
  if (e.key === "Escape") { closeCase(); return; }
  if (e.key !== "Tab") return;
  const focusables = Array.from(
    overlay.querySelectorAll("button, a[href]")
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ---------------- Canvas shard emblem ---------------- */
const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
let W = 0, H = 0, heroCy = 0.44;
let anchors = [];

const SHARDS = [];
(function makeShards() {
  const defs = [
    [0.00, 1.25, 0.20], [0.72, 0.95, 0.26], [1.38, 1.15, 0.18],
    [2.05, 0.82, 0.30], [2.78, 1.20, 0.20], [3.50, 0.90, 0.27],
    [4.22, 1.10, 0.18], [4.95, 0.80, 0.29], [5.62, 1.02, 0.22]
  ];
  defs.forEach((d, i) => {
    SHARDS.push({
      angle: d[0] - Math.PI / 2, len: d[1], width: d[2],
      phase: i * 1.37, speed: 0.00022 + (i % 4) * 0.00007,
      depth: 0.65 + (i % 5) * 0.09
    });
  });
})();

function measure() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const name = document.querySelector(".name");
  if (name) {
    const r = name.getBoundingClientRect();
    const topAtZero = r.top + window.scrollY;
    heroCy = clamp((topAtZero + r.height * 0.82) / H, 0.3, 0.62);
  }
  const top = (id) => {
    const el = document.getElementById(id);
    return el ? el.offsetTop : document.body.scrollHeight;
  };
  anchors = [
    { y: 0,                        scale: 1.0,  alpha: 1.00, cy: heroCy, spread: 1.0 },
    { y: H * 0.85,                 scale: 7.6,  alpha: 0.92, cy: 0.50,   spread: 2.4 },
    { y: top("work") - H * 0.35,   scale: 3.1,  alpha: 0.40, cy: 0.48,   spread: 1.7 },
    { y: top("capabilities") - H * 0.45, scale: 1.45, alpha: 0.66, cy: 0.50, spread: 1.25 },
    { y: top("about") - H * 0.40,  scale: 0.85, alpha: 0.13, cy: 0.50,   spread: 1.0 },
    { y: top("socials") - H * 0.50, scale: 0.70, alpha: 0.07, cy: 0.50,  spread: 1.0 }
  ];
}
function targetState(scrollY) {
  if (!anchors.length) return { scale: 1, alpha: 1, cy: heroCy, spread: 1 };
  if (scrollY <= anchors[0].y) return anchors[0];
  for (let i = 1; i < anchors.length; i++) {
    if (scrollY <= anchors[i].y) {
      const a = anchors[i - 1], b = anchors[i];
      const t = clamp((scrollY - a.y) / Math.max(1, b.y - a.y), 0, 1);
      const e = t * t * (3 - 2 * t);
      return {
        scale: lerp(a.scale, b.scale, e),
        alpha: lerp(a.alpha, b.alpha, e),
        cy: lerp(a.cy, b.cy, e),
        spread: lerp(a.spread, b.spread, e)
      };
    }
  }
  return anchors[anchors.length - 1];
}

const state = { scale: 1, alpha: 1, cy: 0.44, spread: 1 };
let heroFade = 0;
let pointerX = 0, pointerY = 0, easedX = 0, easedY = 0;
let rotation = 0;
let rafId = null;
let running = false;

window.addEventListener("pointermove", (e) => {
  pointerX = (e.clientX / Math.max(1, W)) * 2 - 1;
  pointerY = (e.clientY / Math.max(1, H)) * 2 - 1;
}, { passive: true });
window.addEventListener("resize", measure);

function draw(now) {
  const scrollY = window.scrollY;
  const target = targetState(scrollY);
  const fadeTarget = clamp(scrollY / (H * 0.75), 0, 1);

  if (REDUCED) {
    state.scale = 1; state.spread = 1; state.cy = heroCy;
    state.alpha = target.alpha;
    heroFade = fadeTarget;
  } else {
    const k = 0.062;
    state.scale = lerp(state.scale, target.scale, k);
    state.alpha = lerp(state.alpha, target.alpha, k);
    state.cy = lerp(state.cy, target.cy, k);
    state.spread = lerp(state.spread, target.spread, k);
    heroFade = lerp(heroFade, fadeTarget, 0.085);
    rotation += 0.0016;
    easedX = lerp(easedX, pointerX, 0.045);
    easedY = lerp(easedY, pointerY, 0.045);
  }
  document.documentElement.style.setProperty("--hero-fade", heroFade.toFixed(4));

  ctx.clearRect(0, 0, W, H);
  if (state.alpha <= 0.004) return;

  const baseR = Math.min(W, H) * 0.19;
  const R = baseR * state.scale;
  const cx = W / 2 + easedX * 18;
  const cy = H * state.cy + easedY * 14;

  /* red halo */
  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.55);
  halo.addColorStop(0, "rgba(225,6,0," + (0.20 * state.alpha).toFixed(3) + ")");
  halo.addColorStop(0.55, "rgba(120,0,0," + (0.08 * state.alpha).toFixed(3) + ")");
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 1.6, cy - R * 1.6, R * 3.2, R * 3.2);

  const tumble = REDUCED ? 0 : Math.sin(now * 0.00028) * 0.06;
  SHARDS.forEach((s) => {
    const drift = REDUCED ? 0.5 : (Math.sin(now * s.speed + s.phase) * 0.5 + 0.5);
    const ang = s.angle + rotation + tumble +
      (REDUCED ? 0 : Math.sin(now * 0.0004 + s.phase) * 0.045);
    const inner = R * (0.10 + 0.20 * state.spread * drift) * s.depth;
    const tipDist = inner + R * s.len * s.depth;
    const halfW = R * s.width * s.depth;
    const ux = Math.cos(ang), uy = Math.sin(ang);
    const px = -uy, py = ux;
    const tipX = cx + ux * tipDist, tipY = cy + uy * tipDist;
    const baseX = cx + ux * inner, baseY = cy + uy * inner;
    const leftX = baseX + px * halfW, leftY = baseY + py * halfW;
    const rightX = baseX - px * halfW, rightY = baseY - py * halfW;
    const ridgeDist = inner + (tipDist - inner) * 0.42;
    const ridgeX = cx + ux * ridgeDist + px * halfW * 0.18;
    const ridgeY = cy + uy * ridgeDist + py * halfW * 0.18;
    const a = state.alpha * (0.55 + s.depth * 0.45);

    /* left facet — smoked glass */
    let g = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
    g.addColorStop(0, "rgba(10,10,12," + a.toFixed(3) + ")");
    g.addColorStop(0.6, "rgba(46,4,6," + a.toFixed(3) + ")");
    g.addColorStop(1, "rgba(225,6,0," + (a * 0.55).toFixed(3) + ")");
    ctx.beginPath();
    ctx.moveTo(tipX, tipY); ctx.lineTo(leftX, leftY); ctx.lineTo(ridgeX, ridgeY);
    ctx.closePath(); ctx.fillStyle = g; ctx.fill();

    /* right facet — red iridescence */
    g = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
    g.addColorStop(0, "rgba(60,0,2," + a.toFixed(3) + ")");
    g.addColorStop(0.55, "rgba(150,3,6," + a.toFixed(3) + ")");
    g.addColorStop(1, "rgba(255,64,48," + (a * 0.7).toFixed(3) + ")");
    ctx.beginPath();
    ctx.moveTo(tipX, tipY); ctx.lineTo(ridgeX, ridgeY); ctx.lineTo(rightX, rightY);
    ctx.closePath(); ctx.fillStyle = g; ctx.fill();

    /* white-hot edges */
    ctx.beginPath();
    ctx.moveTo(leftX, leftY); ctx.lineTo(tipX, tipY); ctx.lineTo(rightX, rightY);
    ctx.strokeStyle = "rgba(255,255,255," + (a * 0.55).toFixed(3) + ")";
    ctx.lineWidth = clamp(R * 0.006, 0.6, 2.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ridgeX, ridgeY); ctx.lineTo(tipX, tipY);
    ctx.strokeStyle = "rgba(255,220,214," + (a * 0.4).toFixed(3) + ")";
    ctx.stroke();
  });

  /* faint red vignette as shards recede */
  if (state.alpha < 0.35) {
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(90,0,0," + ((0.35 - state.alpha) * 0.55).toFixed(3) + ")");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }
}
function loop(now) {
  if (!running) return;
  draw(now || 0);
  rafId = requestAnimationFrame(loop);
}
function startStage() {
  if (running || document.hidden) return;
  running = true;
  rafId = requestAnimationFrame(loop);
}
function stopStage() {
  running = false;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopStage();
  else if (overlay.hidden) startStage();
});

measure();
state.cy = heroCy;
startStage();
