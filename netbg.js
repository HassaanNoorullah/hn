/* Full-page cyan network background. One fixed canvas behind every section,
   cheap (capped DPR, modest point count, pauses off-screen/hidden/reduced-motion). */
(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (rm) return;
  var c = document.createElement("canvas"); c.id = "netbg"; document.body.prepend(c);
  var x = c.getContext("2d", { alpha: true });
  var FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var DPR = Math.min(devicePixelRatio || 1, 1.25);
  var W = 0, H = 0, pts = [], mx = -999, my = -999, run = true, seen = true;

  function size() {
    W = innerWidth; H = innerHeight; c.width = W * DPR; c.height = H * DPR; x.setTransform(DPR, 0, 0, DPR, 0, 0);
    var n = Math.round(Math.max(22, Math.min(46, W * H / 32000)));
    pts.length = 0;
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 });
  }
  function frame() {
    if (!run) return;
    x.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      x.fillStyle = "rgba(6,182,212,.5)"; x.fillRect(p.x - 1, p.y - 1, 2, 2);
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 15600) { x.strokeStyle = "rgba(6,182,212," + (.16 * (1 - d / 15600)).toFixed(3) + ")"; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      }
      if (FINE && mx >= 0) { var ex = p.x - mx, ey = p.y - my, e = ex * ex + ey * ey; if (e < 20000) { x.strokeStyle = "rgba(103,232,249," + (.4 * (1 - e / 20000)).toFixed(3) + ")"; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(mx, my); x.stroke(); } }
    }
    requestAnimationFrame(frame);
  }
  function go() { var want = seen && !document.hidden; if (want && !run) { run = true; frame(); } else if (!want) run = false; }
  size();
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 200); });
  if (FINE) addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener("visibilitychange", go);
  new IntersectionObserver(function (en) { seen = en[0].isIntersecting; go(); }).observe(document.body);
  frame();
})();
