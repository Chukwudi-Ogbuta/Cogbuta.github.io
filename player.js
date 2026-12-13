// Our own video controls (instead of the browser's grey ones), so the player matches the site
// and shows the site's pointer. Works for every <video data-player>: a big orange play button,
// then a slim bar with play/pause, an orange progress line you can click or drag, the time,
// subtitles on/off, sound on/off and full screen. Keyboard: space/k play, m mute, f full screen, arrows seek.
(function () {
  var ICON = {
    play:  '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    vol:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    mute:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    cc:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M10.5 10.2a2.3 2.3 0 1 0 0 3.6M17 10.2a2.3 2.3 0 1 0 0 3.6" stroke-linecap="round"/></svg>',
    full:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'
  };
  function time(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

  document.querySelectorAll("video[data-player]").forEach(function (v) {
    v.removeAttribute("controls");
    var box = document.createElement("div"); box.className = "vp";
    v.parentNode.insertBefore(box, v); box.appendChild(v);
    box.insertAdjacentHTML("beforeend",
      '<button type="button" class="vp-big" aria-label="Play"><i>' + ICON.play + '</i><span>' + (v.dataset.label || "Play") + '</span></button>' +
      '<div class="vp-bar">' +
        '<button type="button" class="vp-btn vp-play" aria-label="Play">' + ICON.play + '</button>' +
        '<div class="vp-track" role="slider" aria-label="Video progress" tabindex="0"><div class="vp-fill"></div><div class="vp-knob"></div></div>' +
        '<span class="vp-time">0:00 / 0:00</span>' +
        '<button type="button" class="vp-btn vp-cc on" aria-label="Subtitles">' + ICON.cc + '</button>' +
        '<button type="button" class="vp-btn vp-vol" aria-label="Sound">' + ICON.vol + '</button>' +
        '<button type="button" class="vp-btn vp-full" aria-label="Full screen">' + ICON.full + '</button>' +
      '</div>');
    var big = box.querySelector(".vp-big"), play = box.querySelector(".vp-play"), track = box.querySelector(".vp-track"),
        fill = box.querySelector(".vp-fill"), knob = box.querySelector(".vp-knob"), tm = box.querySelector(".vp-time"),
        cc = box.querySelector(".vp-cc"), vol = box.querySelector(".vp-vol"), full = box.querySelector(".vp-full");

    function toggle() { if (v.paused) v.play(); else v.pause(); }
    function paint() {
      var p = v.duration ? v.currentTime / v.duration : 0;
      fill.style.width = (p * 100) + "%"; knob.style.left = (p * 100) + "%";
      tm.textContent = time(v.currentTime) + " / " + time(v.duration);
    }
    big.onclick = toggle; play.onclick = toggle; v.addEventListener("click", toggle);
    v.addEventListener("play", function () { box.classList.add("playing", "started"); play.innerHTML = ICON.pause; play.setAttribute("aria-label", "Pause"); });
    v.addEventListener("pause", function () { box.classList.remove("playing"); play.innerHTML = ICON.play; play.setAttribute("aria-label", "Play"); });
    v.addEventListener("ended", function () { box.classList.remove("playing"); });
    v.addEventListener("timeupdate", paint); v.addEventListener("loadedmetadata", paint);

    // clicking or dragging on the line jumps to that point
    function seek(e) { var r = track.getBoundingClientRect(); var x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); if (v.duration) v.currentTime = x * v.duration; paint(); }
    track.addEventListener("pointerdown", function (e) { track.setPointerCapture(e.pointerId); seek(e);
      track.onpointermove = seek; track.onpointerup = function () { track.onpointermove = null; }; });
    track.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") v.currentTime += 5; if (e.key === "ArrowLeft") v.currentTime -= 5; });

    // subtitles on/off: whichever subtitle track the page chose stays the one shown
    cc.onclick = function () {
      var on = !cc.classList.contains("on"); cc.classList.toggle("on", on);
      [].forEach.call(v.textTracks, function (t) { if (on) { if (t.mode === "hidden" && t._was) t.mode = "showing"; } else if (t.mode === "showing") { t._was = true; t.mode = "hidden"; } });
    };
    vol.onclick = function () { v.muted = !v.muted; vol.innerHTML = v.muted ? ICON.mute : ICON.vol; vol.classList.toggle("off", v.muted); };
    full.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else (box.requestFullscreen || box.webkitRequestFullscreen).call(box); };
    box.tabIndex = -1;
    box.addEventListener("keydown", function (e) {
      if (e.target === track) return;
      if (e.key === " " || e.key === "k") { e.preventDefault(); toggle(); }
      if (e.key === "m") vol.click(); if (e.key === "f") full.click();
    });
    // subtitles sit at the very bottom as normal; they only move up while the control bar is showing
    // (video paused, or the mouse over the video), so they are never hidden behind it
    function barShowing() { return box.classList.contains("started") && (v.paused || box.matches(":hover")); }
    function place() {
      var line = barShowing() ? -4 : "auto";
      [].forEach.call(v.textTracks, function (t) { if (t.cues) [].forEach.call(t.cues, function (c) { c.snapToLines = true; c.line = line; }); });
    }
    [].forEach.call(v.querySelectorAll("track"), function (tr) { tr.addEventListener("load", place); });
    ["play", "pause", "loadedmetadata"].forEach(function (ev) { v.addEventListener(ev, place); });
    box.addEventListener("mouseenter", place); box.addEventListener("mouseleave", function () { setTimeout(place, 0); });
    setTimeout(place, 1500);
    paint();
  });
})();
