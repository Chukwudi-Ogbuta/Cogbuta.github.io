// Soft interface sounds, like on jdegrafthinson.com: a light "tick" when the mouse lands on something
// you can click, and a soft "pop" when something opens (photo links, skill cards).
// The sounds are made by the browser itself (Web Audio), so there are no sound files to download.
// Browsers only allow sound after the visitor's first click or key press, so the page is silent until then.
// A speaker button in the top bar turns the sounds on or off; the choice is remembered in this browser.
(function () {
  var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  var ctx = null, last = 0, on = true;
  try { on = localStorage.getItem("snd") !== "off"; } catch (e) {}

  // start the audio engine on the visitor's first click, tap or key press (browser rule: hovering and
  // scrolling do not count). Until then the speaker button shows as "waiting" so it never claims to be on while silent.
  var firstPressOnButton = false;   // the very first press was on the speaker itself: that press means "sound on", not "toggle"
  var pressed = false;
  function unlock(e) {
    if (!pressed) { pressed = true; firstPressOnButton = !live() && !!(e && e.target && e.target.closest && e.target.closest(".snd")); }
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume().then(paint, paint); else paint();
  }
  // some browsers already allow sound for a site the visitor has used before: try straight away
  try { ctx = new AC(); if (ctx.state === "suspended") ctx.resume().then(function () { paint(); }, function () {}); } catch (e) { ctx = null; }
  ["pointerdown", "mousedown", "click", "keydown", "touchend"].forEach(function (ev) { window.addEventListener(ev, unlock, { passive: true, capture: true }); });

  // one short tone: frequency slides from f1 to f2, volume fades out quickly
  function tone(f1, f2, dur, vol, type) {
    var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function play(kind) {
    if (!on || !ctx || ctx.state !== "running") return;
    var now = performance.now(); if (now - last < 70) return; last = now;   // never a machine-gun of sounds
    if (kind === "pop") { tone(520, 880, 0.11, 0.06, "sine"); setTimeout(function () { tone(880, 1320, 0.07, 0.03, "sine"); }, 45); }
    else tone(1500, 1100, 0.045, 0.025, "triangle");
  }

  // what makes which sound
  var POP = ".me, .pillars .pc > button";
  var TICK = ".btn, nav a, .lang button, .cs-dots button, .cs-arrow, .pcard .go, .me .soc, .proj summary, .proj .links a, .proj .links button, .tl-go, .clock, .snd";
  document.addEventListener("mouseover", function (e) {
    var el = e.target.closest(POP + "," + TICK); if (!el) return;
    if (el.contains(e.relatedTarget)) return;                     // still inside the same element: stay quiet
    play(el.matches(POP) ? "pop" : "tick");
  });
  // on phones there is no hover, so the pop plays when a card is tapped open
  document.addEventListener("click", function (e) { if (e.target.closest(POP) && matchMedia("(hover: none)").matches) play("pop"); });

  // the speaker button in the top bar
  var b = document.querySelector(".snd");
  function live() { return !!ctx && ctx.state === "running"; }
  // three looks: on (waves), off (cross), and on-but-waiting-for-a-click (waves, softly pulsing to invite a click)
  function paint() { if (!b) return; b.classList.toggle("off", !on); b.classList.toggle("wait", on && !live()); b.setAttribute("aria-pressed", on && live() ? "true" : "false"); }
  if (!b) return;
  b.addEventListener("click", function () {
    var wasWaiting = firstPressOnButton; firstPressOnButton = false;
    unlock();
    if (wasWaiting && !on) wasWaiting = false;                    // muted earlier in this browser: the press turns it on
    if (!wasWaiting) { on = !on; try { localStorage.setItem("snd", on ? "on" : "off"); } catch (e) {} }
    paint(); if (on) setTimeout(function () { play("tick"); }, 60);
  });
  paint();
})();
