// Engnovate landing page behaviour
"use strict";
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
