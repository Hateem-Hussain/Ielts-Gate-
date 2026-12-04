// Hateem IELTS Learning - cloud sync for attempts.
// When a student is signed in with a real account, pull their attempts from
// Supabase into this browser's local store, so their history, bands and test
// card status follow them across phones and computers. A local copy of the
// same attempt always wins on duplicates (it carries extra detail such as
// writing word counts).
"use strict";
window.__syncPromise = (function () {
  async function run() {
    const cfg = window.ENGNOVATE_CONFIG || {};
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return false;
    let s = null;
    try { s = JSON.parse(localStorage.getItem("engnovate_session") || "null"); } catch (e) {}
    if (!s || s.demo || !s.access_token || !s.user || !s.user.id) return false;
    async function getAttempts(token) {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 6000);
      try {
        const resp = await fetch(cfg.SUPABASE_URL + "/rest/v1/attempts?user_id=eq." + encodeURIComponent(s.user.id) + "&select=*&order=submitted_at.asc", { headers: { "apikey": cfg.SUPABASE_ANON_KEY, "Authorization": "Bearer " + token }, signal: ctl.signal });
        if (resp.status === 401) return "unauthorized";
        if (!resp.ok) return null;
        return await resp.json();
      } catch (e) { return null; } finally { clearTimeout(timer); }
    }
    let rows = await getAttempts(s.access_token);
    if (rows === "unauthorized" && s.refresh_token) {
      try {
        const r = await fetch(cfg.SUPABASE_URL + "/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: { "apikey": cfg.SUPABASE_ANON_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: s.refresh_token }) });
        if (r.ok) {
          const d = await r.json();
          if (d.access_token) {
            s.access_token = d.access_token;
            if (d.refresh_token) s.refresh_token = d.refresh_token;
            try { localStorage.setItem("engnovate_session", JSON.stringify(s)); } catch (e) {}
            rows = await getAttempts(s.access_token);
          }
        }
      } catch (e) {}
    }
    if (!Array.isArray(rows)) return false;
    let all = [];
    try { all = JSON.parse(localStorage.getItem("engnovate_attempts") || "[]"); } catch (e) {}
    const keyOf = a => a.test_id + "|" + (a.attempt_number || "") + "|" + (a.user_email || "");
    const seen = new Set(all.map(keyOf));
    const wc = t => (String(t || "").trim().match(/\S+/g) || []).length;
    let added = 0;
    for (const r of rows) {
      const rec = { id: "db_" + r.id, test_id: r.test_id, provider: r.provider || "", module: r.module, part_id: r.part_id, attempt_number: r.attempt_number, user_email: s.user.email || "", student_name: s.user.name || "", answers: r.answers || {}, total: r.total_questions, correct: r.correct_count, incorrect: r.incorrect_count, unanswered: r.unanswered_count, band: r.band, time_taken_seconds: r.time_taken_seconds, question_performance: r.question_performance || [], section_performance: r.section_performance || [], submitted_at: r.submitted_at };
      if (r.module === "writing" && r.answers) rec.task_words = { 1: wc(r.answers["1"]), 2: wc(r.answers["2"]) };
      if (seen.has(keyOf(rec))) continue;
      seen.add(keyOf(rec));
      all.push(rec);
      added++;
    }
    if (added) { try { localStorage.setItem("engnovate_attempts", JSON.stringify(all)); } catch (e) {} }
    return added > 0;
  }
  const p = run().catch(() => false);
  window.syncAttemptsFromCloud = () => p;
  return p;
})();
