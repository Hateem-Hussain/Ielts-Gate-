// Engnovate auth — Supabase Auth (REST) when the publishable key is set in
// config.js; otherwise a clearly-labelled demo mode using this browser only.
"use strict";
const CFG = window.ENGNOVATE_CONFIG || {};
const LIVE = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);
const $ = id => document.getElementById(id);
if (!LIVE) $("demo-note").hidden = false;

function msg(text, ok) {
  const m = $("auth-msg"); m.hidden = false; m.textContent = text;
  m.className = "authmsg " + (ok ? "ok" : "err");
}
function setSession(s) { localStorage.setItem("engnovate_session", JSON.stringify(s)); }
function getSession() { try { return JSON.parse(localStorage.getItem("engnovate_session")); } catch { return null; } }
function goNext() {
  const next = new URLSearchParams(location.search).get("next") || "tests.html";
  location.href = next;
}

/* ---------- tabs ---------- */
const TITLES = {
  login: ["Welcome back", "Login to continue your mock tests. Tests are only available to registered students."],
  signup: ["Create your free account", "Sign up once — then every attempt, score and review is saved to your account."],
  forgot: ["Reset your password", "Enter your account email and we will send you a reset link."]
};
function showTab(name) {
  ["login", "signup", "forgot"].forEach(t => {
    $("tab-" + t).classList.toggle("active", t === name);
    $("form-" + t).hidden = t !== name;
  });
  $("form-reset").hidden = true;
  $("auth-title").textContent = TITLES[name][0];
  $("auth-sub").textContent = TITLES[name][1];
  $("auth-msg").hidden = true;
}
["login", "signup", "forgot"].forEach(t => $("tab-" + t).addEventListener("click", () => showTab(t)));

/* ---------- Supabase REST helpers ---------- */
async function sb(path, body, token) {
  const res = await fetch(CFG.SUPABASE_URL + path, {
    method: body ? "POST" : "GET",
    headers: {
      "apikey": CFG.SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
      ...(token ? { "Authorization": "Bearer " + token } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error_description || data.msg || data.message || "Something went wrong. Try again.");
  return data;
}

/* ---------- demo mode store ---------- */
const demoUsers = () => JSON.parse(localStorage.getItem("engnovate_demo_users") || "{}");
function demoSave(u) { localStorage.setItem("engnovate_demo_users", JSON.stringify(u)); }

/* ---------- sign up ---------- */
$("form-signup").addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("su-name").value.trim(), email = $("su-email").value.trim().toLowerCase(), pass = $("su-pass").value;
  try {
    if (LIVE) {
      const d = await sb("/auth/v1/signup", { email, password: pass, data: { full_name: name } });
      if (d.access_token) { setSession({ access_token: d.access_token, user: { id: d.user.id, email, name } }); msg("Account created — taking you to your tests...", true); setTimeout(goNext, 700); }
      else msg("Account created. Please check your email to confirm, then login.", true);
    } else {
      const u = demoUsers();
      if (u[email]) throw new Error("An account with this email already exists. Please login.");
      u[email] = { name, pass };
      demoSave(u);
      setSession({ demo: true, user: { email, name } });
      msg("Account created (demo mode) — taking you to your tests...", true);
      setTimeout(goNext, 700);
    }
  } catch (err) { msg(err.message, false); }
});

/* ---------- login ---------- */
$("form-login").addEventListener("submit", async e => {
  e.preventDefault();
  const email = $("li-email").value.trim().toLowerCase(), pass = $("li-pass").value;
  try {
    if (LIVE) {
      const d = await sb("/auth/v1/token?grant_type=password", { email, password: pass });
      setSession({ access_token: d.access_token, refresh_token: d.refresh_token, user: { id: d.user.id, email, name: (d.user.user_metadata || {}).full_name || "" } });
    } else {
      const u = demoUsers();
      if (!u[email] || u[email].pass !== pass) throw new Error("Email or password is not correct.");
      setSession({ demo: true, user: { email, name: u[email].name } });
    }
    msg("Logged in — taking you to your tests...", true);
    setTimeout(goNext, 600);
  } catch (err) { msg(err.message, false); }
});

/* ---------- forgot / reset ---------- */
$("form-forgot").addEventListener("submit", async e => {
  e.preventDefault();
  const email = $("fp-email").value.trim().toLowerCase();
  try {
    if (LIVE) {
      await sb("/auth/v1/recover", { email });
      msg("Reset link sent. Check your email and open the link to set a new password.", true);
    } else {
      const u = demoUsers();
      if (!u[email]) throw new Error("No account found with this email (demo mode).");
      msg("Demo mode: no email can be sent. Your demo password is the one you signed up with — try Login.", true);
    }
  } catch (err) { msg(err.message, false); }
});

// Arriving from a reset email: #access_token=...&type=recovery
(function () {
  const h = new URLSearchParams(location.hash.replace(/^#/, ""));
  if (h.get("type") === "recovery" && h.get("access_token")) {
    ["login", "signup", "forgot"].forEach(t => { $("tab-" + t).classList.remove("active"); $("form-" + t).hidden = true; });
    $("form-reset").hidden = false;
    $("auth-title").textContent = "Set a new password";
    $("auth-sub").textContent = "Choose a new password for your account.";
    $("form-reset").addEventListener("submit", async e => {
      e.preventDefault();
      try {
        const res = await fetch(CFG.SUPABASE_URL + "/auth/v1/user", {
          method: "PUT",
          headers: { "apikey": CFG.SUPABASE_ANON_KEY, "Content-Type": "application/json", "Authorization": "Bearer " + h.get("access_token") },
          body: JSON.stringify({ password: $("rp-pass").value })
        });
        if (!res.ok) throw new Error("Could not save the new password. The link may have expired — request a new one.");
        msg("Password updated. You can now login.", true);
        setTimeout(() => showTab("login"), 900);
      } catch (err) { msg(err.message, false); }
    });
  }
})();

// Already logged in? Offer a straight path in.
if (getSession()) {
  msg("You are already logged in as " + (getSession().user.name || getSession().user.email) + ". Taking you to your tests...", true);
  setTimeout(goNext, 900);
}
