(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Preloader ---------- */
  var pre = document.getElementById("preloader"),
      fill = document.getElementById("preFill"),
      pct = document.getElementById("prePct"),
      start = null, DURATION = reduced ? 60 : 1300;
  function tickPre(ts) {
    if (!start) start = ts;
    var p = Math.min(1, (ts - start) / DURATION);
    var eased = 1 - Math.pow(1 - p, 3);
    fill.style.width = (eased * 100) + "%";
    pct.textContent = Math.round(eased * 100) + "%";
    if (p < 1) requestAnimationFrame(tickPre);
    else setTimeout(function () {
      pre.classList.add("done");
      document.body.classList.add("loaded");
      document.querySelectorAll(".hero .reveal").forEach(function (el) { el.classList.add("in"); });
    }, reduced ? 0 : 220);
  }
  requestAnimationFrame(tickPre);

  /* ---------- Canvas particle stage ---------- */
  var canvas = document.getElementById("stage"), ctx = canvas.getContext("2d");
  var W = 0, H = 0, particles = [], mouse = { x: -9999, y: -9999 };
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = reduced ? 0 : Math.min(130, Math.floor(W * H / 16000));
    particles = [];
    for (var i = 0; i < count; i++) particles.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.9 + .4, red: Math.random() < .42
    });
  }
  resize(); window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 18000) { var f = (18000 - d2) / 18000 * .9; p.vx += dx / (Math.sqrt(d2) + 1) * f * .12; p.vy += dy / (Math.sqrt(d2) + 1) * f * .12; }
      p.vx *= .985; p.vy *= .985;
      if (Math.abs(p.vx) < .05) p.vx += (Math.random() - .5) * .02;
      if (Math.abs(p.vy) < .05) p.vy += (Math.random() - .5) * .02;
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fillStyle = p.red ? "rgba(255,42,31,.85)" : "rgba(255,255,255,.55)";
      ctx.fill();
      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j], lx = p.x - q.x, ly = p.y - q.y, ld = lx * lx + ly * ly;
        if (ld < 11000) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = "rgba(225,6,0," + (0.16 * (1 - ld / 11000)) + ")";
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    if (!reduced) requestAnimationFrame(draw);
  })();

  /* ---------- Custom cursor ---------- */
  var cursor = document.getElementById("cursor"), cx = -100, cy = -100, tx = -100, ty = -100;
  window.addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function moveCursor() {
    cx += (tx - cx) * .18; cy += (ty - cy) * .18;
    cursor.style.left = cx + "px"; cursor.style.top = cy + "px";
    requestAnimationFrame(moveCursor);
  })();
  document.querySelectorAll("a, button, .card, .panel, .tool-list li").forEach(function (el) {
    el.addEventListener("pointerenter", function () { cursor.classList.add("grow"); });
    el.addEventListener("pointerleave", function () { cursor.classList.remove("grow"); });
  });

  /* ---------- Reveal on scroll + counters ---------- */
  function animateCount(el) {
    var target = +el.dataset.target, t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / (reduced ? 1 : 1400));
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      en.target.querySelectorAll(".count").forEach(animateCount);
      io.unobserve(en.target);
    });
  }, { threshold: 0.16 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ---------- Card tilt ---------- */
  if (!reduced && window.matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - .5) * -7;
        var ry = ((e.clientX - r.left) / r.width - .5) * 7;
        card.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- Scroll: progress, parallax, horizontal showcase ---------- */
  var progress = document.getElementById("progress"),
      showcase = document.getElementById("showcase"),
      strip = document.getElementById("strip"),
      orbA = document.querySelector(".orb-a"), orbB = document.querySelector(".orb-b"),
      dragOffset = 0, ticking = false;
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    if (!reduced) {
      orbA.style.transform = "translateY(" + window.scrollY * .12 + "px)";
      orbB.style.transform = "translateY(" + window.scrollY * -.08 + "px)";
      var r = showcase.getBoundingClientRect();
      var total = showcase.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      var travel = Math.max(0, strip.scrollWidth - window.innerWidth);
      var x = Math.min(travel, Math.max(0, p * travel + dragOffset));
      strip.style.transform = "translateX(" + (-x) + "px)";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* Drag the strip (adds to scroll-driven position) */
  var dragging = false, dragStartX = 0, dragStartOffset = 0;
  strip.addEventListener("pointerdown", function (e) {
    dragging = true; dragStartX = e.clientX; dragStartOffset = dragOffset;
    strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    dragOffset = dragStartOffset - (e.clientX - dragStartX);
    onScroll();
  });
  ["pointerup", "pointercancel"].forEach(function (ev) {
    strip.addEventListener(ev, function () { dragging = false; });
  });
})();
