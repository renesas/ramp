/* Appearance toggle: Light / Dark / System.
 *
 * The saved choice is applied before first paint by the small inline snippet in
 * _templates/layout.html (extrahead), so there is no flash. This file only wires
 * the buttons. "System" = no data-theme attribute (tokens.css then follows
 * prefers-color-scheme).
 */
(function () {
  "use strict";
  var KEY = "ramp-theme";
  var root = document.documentElement;

  function saved() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "light" || v === "dark" ? v : "system";
    } catch (e) {
      return "system";
    }
  }

  function apply(mode) {
    if (mode === "light" || mode === "dark") {
      root.setAttribute("data-theme", mode);
    } else {
      root.removeAttribute("data-theme");
    }
    try {
      if (mode === "system") {
        localStorage.removeItem(KEY);
      } else {
        localStorage.setItem(KEY, mode);
      }
    } catch (e) {
      /* storage unavailable (private mode): the choice lasts for this page only */
    }
  }

  function init() {
    var buttons = document.querySelectorAll(".ramp-theme-toggle [data-ramp-mode]");
    function mark() {
      var current = saved();
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-ramp-mode") === current ? "true" : "false");
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        apply(b.getAttribute("data-ramp-mode"));
        mark();
      });
    });
    mark();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
