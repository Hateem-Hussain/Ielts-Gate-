// Hateem IELTS Learning: only the My Progress dashboard needs a login (user decision
// 2026-11-29). Tests, the exam screen and results are open to everyone.
// If there is no session, send the visitor to the auth page and bring them back after.
(function () {
  try {
    if (!localStorage.getItem("engnovate_session")) {
      var next = encodeURIComponent(location.pathname.split("/").pop() + location.hash);
      location.replace("auth.html?next=" + next);
    }
  } catch (e) { /* storage unavailable - let the page load */ }
})();
