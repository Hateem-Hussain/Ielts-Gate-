// Engnovate: tests are for registered students only (spec — no anonymous attempts).
// If there is no session, send the visitor to the auth page and bring them back after.
(function () {
  try {
    if (!localStorage.getItem("engnovate_session")) {
      var next = encodeURIComponent(location.pathname.split("/").pop() + location.hash);
      location.replace("auth.html?next=" + next);
    }
  } catch (e) { /* storage unavailable — let the page load */ }
})();
