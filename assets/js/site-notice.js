(function () {
  "use strict";

  var STORAGE_KEY = "trinitarian-order-site-notice-dismissed";
  var root = document.documentElement;
  var dismissed = false;

  try {
    dismissed = window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Storage can be unavailable; keep the notice visible.
  }

  if (dismissed) {
    root.classList.add("site-notice-dismissed");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var notice = document.getElementById("site-notice");
    var button = document.getElementById("site-notice-dismiss");
    if (!notice || !button) {
      return;
    }

    button.hidden = false;
    button.addEventListener("click", function () {
      notice.hidden = true;
      root.classList.add("site-notice-dismissed");
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage can be unavailable; the notice stays dismissed for this page view.
      }
      var brand = document.querySelector(".brand");
      if (brand) {
        brand.focus();
      }
    });
  });
})();
