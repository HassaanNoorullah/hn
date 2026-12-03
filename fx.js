(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var FX = window.FX = {};
  document.documentElement.classList.add("js");

  var bar = document.createElement("div"); bar.id = "prog"; document.body.appendChild(bar);
  var tk = false;
  addEventListener("scroll", function () {
    if (tk) return; tk = true;
    requestAnimationFrame(function () { var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")"; tk = false; });
  }, { passive: true });

  /* Filter transition: cards glide to their new spot (FLIP), new cards rise in */
  FX.flip = function (fn) {
    if (rm || !document.body.animate) return fn();
    var old = {};
    all("#grid .card").forEach(function (c) { old[c.dataset.i] = c.getBoundingClientRect(); });
    fn();
    all("#grid .card").forEach(function (c, k) {
      var o = old[c.dataset.i], r = c.getBoundingClientRect();
      if (o) { var dx = o.left - r.left, dy = o.top - r.top; if (dx || dy) c.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 520, easing: EASE }); }
      else c.animate([{ opacity: 0, transform: "translateY(26px) scale(.95)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: k * 60, easing: EASE, fill: "backwards" });
    });
  };
  if (rm) return;

  /* Hero: staggered intro, perspective grid, particle mesh, cursor spotlight */
  var hero = $(".hero"), ins = $(".insp"), h1 = $("h1");
  h1.innerHTML = h1.textContent.split(" ").map(function (w, i) { return '<span class="w"><span style="animation-delay:' + (120 + i * 70) + 'ms">' + w + "</span></span>"; }).join(" ");
  [".status", ".hero .lead", ".hero .cta", ".hero .social", ".insp", ".tele"].forEach(function (s, i) { var e = $(s); if (e) { e.style.setProperty("--d", 350 + i * 110 + "ms"); e.classList.add("ld"); } });
  hero.insertAdjacentHTML("afterbegin", '<div class="hgrid"></div><canvas id="mesh" aria-hidden="true"></canvas><div class="spot"></div>');
  var cv = $("#mesh"), cx = cv.getContext("2d"), spot = $(".spot"), dpr = Math.min(devicePixelRatio || 1, 1.5);
  var W = 0, H = 0, pts = [], mx = -999, my = -999, sx = 0, sy = 0, px = 0, py = 0, run = false, seen = true;

  function size() {
    var r = hero.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = []; for (var i = 0, n = W < 700 ? 26 : 54; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32 });
  }
  function frame() {
    if (!run) return;
    var hov = mx >= 0, tx = hov ? mx : W * .7, ty = hov ? my : H * .3;
    sx += (tx - sx) * .08; sy += (ty - sy) * .08;
    spot.style.transform = "translate3d(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px,0)";
    px += ((hov ? (mx / W - .5) * 2 : 0) - px) * .06; py += ((hov ? (my / H - .5) * 2 : 0) - py) * .06;
    ins.style.transform = "perspective(1000px) rotateY(" + (px * 7).toFixed(2) + "deg) rotateX(" + (-py * 6).toFixed(2) + "deg)";
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      cx.fillStyle = "rgba(6,182,212,.75)"; cx.fillRect(p.x - 1, p.y - 1, 2, 2);
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 12100) { cx.strokeStyle = "rgba(6,182,212," + (.24 * (1 - d / 12100)).toFixed(3) + ")"; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke(); }
      }
      if (hov) { var ex = p.x - mx, ey = p.y - my, e = ex * ex + ey * ey; if (e < 22500) { cx.strokeStyle = "rgba(103,232,249," + (.55 * (1 - e / 22500)).toFixed(3) + ")"; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(mx, my); cx.stroke(); } }
    }
    requestAnimationFrame(frame);
  }
  function go() { var want = seen && !document.hidden; if (want && !run) { run = true; frame(); } else if (!want) run = false; }
  size();
  hero.addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener("pointerleave", function () { mx = my = -999; });
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 200); });
  document.addEventListener("visibilitychange", go);
  new IntersectionObserver(function (en) { seen = en[0].isIntersecting; go(); }).observe(hero);

  /* Engine telemetry: counter + decode text */
  function count(b) { var n = +b.dataset.count, t0 = performance.now(); (function s(t) { var k = Math.min((t - t0) / 1000, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + (b.dataset.suffix || ""); if (k < 1) requestAnimationFrame(s); })(t0); }
  function decode(b) { var t = b.textContent, n = 0, id = setInterval(function () { n += .7; b.textContent = t.split("").map(function (c, i) { return c === " " || i < n ? c : "01#/<>"[Math.random() * 6 | 0]; }).join(""); if (n >= t.length) { clearInterval(id); b.textContent = t; } }, 40); }
  var tele = $(".tele");
  if (tele) new IntersectionObserver(function (en, o) {
    if (!en[0].isIntersecting) return; o.disconnect();
    all(".tele b").forEach(function (b, i) { setTimeout(function () { b.dataset.count ? count(b) : decode(b); }, 600 + i * 170); });
  }, { threshold: .6 }).observe(tele);

  /* Scroll-triggered staggered reveals */
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (!x.isIntersecting) return; var el = x.target; io.unobserve(el); el.classList.add("in"); setTimeout(function () { el.classList.remove("rv", "in"); }, 1500); });
  }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  all("section>.wrap>.lead,.card,.job,.skills>div,.edu-card,.about-text,.vr,.contact").forEach(function (el) {
    el.style.setProperty("--d", ([].indexOf.call(el.parentNode.children, el) % 6) * 90 + "ms"); el.classList.add("rv"); io.observe(el);
  });

  /* Project cards: 3D tilt + cursor glow */
  var g = $("#grid");
  g.addEventListener("pointermove", function (e) {
    var c = e.target.closest(".card"); if (!c || e.pointerType === "touch") return;
    var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--ry", ((x - .5) * 10).toFixed(2) + "deg"); c.style.setProperty("--rx", ((.5 - y) * 8).toFixed(2) + "deg");
    c.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
  });
  g.addEventListener("pointerout", function (e) { var c = e.target.closest(".card"); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); } });
})();
