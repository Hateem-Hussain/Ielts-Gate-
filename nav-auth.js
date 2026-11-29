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
  box.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "profilewrap";
  const btn = document.createElement("button");
  btn.className = "profilebtn";
  btn.type = "button";
  btn.title = name;
  btn.setAttribute("aria-label", "Your profile menu");
  btn.innerHTML = '<svg viewBox="0 0 100 100" width="25" height="25" fill="#fff" aria-hidden="true"><circle cx="50" cy="35" r="21"/><path d="M50 61c-19 0-31 11-31 26 0 3 2 5 5 5h52c3 0 5-2 5-5 0-15-12-26-31-26z"/></svg>';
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
