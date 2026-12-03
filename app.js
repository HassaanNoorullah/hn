(function () {
  var S = window.SITE, P = (window.PROJECTS || []).slice();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var FILTERS = [["All",""],["VR / MR","VR / MR"],["AR / WebAR","AR / WebAR"],["WebGL","WebGL"],["Desktop","Desktop"],["Mobile","Mobile"]];
  var active = "";

  /* Turns a video link into something that can play inside the site.
     YouTube, Vimeo, Google Drive and Bunny Stream links are supported. */
  function media(u) {
    if (!u) return null;
    var m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
    if (m) {
      var y = "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0&modestbranding=1&playsinline=1";
      return { src: y, auto: y + "&autoplay=1", thumb: "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg" };
    }
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:[\/?&]h=|\/)?([0-9a-f]{8,})?/);
    if (m) {
      var v = "https://player.vimeo.com/video/" + m[1] + "?dnt=1" + (m[2] ? "&h=" + m[2] : "");
      return { src: v, auto: v + "&autoplay=1" };
    }
    m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (m) { var d = "https://drive.google.com/file/d/" + m[1] + "/preview"; return { src: d, auto: d }; }
    m = u.match(/^https:\/\/iframe\.mediadelivery\.net\/(?:embed|play)\/\d+\/[\w-]+/);
    if (m) { var b = m[0].replace("/play/", "/embed/") + "?preload=false"; return { src: b, auto: b + "&autoplay=true" }; }
    return null;
  }
  function vframe(m, p, auto) {
    return '<iframe src="' + esc(auto ? m.auto : m.src) + '" title="' + esc(p.title) + ' video" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  }
  function hue(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }
  function tags(a) { return (a || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join(""); }

  function card(p, i) {
    var h = hue(p.slug || p.title), vid = media(p.videoPreviewUrl), link = p.projectUrl || (vid ? "" : p.videoPreviewUrl);
    return '<article class="card" data-i="' + i + '">' +
      '<div class="thumb"' + (vid ? ' data-play="' + i + '"' : "") + ' style="--h:' + h + '"><span class="ph">' + esc(p.title.charAt(0)) + '</span>' +
      (p.thumbnail ? '<img src="' + esc(p.thumbnail) + '" alt="' + esc(p.title) + ' thumbnail" width="1280" height="720" loading="lazy" decoding="async">' : "") +
      (vid ? '<span class="pl" aria-hidden="true"><i></i></span>' : "") +
      '<span class="badge">' + esc(p.category) + "</span></div>" +
      '<div class="cbody"><h3>' + esc(p.title) + "</h3><p>" + esc(p.shortDescription) + '</p><div class="tags">' + tags(p.techStack) + "</div>" +
      '<div class="cact"><button class="btn ghost sm" data-open="' + i + '">Details</button>' +
      (vid ? '<button class="btn sm" data-play="' + i + '">▶ Watch video</button>' : link ? '<a class="btn sm" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">View Project ↗</a>' : "") + "</div></div></article>";
  }

  function renderGrid() {
    var list = P.map(function (p, i) { return [p, i]; }).filter(function (x) { return !active || x[0].category === active; })
      .sort(function (a, b) { return (b[0].featured ? 1 : 0) - (a[0].featured ? 1 : 0); });
    $("#grid").innerHTML = list.length ? list.map(function (x) { return card(x[0], x[1]); }).join("") : '<p class="empty">No projects in this category yet.</p>';
    document.querySelectorAll(".thumb img").forEach(function (img) { img.addEventListener("error", function () { img.remove(); }); });
  }

  function renderFilters() {
    $("#filters").innerHTML = FILTERS.map(function (f) {
      return '<button role="tab" aria-selected="' + (f[1] === active) + '" data-f="' + esc(f[1]) + '">' + f[0] + "</button>";
    }).join("");
  }

  function list(t, a) { return a && a.length ? "<h4>" + t + "</h4><ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }
  var md = $("#modal"), RM = matchMedia("(prefers-reduced-motion: reduce)").matches, shutting = false;
  function openModal(i, auto) {
    var p = P[i], d = p.fullDetails || {}, v = media(p.videoPreviewUrl), link = p.projectUrl;
    var vhtml = "";
    if (v) vhtml = '<div class="video">' + (v.thumb && !auto
      ? '<button type="button" class="vplay" data-vplay="' + i + '" aria-label="Play video: ' + esc(p.title) + '"><img src="' + esc(v.thumb) + '" alt="" decoding="async"><i class="pb"></i></button>'
      : vframe(v, p, true)) + "</div>";
    $("#mbody").innerHTML = vhtml +
      '<span class="badge static">' + esc(p.category) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.shortDescription) + "</p>" +
      '<dl class="spec"><div><dt>Role</dt><dd>' + esc(d.role || "") + "</dd></div><div><dt>Engine</dt><dd>" + esc(d.engine || "") + "</dd></div></dl>" +
      list("Key mechanics", d.keyMechanics) +
      '<div class="tags">' + tags(p.techStack) + '</div><div class="cact">' +
      (link ? '<a class="btn" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + (v ? "Visit project" : "Play / View Project") + " ↗</a>" : "") +
      (p.repoUrl ? '<a class="btn ghost" href="' + esc(p.repoUrl) + '" target="_blank" rel="noopener noreferrer">Source code ↗</a>' : "") + "</div>" +
      (v && p.videoPreviewUrl ? '<a class="vfallback" href="' + esc(p.videoPreviewUrl) + '" target="_blank" rel="noopener noreferrer">Video not loading? Open it in a new tab ↗</a>' : "");
    [].forEach.call($("#mbody").children, function (el, k) { el.style.setProperty("--i", k); });
    clearTimeout(closeT); md.removeEventListener("animationend", onEnd);
    shutting = false; md.classList.remove("closing");
    md.showModal(); md.scrollTop = 0; window.FX2 && FX2.lock(true);
  }
  var closeT = 0;
  function onEnd(e) { if (e.target === md && /^mOut|^sOut/.test(e.animationName)) finishClose(); }
  function finishClose() {
    clearTimeout(closeT); md.removeEventListener("animationend", onEnd);
    shutting = false; md.classList.remove("closing"); if (md.open) md.close();
  }
  function closeModal() {
    if (!md.open || shutting) return;
    if (RM) { finishClose(); return; }
    shutting = true; md.classList.add("closing");
    var f = md.querySelector("iframe"); if (f) f.src = "about:blank";
    md.addEventListener("animationend", onEnd); closeT = setTimeout(finishClose, 420);
  }

  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 2200); }
  function copyEmail() {
    var done = function () { toast("Email copied: " + S.email); };
    if (navigator.clipboard) navigator.clipboard.writeText(S.email).then(done, function () { prompt("Copy this email:", S.email); });
    else prompt("Copy this email:", S.email);
  }

  var names = { linkedin: "LinkedIn", github: "GitHub", itch: "Itch.io", x: "X" };
  document.querySelectorAll("[data-social]").forEach(function (el) {
    Object.keys(names).forEach(function (k) {
      if (S.links[k]) el.insertAdjacentHTML("beforeend", '<a href="' + esc(S.links[k]) + '" target="_blank" rel="noopener noreferrer">' + names[k] + "</a>");
    });
  });
  document.querySelectorAll("[data-mail]").forEach(function (a) { a.href = "mailto:" + S.email; a.textContent = a.dataset.mail || S.email; });
  document.querySelectorAll("[data-copy]").forEach(function (b) { b.addEventListener("click", copyEmail); });

  if (S.resume) {
    fetch(S.resume, { method: "HEAD" }).then(function (r) {
      if (!r.ok || !/pdf/i.test(r.headers.get("content-type") || "")) throw 0;
      document.querySelectorAll("[data-resume]").forEach(function (a) { a.href = S.resume; a.hidden = false; });
    }).catch(function () {});
  }

  $("#filters").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; active = b.dataset.f; var go = function () { renderFilters(); renderGrid(); }; window.FX ? FX.flip(go) : go(); });
  $("#grid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-open]"); if (b) return openModal(+b.dataset.open, false);
    b = e.target.closest("[data-play]"); if (b) openModal(+b.dataset.play, true);
  });
  md.addEventListener("click", function (e) {
    var pl = e.target.closest("[data-vplay]");
    if (pl) { var p = P[+pl.dataset.vplay], v = media(p.videoPreviewUrl); pl.parentNode.innerHTML = vframe(v, p, true); return; }
    if (e.target === md || e.target.closest("[data-close]")) closeModal();
  });
  md.addEventListener("cancel", function (e) { e.preventDefault(); closeModal(); });
  $("#modal").addEventListener("close", function () { $("#mbody").innerHTML = ""; window.FX2 && FX2.lock(false); });

  renderFilters(); renderGrid();
})();
