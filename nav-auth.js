// Shared navbar auth area: when the student is logged in, the Login / Sign Up
// buttons are replaced by a small round profile icon. Clicking it opens a
// dropdown with Dashboard, Profile, Mock Tests and Logout.
"use strict";
(function () {
  const box = document.querySelector(".navauth");
  if (!box) return;
  let s = null;
  try { s = JSON.parse(localStorage.getItem("engnovate_session")); } catch (e) {}
  if (!s || !s.user) return; // logged out: the static Login / Sign Up buttons stay
  const name = s.user.name || s.user.email || "Student";
  const initials = name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase() || "S";
  box.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "profilewrap";
  const btn = document.createElement("button");
  btn.className = "profilebtn";
  btn.type = "button";
  btn.title = name;
  btn.setAttribute("aria-label", "Your profile menu");
  btn.textContent = initials;
  const menu = document.createElement("div");
  menu.className = "profilemenu";
  menu.hidden = true;
  menu.innerHTML = `<div class="profilehead"><b></b><span></span></div><a href="progress.html">Dashboard</a><a href="profile.html">Profile</a><a href="tests.html">Mock Tests</a>`;
  menu.querySelector(".profilehead b").textContent = name;
  menu.querySelector(".profilehead span").textContent = s.user.email || "";
  const out = document.createElement("button");
  out.type = "button";
  out.textContent = "Logout";
  out.addEventListener("click", () => { localStorage.removeItem("engnovate_session"); location.href = "index.html"; });
  menu.appendChild(out);
  btn.addEventListener("click", e => { e.stopPropagation(); menu.hidden = !menu.hidden; });
  document.addEventListener("click", () => { menu.hidden = true; });
  wrap.append(btn, menu);
  box.appendChild(wrap);
})();
