(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var H = document.documentElement, $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var EASE = "cubic-bezier(.76,0,.24,1)", L = null;
  var FX2 = window.FX2 = { lock: function (on) { if (L) on ? L.stop() : L.start(); } };

  /* Smooth scroll (Lenis, bundled locally) */
  if (!rm && window.Lenis) {
    L = new Lenis({ lerp: .1 });
    (function raf(t) { L.raf(t); requestAnimationFrame(raf); })(performance.now());
    var md = $("#modal"); if (md) md.setAttribute("data-lenis-prevent", "");
  }

  /* Intro loader (once per visit) */
  var ld = $("#loader"), seen = false;
  try { seen = sessionStorage.getItem("seen"); sessionStorage.setItem("seen", "1"); } catch (e) {}
  if (rm || seen || !ld) { if (ld) ld.remove(); }
  else {
    H.classList.add("loading"); if (L) L.stop();
    var t0 = performance.now(), nb = $("#lc"), bar = $("#lbar");
    (function s(t) {
      var k = Math.min((t - t0) / 1300, 1), e = 1 - Math.pow(1 - k, 3);
      nb.textContent = Math.round(e * 100); bar.style.transform = "scaleX(" + e + ")";
      if (k < 1) return requestAnimationFrame(s);
      var a = ld.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 800, easing: EASE, fill: "forwards", delay: 150 });
      setTimeout(function () { H.classList.remove("loading"); }, 500);
      a.onfinish = function () { ld.remove(); if (L) L.start(); };
    })(t0);
  }

  /* Page transition: curtain wipe on section links */
  function wipe(label, mid) {
    var c = $("#curtain"); $("#ctext").textContent = label; c.style.visibility = "visible";
    var a = c.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 450, easing: EASE, fill: "forwards" });
    a.onfinish = function () {
      mid();
      var b = c.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 600, easing: EASE, delay: 120, fill: "forwards" });
      b.onfinish = function () { c.style.visibility = "hidden"; a.cancel(); b.cancel(); };
    };
  }
  if (!rm) document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute("href"); if (id.length < 2) return;
    var t = $(id); if (!t) return; e.preventDefault();
    wipe(a.textContent.trim() || id.slice(1), function () { L ? L.scrollTo(t, { offset: -64, immediate: true }) : t.scrollIntoView(); });
  });

  /* Big text: scroll-scrubbed statement + masked heading reveals */
  var sp = $("#stmtp"), sw = [];
  if (sp && !rm) { sp.innerHTML = sp.textContent.split(" ").map(function (w) { return '<span class="sw">' + w + "</span>"; }).join(" "); sw = all(".sw"); }
  function scrub() {
    if (!sw.length) return;
    var r = sp.getBoundingClientRect(), n = sw.length, p = Math.min(Math.max((innerHeight * .9 - r.top) / (innerHeight * .55 + r.height), 0), 1);
    sw.forEach(function (w, i) { w.style.opacity = (.14 + .86 * Math.min(Math.max(p * (n + 6) - i, 0), 1)).toFixed(2); });
  }
  addEventListener("scroll", scrub, { passive: true }); scrub();
  if (!rm) {
    var hs = all("section h2");
    hs.forEach(function (h) { h.innerHTML = h.textContent.split(" ").map(function (w, i) { return '<span class="w"><span style="transition-delay:' + i * 70 + 'ms">' + w + "</span></span>"; }).join(" "); h.classList.add("sp"); });
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .4 });
    hs.forEach(function (h) { io.observe(h); });
  }

  /* Marquee: speeds up with scroll velocity */
  var rows = all(".mq").map(function (r) {
    var it = r.dataset.t.split("|").map(function (t) { return "<span>" + t + "</span><i></i>"; }).join("");
    r.innerHTML = '<div class="mt">' + it + it + it + it + "</div>";
    return { t: r.firstChild, dir: +r.dataset.dir || 1, x: 0, w: 0 };
  });
  function mw() { rows.forEach(function (o) { o.w = o.t.scrollWidth / 4; }); }
  mw(); addEventListener("resize", mw); if (document.fonts) document.fonts.ready.then(mw);
  if (!rm && rows.length) {
    var vis = true, last = scrollY, boost = 0;
    new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe($(".mqs"));
    (function m() {
      var y = scrollY, v = Math.abs(y - last); last = y; boost += (Math.min(v * .12, 14) - boost) * .1;
      if (vis) rows.forEach(function (o) { o.x -= o.dir * (.7 + boost); if (o.x <= -o.w) o.x += o.w; if (o.x > 0) o.x -= o.w; o.t.style.transform = "translate3d(" + o.x.toFixed(1) + "px,0,0)"; });
      requestAnimationFrame(m);
    })();
  }

  /* Custom cursor + magnetic buttons (mouse devices only) */
  if (fine && !rm) {
    H.classList.add("cur");
    document.body.insertAdjacentHTML("beforeend", '<div class="cd" aria-hidden="true"></div><div class="cr" aria-hidden="true"></div>');
    var cd = $(".cd"), cr = $(".cr"), cx = innerWidth / 2, cy = innerHeight / 2, rx = cx, ry = cy, mg = null, SEL = ".btn,.links a,.mono-logo,.filters button";
    document.addEventListener("pointermove", function (e) {
      cx = e.clientX; cy = e.clientY; cd.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      cd.style.opacity = cr.style.opacity = 1;
      var t = e.target.closest && e.target.closest("a,button,.card,[role=tab],.vr"); cr.classList.toggle("big", !!t);
      var m = e.target.closest && e.target.closest(SEL);
      if (m !== mg && mg) { mg.style.translate = ""; mg = null; }
      if (m) { mg = m; var r = m.getBoundingClientRect(); m.style.translate = ((cx - r.left - r.width / 2) * .3).toFixed(1) + "px " + ((cy - r.top - r.height / 2) * .35).toFixed(1) + "px"; }
    });
    document.addEventListener("mouseleave", function () { cd.style.opacity = cr.style.opacity = 0; });
    (function f() { rx += (cx - rx) * .18; ry += (cy - ry) * .18; cr.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)"; requestAnimationFrame(f); })();
  }
})();
(function () {
  var n = document.querySelector("nav"), b = n && n.querySelector(".burger"); if (!b) return;
  function set(o) { n.classList.toggle("open", o); b.setAttribute("aria-expanded", o); b.setAttribute("aria-label", o ? "Close menu" : "Open menu"); }
  b.addEventListener("click", function () { set(!n.classList.contains("open")); });
  n.addEventListener("click", function (e) { if (e.target.closest(".links a")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  addEventListener("resize", function () { if (innerWidth > 860) set(false); });
})();
