// Engnovate landing page behaviour
"use strict";
// If the student is logged in, turn the auth buttons into a profile menu.
(function () {
  let s = null;
  try { s = JSON.parse(localStorage.getItem("engnovate_session")); } catch (e) {}
  if (s && s.user) {
    const box = document.querySelector(".navauth");
    if (box) {
      box.innerHTML = "";
      const go = document.createElement("a");
      go.className = "btn solid"; go.href = "app.html";
      go.textContent = "My Tests — " + (s.user.name || s.user.email);
      const out = document.createElement("button");
      out.className = "btn ghost"; out.textContent = "Logout";
      out.addEventListener("click", () => { localStorage.removeItem("engnovate_session"); location.reload(); });
      box.append(go, out);
    }
  }
})();
// WhatsApp button — number comes from config.js only (never hardcoded here).
document.getElementById("wa-btn").addEventListener("click", () => {
  const cfg = window.ENGNOVATE_CONFIG || {};
  if (cfg.WHATSAPP_NUMBER) {
    const text = encodeURIComponent(cfg.WHATSAPP_MESSAGE || "Hello Engnovate");
    window.open(`https://wa.me/${cfg.WHATSAPP_NUMBER}?text=${text}`, "_blank");
  } else {
    alert("Our WhatsApp number is being added today. Please use the Mock Test library — or check back in a little while.");
  }
});
