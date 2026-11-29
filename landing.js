// Hateem IELTS Learning landing page behaviour
"use strict";
// Swap in the owner's supplied images (assets-data.js) where provided.
if (window.ASSET_DATA) {
  document.querySelectorAll("img[data-asset]").forEach(img => {
    const src = window.ASSET_DATA[img.dataset.asset];
    if (src) img.src = src;
  });
}
// The navbar profile icon and dropdown are handled by nav-auth.js.
// WhatsApp buttons - number comes from config.js only (never hardcoded here).
function openWhatsApp() {
  const cfg = window.ENGNOVATE_CONFIG || {};
  if (cfg.WHATSAPP_NUMBER) {
    const text = encodeURIComponent(cfg.WHATSAPP_MESSAGE || "Hello, I want to know more about IELTS mock tests.");
    window.open(`https://wa.me/${cfg.WHATSAPP_NUMBER}?text=${text}`, "_blank");
  } else {
    alert("Our WhatsApp number is being added today. Please check back in a little while.");
  }
}
["wa-btn", "wa-btn-2"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", openWhatsApp);
});
// Newsletter (front-end list until a mail service is connected).
const nlForm = document.getElementById("nl-form");
if (nlForm) nlForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("nl-email").value.trim();
  const list = JSON.parse(localStorage.getItem("engnovate_newsletter") || "[]");
  if (email && !list.includes(email)) { list.push(email); localStorage.setItem("engnovate_newsletter", JSON.stringify(list)); }
  document.getElementById("nl-msg").hidden = false;
  nlForm.reset();
});
