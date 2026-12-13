// Follower ring: an orange circle that trails the mouse. Over anything clickable it grows,
// its inside turns darker orange and its outline becomes a thick white ring.
// Only on computers with a mouse (phones and tablets keep their normal behaviour),
// and it follows without delay for visitors who have reduced motion switched on.
(function () {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var ring = document.createElement("div"); ring.className = "ring"; ring.setAttribute("aria-hidden", "true");
  document.body.appendChild(ring);
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CLICKABLE = "a, button, [data-report], [role='button'], summary, .mm-node, .cs-slide:not(.on), .me, label, select, input[type='submit']";
  var mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY; ring.classList.add("show");
    ring.classList.toggle("big", !!e.target.closest(CLICKABLE));
  });
  document.addEventListener("mouseleave", function () { ring.classList.remove("show"); });   // mouse left the window
  (function loop() {
    var k = calm ? 1 : 0.18;                    // how quickly the ring catches up with the mouse
    rx += (mx - rx) * k; ry += (my - ry) * k;
    ring.style.transform = "translate(" + rx + "px," + ry + "px)";
    requestAnimationFrame(loop);
  })();
})();
