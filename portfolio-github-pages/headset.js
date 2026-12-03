/* =====================================================================
   headset.js — interactive low-poly "hologram" VR headset (About section)
   Raw WebGL, fully procedural, under 1,000 triangles, no textures / model files.

   Look: dark faceted flat-shaded panels + glowing cyan edge lines,
   a scan-line sweeping up the model, and a holo ring on the floor.

   Behaviour
   - Spins slowly in a loop.
   - Mouse hover: slows, leans toward the cursor, edges glow brighter.
   - Drag (mouse / touch): rotate freely, with inertia on release.
   - Click / tap: lenses + light strip pulse.
   - Renders only while on screen; one static frame for reduced motion.
   - No WebGL? The panel hides and the text goes full width.
   ===================================================================== */
(function () {
  "use strict";
  var box = document.getElementById("vr"), cv = document.getElementById("vr-canvas");
  if (!box || !cv) return;
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function bail() { box.hidden = true; box.parentNode.classList.add("single"); }
  var gl = null;
  try { gl = cv.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true, depth: true }); } catch (e) {}
  if (!gl) return bail();

  /* ---------- shaders ---------- */
  var VS_T = "attribute vec3 a_pos,a_nrm;uniform mat4 u_mvp,u_model;uniform mat3 u_nm;varying vec3 v_n,v_w;" +
    "void main(){v_w=(u_model*vec4(a_pos,1.)).xyz;v_n=u_nm*a_nrm;gl_Position=u_mvp*vec4(a_pos,1.);}";
  var FS_T = "precision mediump float;uniform vec3 u_col,u_emis,u_eye;uniform float u_spec,u_glow,u_scan;varying vec3 v_n,v_w;" +
    "void main(){vec3 N=normalize(v_n),V=normalize(u_eye-v_w);" +
    "vec3 L1=normalize(vec3(.5,.9,.6)),L2=normalize(vec3(-.9,.1,.4));" +
    "float d1=max(dot(N,L1),0.),d2=max(dot(N,L2),0.);" +
    "vec3 c=u_col*(.4+.95*d1)+vec3(.05,.1,.3)*d2*(u_col.b*6.+.25);" +
    "c+=mix(vec3(.07,.02,.18),vec3(0.,.15,.2),smoothstep(-1.4,1.4,v_w.y))*.6;" +
    "vec3 H=normalize(L1+V);float sp=pow(max(dot(N,H),0.),mix(12.,120.,u_spec))*u_spec;" +
    "float fr=pow(1.-max(dot(N,V),0.),2.5);float sc=exp(-pow((v_w.y-u_scan)*5.,2.));" +
    "c+=vec3(.7,.92,1.)*sp+vec3(.02,.71,.83)*fr*(.5+u_glow)+u_emis*(1.+u_glow*1.3)+vec3(0.,.75,.9)*sc*.45;" +
    "gl_FragColor=vec4(c,1.);}";
  var VS_L = "attribute vec3 a_pos;uniform mat4 u_mvp,u_model;varying vec3 v_w;" +
    "void main(){v_w=(u_model*vec4(a_pos,1.)).xyz;gl_Position=u_mvp*vec4(a_pos,1.);}";
  var FS_L = "precision mediump float;uniform vec3 u_lc;uniform float u_la,u_scan;varying vec3 v_w;" +
    "void main(){float sc=exp(-pow((v_w.y-u_scan)*5.,2.));gl_FragColor=vec4(u_lc*(1.+sc*2.2),u_la*(1.+sc*1.6));}";
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; }
  function prog(vs, fs, names) {
    var a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs); if (!a || !b) return null;
    var p = gl.createProgram(); gl.attachShader(p, a); gl.attachShader(p, b);
    names.forEach(function (n, i) { gl.bindAttribLocation(p, i, n); }); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(p)); return null; }
    p.u = {}; ["u_mvp", "u_model", "u_nm", "u_col", "u_emis", "u_eye", "u_spec", "u_glow", "u_scan", "u_lc", "u_la"].forEach(function (n) { p.u[n] = gl.getUniformLocation(p, n); });
    return p;
  }
  var PT = prog(VS_T, FS_T, ["a_pos", "a_nrm"]), PL = prog(VS_L, FS_L, ["a_pos"]);
  if (!PT || !PL) return bail();

  /* ---------- matrices (column-major) ---------- */
  function mul(a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function persp(f, a, n, r) { var t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]); }
  function look(e, c) {
    var zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], zl = Math.hypot(zx, zy, zz); zx /= zl; zy /= zl; zz /= zl;
    var xx = zz, xz = -zx, xl = Math.hypot(xx, xz); xx /= xl; xz /= xl;
    var yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
    return new Float32Array([xx, yx, zx, 0, 0, yy, zy, 0, xz, yz, zz, 0, -(xx * e[0] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1]);
  }
  function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }
  function rotX(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  function rotZ(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
  function trans(x, y, z) { var m = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); m[12] = x; m[13] = y; m[14] = z; return m; }

  /* ---------- tiny geometry kit: faceted lofts, caps, ribbons, boxes ---------- */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function unit(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function face(T, p, q, r, out) {                                   /* one flat-shaded triangle, normal forced outward */
    var n = cross(sub(q, p), sub(r, p));
    if (dot(n, out) < 0) { var t = q; q = r; r = t; n = [-n[0], -n[1], -n[2]]; }
    n = unit(n); T.push(p[0], p[1], p[2], n[0], n[1], n[2], q[0], q[1], q[2], n[0], n[1], n[2], r[0], r[1], r[2], n[0], n[1], n[2]);
  }
  function rr(w, h, r, s) {                                          /* rounded-rectangle outline, s segments per corner */
    var P = [], cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (var c = 0; c < 4; c++) for (var k = 0; k <= s; k++) { var a = c * Math.PI / 2 + k / s * Math.PI / 2; P.push([cs[c][0] * (w - r) + Math.cos(a) * r, cs[c][1] * (h - r) + Math.sin(a) * r]); }
    return P;
  }
  function ringAt(outline, z, sx, sy) { return { pts: outline.map(function (p) { return [p[0] * sx, p[1] * sy, z]; }), c: [0, 0, z] }; }
  /* connect rings with quads. ringEvery: draw a cross-edge every Nth ring */
  function loft(rings, capA, capB, ringEvery) {
    var T = [], L = [], n = rings[0].pts.length, i, j;
    for (i = 0; i < rings.length - 1; i++) {
      var A = rings[i], B = rings[i + 1], ctr = [(A.c[0] + B.c[0]) / 2, (A.c[1] + B.c[1]) / 2, (A.c[2] + B.c[2]) / 2];
      for (j = 0; j < n; j++) {
        var j2 = (j + 1) % n, a = A.pts[j], b = A.pts[j2], c = B.pts[j2], d = B.pts[j];
        var out = sub([(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4, (a[2] + b[2] + c[2] + d[2]) / 4], ctr);
        face(T, a, b, c, out); face(T, a, c, d, out); L.push(a, d);
      }
    }
    rings.forEach(function (r, k) { if (ringEvery && k % ringEvery) return; for (var m = 0; m < n; m++) L.push(r.pts[m], r.pts[(m + 1) % n]); });
    function cap(R, o) { for (var m = 0; m < n; m++) face(T, R.c, R.pts[m], R.pts[(m + 1) % n], o); }
    var last = rings.length - 1;
    if (capA) cap(rings[0], [0, 0, Math.sign(rings[0].c[2] - rings[1].c[2]) || -1]);
    if (capB) cap(rings[last], [0, 0, Math.sign(rings[last].c[2] - rings[last - 1].c[2]) || 1]);
    return { T: T, L: L };
  }
  function ribbon(path, segs, rN, rB, ref) {                          /* flat band along a path */
    var rings = [], h = .0015;
    for (var i = 0; i <= segs; i++) {
      var u = i / segs, p = path(u), t = unit(sub(path(u + h), path(u - h))), n = unit(cross(t, ref)), b = cross(t, n);
      rings.push({ c: p, pts: [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(function (s) { return [p[0] + n[0] * s[0] * rN + b[0] * s[1] * rB, p[1] + n[1] * s[0] * rN + b[1] * s[1] * rB, p[2] + n[2] * s[0] * rN + b[2] * s[1] * rB]; }) });
    }
    return rings;
  }
  function circle(r, n) { var P = []; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; P.push([Math.cos(a) * r, Math.sin(a) * r]); } return P; }
  function boxMesh(w, h, d) { var o = rr(w / 2, h / 2, 0.0001, 1); o = [[w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]]; return loft([ringAt(o, -d / 2, 1, 1), ringAt(o, d / 2, 1, 1)], true, true); }

  function gpu(m) {
    var o = { tn: m.T.length / 6, ln: m.L.length * 2 / 3 };
    if (m.T.length) { o.tv = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, o.tv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.T), gl.STATIC_DRAW); }
    if (m.L.length) { var f = []; m.L.forEach(function (p) { f.push(p[0], p[1], p[2]); }); o.ln = m.L.length; o.lv = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, o.lv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(f), gl.STATIC_DRAW); }
    return o;
  }

  /* ---------- assemble the headset ---------- */
  var CZ = .9, STEEL = [.055, .06, .085], FABRIC = [.1, .105, .14], NONE = [0, 0, 0], CY = [0, .7, .85], EDGE = [.02, .71, .83];
  var O = [];
  function add(m, x, y, z, o) { o = o || {}; var g = gpu(m); O.push({ g: g, t: [x, y, z + CZ], col: o.col || STEEL, emis: o.emis || NONE, spec: o.spec || 0, la: o.la == null ? .5 : o.la, lc: o.lc || EDGE, dyn: o.dyn, noTri: o.noTri }); }
  var OUT = rr(1.5, .75, .42, 3);
  /* visor shell: chamfered front, tapering to the face */
  add(loft([[.78, .88, .83], [.70, .97, .95], [.2, 1, 1], [-.3, .97, .97], [-.62, .88, .84]].map(function (s) { return ringAt(OUT, s[0], s[1], s[2]); }), false, true), 0, 0, 0, { spec: .6, la: .55 });
  /* glossy front glass, framed by a glowing outline */
  var gl0 = ringAt(OUT, .785, .86, .78); add(loft([gl0, ringAt(OUT, .79, .84, .76)], false, true), 0, 0, 0, { col: [.012, .015, .03], emis: [0, .018, .04], spec: 1, la: .85 });
  /* soft face cushion */
  add(loft([[-.62, .86, .82], [-.8, .88, .84], [-1.0, .8, .76]].map(function (s) { return ringAt(OUT, s[0], s[1], s[2]); }), false, true), 0, 0, 0, { col: [.085, .09, .12], spec: .1, la: .18 });
  /* lenses (visible when it turns) */
  [-.62, .62].forEach(function (x) { add(loft([ringAt(circle(.46, 14), -1.0, 1, 1), ringAt(circle(.42, 14), -1.14, 1, 1)], false, true), x, 0, 0, { col: [.01, .03, .07], emis: [0, .05, .1], spec: 1, la: 1, lc: [.1, .85, 1], dyn: 1 }); });
  /* thin light strip along the bottom edge of the glass */
  add(boxMesh(1.7, .022, .02), 0, -.605, .8, { col: CY, emis: [0, .45, .55], la: 0, dyn: 1 });
  /* hinges + straps */
  [-1.5, 1.5].forEach(function (x) { add(boxMesh(.16, .56, .5), x, 0, -.35, { spec: .4, la: .4 }); });
  add(loft(ribbon(function (u) { var a = u * Math.PI * 2; return [1.5 * Math.cos(a), 0, -1.2 + 1.2 * Math.sin(a)]; }, 36, .035, .2, [0, 1, 0]), false, false, 3), 0, 0, 0, { col: FABRIC, la: .26 });
  add(loft(ribbon(function (u) { return [0, .75 * (1 - u) + 1.15 * Math.sin(Math.PI * u), .1 - 2.65 * u]; }, 20, .035, .17, [1, 0, 0]), false, false, 3), 0, 0, 0, { col: FABRIC, la: .26 });

  /* holo ring on the floor (not part of the spinning model) */
  var FL = []; (function () {
    [2.15, 2.7].forEach(function (r) { for (var i = 0; i < 64; i++) { var a = i / 64 * Math.PI * 2, b = (i + 1) / 64 * Math.PI * 2; FL.push([Math.cos(a) * r, 0, Math.sin(a) * r], [Math.cos(b) * r, 0, Math.sin(b) * r]); } });
    for (var i = 0; i < 48; i++) { var a = i / 48 * Math.PI * 2, r0 = 2.15, r1 = i % 4 ? 2.3 : 2.45; FL.push([Math.cos(a) * r0, 0, Math.sin(a) * r0], [Math.cos(a) * r1, 0, Math.sin(a) * r1]); }
  })();
  var FLG = gpu({ T: [], L: FL });

  /* ---------- state + input ---------- */
  var yaw = .7, pitch = -.14, roll = 0, vel = 0, tiltX = 0, tiltY = 0, hov = 0, glow = 0, pulse = 0;
  var tx = 0, ty = 0, over = false, drag = false, moved = 0, lx = 0;
  cv.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") over = true; box.classList.add("used"); });
  cv.addEventListener("pointerleave", function () { over = false; tx = ty = 0; });
  cv.addEventListener("pointermove", function (e) {
    if (drag) { var dx = e.clientX - lx; lx = e.clientX; yaw += dx * .012; vel = dx * .012 * 60; moved += Math.abs(dx); }
    else if (e.pointerType === "mouse") { var r = cv.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1; }
  });
  cv.addEventListener("pointerdown", function (e) { drag = true; moved = 0; lx = e.clientX; vel = 0; box.classList.add("drag", "used"); try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  function release() { if (!drag) return; drag = false; box.classList.remove("drag"); if (moved < 5) pulse = 1; }
  cv.addEventListener("pointerup", release); cv.addEventListener("pointercancel", release);

  /* ---------- sizing + draw ---------- */
  var W = 0, Hh = 0, EYE = [0, .8, 7.4];
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
    if (!w || (w === W && h === Hh)) return; W = w; Hh = h; cv.width = w; cv.height = h; gl.viewport(0, 0, w, h);
  }
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0);
  function draw(time) {
    size(); if (!W) return;
    var VP = mul(persp(.62, W / Hh, .5, 40), look(EYE, [0, 0, 0])), bob = Math.sin(time * 1.1) * .05, scan = -1.7 + ((time * .6) % 4.2);
    var G = mul(trans(0, bob, 0), mul(rotY(yaw + tiltX), mul(rotX(pitch + tiltY), rotZ(roll))));
    var nm = new Float32Array([G[0], G[1], G[2], G[4], G[5], G[6], G[8], G[9], G[10]]), k, o, model;
    gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    /* 1) solid faceted faces */
    gl.useProgram(PT); var u = PT.u;
    gl.disable(gl.BLEND); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
    gl.uniform3fv(u.u_eye, EYE); gl.uniformMatrix3fv(u.u_nm, false, nm); gl.uniform1f(u.u_scan, scan);
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
    for (k = 0; k < O.length; k++) {
      o = O[k]; if (!o.g.tv) continue; model = mul(G, trans(o.t[0], o.t[1], o.t[2]));
      gl.uniformMatrix4fv(u.u_model, false, model); gl.uniformMatrix4fv(u.u_mvp, false, mul(VP, model));
      gl.uniform3fv(u.u_col, o.col); gl.uniform3fv(u.u_emis, o.emis); gl.uniform1f(u.u_spec, o.spec);
      gl.uniform1f(u.u_glow, glow * (o.emis === NONE ? .5 : 1) + (o.dyn ? pulse * 1.3 : 0));
      gl.bindBuffer(gl.ARRAY_BUFFER, o.g.tv); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.TRIANGLES, 0, o.g.tn);
    }

    /* 2) glowing edge lines (additive, depth-tested so hidden edges stay hidden) */
    gl.useProgram(PL); u = PL.u; gl.disableVertexAttribArray(1); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE); gl.depthMask(false);
    gl.uniform1f(u.u_scan, scan);
    for (k = 0; k < O.length; k++) {
      o = O[k]; if (!o.g.lv || o.la <= 0) continue; model = mul(G, trans(o.t[0], o.t[1], o.t[2]));
      gl.uniformMatrix4fv(u.u_model, false, model); gl.uniformMatrix4fv(u.u_mvp, false, mul(VP, model));
      gl.uniform3fv(u.u_lc, o.lc); gl.uniform1f(u.u_la, o.la * (1 + glow * .9 + (o.dyn ? pulse * 1.5 : 0)));
      gl.bindBuffer(gl.ARRAY_BUFFER, o.g.lv); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
      gl.drawArrays(gl.LINES, 0, o.g.ln);
    }
    model = mul(trans(0, -1.5, 0), rotY(time * .15));                     /* floor ring */
    gl.uniformMatrix4fv(u.u_model, false, model); gl.uniformMatrix4fv(u.u_mvp, false, mul(VP, model));
    gl.uniform3fv(u.u_lc, EDGE); gl.uniform1f(u.u_la, .32 + glow * .3);
    gl.bindBuffer(gl.ARRAY_BUFFER, FLG.lv); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0); gl.drawArrays(gl.LINES, 0, FLG.ln);
  }

  /* ---------- loop: only while visible ---------- */
  var raf = 0, last = 0, T = 0;
  function frame(t) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min((t - (last || t)) / 1000, .05); last = t; T += dt;
    var e = Math.min(dt * 5, 1);
    hov += ((over ? 1 : 0) - hov) * Math.min(dt * 6, 1);
    glow += (hov * .9 - glow) * e; pulse *= Math.pow(.02, dt);
    if (!drag) { yaw += vel * dt; vel *= Math.pow(.04, dt); if (Math.abs(vel) < .25) yaw += dt * (.5 - .36 * hov); }
    tiltX += (tx * .55 * hov - tiltX) * e; tiltY += (ty * .3 * hov - tiltY) * e; roll += (-tx * .08 * hov - roll) * e;
    draw(T);
  }
  function start() { if (!raf && !RM) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  new IntersectionObserver(function (en) { if (en[0].isIntersecting) { start(); if (RM) draw(1.2); } else stop(); }, { rootMargin: "80px" }).observe(box);
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : (box.getBoundingClientRect().top < innerHeight && start()); });
  addEventListener("resize", function () { if (RM) draw(1.2); });
  cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); stop(); });
  if (RM) draw(1.2);
})();
