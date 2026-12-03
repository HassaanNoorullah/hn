(function () {
  var T = window.TECH || [], rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var rows = [].slice.call(document.querySelectorAll(".tq"));
  if (!rows.length || !T.length) return;

  function file(name) { return /\.(svg|png|webp)$/i.test(name) ? name : name + ".svg"; }
  function item(t) {
    var ic = t.i
      ? '<span class="ti" style="-webkit-mask-image:url(assets/logos/' + esc(file(t.i)) + ');mask-image:url(assets/logos/' + esc(file(t.i)) + ')" aria-hidden="true"></span>'
      : '<span class="tm">' + esc(t.m || t.n.slice(0, 2)) + "</span>";
    return '<span class="ti-item" style="--c:' + esc(t.c || "#06B6D4") + '" title="' + esc(t.n) + '">' + ic + "<b>" + esc(t.n) + "</b></span>";
  }

  var half = Math.ceil(T.length / 2);
  var sets = [T.slice(0, half), T.slice(half)];
  var os = rows.map(function (r, k) {
    var html = (sets[k] || T).map(item).join("");
    if (rm) { r.classList.add("static"); r.innerHTML = html; return null; }
    r.innerHTML = '<div class="tt">' + html + html + html + html + "</div>";
    var o = { t: r.firstChild, dir: +r.dataset.dir || 1, x: 0, w: 0, hold: false };
    r.addEventListener("mouseenter", function () { o.hold = true; });
    r.addEventListener("mouseleave", function () { o.hold = false; });
    return o;
  }).filter(Boolean);
  if (!os.length) return;

  function mw() { os.forEach(function (o) { o.w = o.t.scrollWidth / 4; }); }
  mw(); addEventListener("resize", mw);
  if (document.fonts) document.fonts.ready.then(function () { setTimeout(mw, 100); });

  var vis = true, lastY = scrollY, boost = 0;
  new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(document.getElementById("tech") || rows[0]);
  (function m() {
    var y = scrollY, v = Math.abs(y - lastY); lastY = y;
    boost += (Math.min(v * .08, 8) - boost) * .1;
    if (vis) os.forEach(function (o) {
      if (o.hold) return;
      o.x -= o.dir * (.6 + boost);
      if (o.x <= -o.w) o.x += o.w;
      if (o.x > 0) o.x -= o.w;
      o.t.style.transform = "translate3d(" + o.x.toFixed(1) + "px,0,0)";
    });
    requestAnimationFrame(m);
  })();
})();
