// My Progress dashboard - statistics from the student's own saved attempts.
"use strict";
const $ = s => document.querySelector(s);
const TYPE_NAMES = { mcq: "Multiple Choice", text: "Form / Note Completion", map: "Map Labelling", match: "Matching", headings: "Matching Headings", tfng: "True / False / Not Given", ynng: "Yes / No / Not Given", matchinginfo: "Matching Information", short: "Short Answer", task1: "Writing Task 1", task2: "Writing Task 2" };

function myAttempts() {
  let email = "";
  try { email = (JSON.parse(localStorage.getItem("engnovate_session")) || {}).user.email || ""; } catch {}
  return JSON.parse(localStorage.getItem("engnovate_attempts") || "[]").filter(a => a.user_email === email);
}
let attempts = myAttempts();
function showAttempts() {
  attempts = myAttempts();
  if (!attempts.length) {
    $("#empty-state").hidden = false;
    $("#dash").hidden = true;
  } else {
    $("#empty-state").hidden = true;
    $("#dash").hidden = false;
    render();
  }
}
showAttempts();
if (window.__syncPromise) window.__syncPromise.then(changed => { if (changed) showAttempts(); });
function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
function barClass(p) { return p < 50 ? "weak" : p < 70 ? "mid" : ""; }
function barRow(name, c, t) {
  const p = pct(c, t);
  return `<div class="statrow"><span class="sname">${name}</span><span class="bar"><i class="${barClass(p)}" style="width:${p}%"></i></span><span class="spct">${p}%</span></div>`;
}
function avgBand(list) {
  const withBand = list.filter(a => a.band);
  if (!withBand.length) return "-";
  return (withBand.reduce((s, a) => s + a.band, 0) / withBand.length).toFixed(1);
}
function render() {
  const full = attempts.filter(a => !a.part_id);
  const uniqueTests = new Set(full.map(a => a.test_id)).size;
  const listening = full.filter(a => a.module === "listening");
  const reading = full.filter(a => a.module === "reading");
  const bestBand = full.filter(a => a.band).reduce((m, a) => Math.max(m, a.band), 0);
  $("#summary").innerHTML = [
    [attempts.length, "Total attempts saved"],
    [uniqueTests, "Different tests completed"],
    [avgBand(listening) + " / " + avgBand(reading), "Average band - Listening / Reading"],
    [bestBand ? bestBand.toFixed(1) : "-", "Best band so far"]
  ].map(([n, l]) => `<div class="sumcard"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");

  // Section / part statistics
  const secAgg = {};
  attempts.forEach(a => (a.section_performance || []).forEach(s => {
    const key = a.module + "|" + s.part;
    secAgg[key] = secAgg[key] || { c: 0, t: 0 };
    secAgg[key].c += s.correct; secAgg[key].t += s.total;
  }));
  let secHTML = "";
  [["listening", "Listening", 4, "Part"], ["reading", "Reading", 3, "Passage"]].forEach(([mod, label, count, word]) => {
    const rows = [];
    for (let i = 1; i <= count; i++) {
      const s = secAgg[mod + "|" + i];
      if (s && s.t) rows.push(barRow(label + " - " + word + " " + i, s.c, s.t));
    }
    if (rows.length) secHTML += `<div class="statgroup">${label}</div>` + rows.join("");
  });
  $("#section-stats").innerHTML = secHTML || "<p class='pnote'>No part data yet.</p>";

  // Question type statistics
  const typeAgg = {};
  attempts.forEach(a => (a.question_performance || []).forEach(q => {
    typeAgg[q.type] = typeAgg[q.type] || { c: 0, t: 0, blank: 0 };
    typeAgg[q.type].t++;
    if (q.correct === true) typeAgg[q.type].c++;
    if (q.correct === null) typeAgg[q.type].blank++;
  }));
  const typeRows = Object.entries(typeAgg).sort((a, b) => pct(a[1].c, a[1].t) - pct(b[1].c, b[1].t));
  $("#type-stats").innerHTML = typeRows.map(([t, s]) => barRow((TYPE_NAMES[t] || t) + " (" + s.t + " questions)", s.c, s.t)).join("");

  // What to improve - simple rules on the student's own numbers
  const tips = [];
  let weakestSec = null;
  Object.entries(secAgg).forEach(([k, s]) => { if (s.t >= 10 && (!weakestSec || pct(s.c, s.t) < pct(weakestSec.s.c, weakestSec.s.t))) weakestSec = { k, s }; });
  if (weakestSec) {
    const [mod, part] = weakestSec.k.split("|");
    const p = pct(weakestSec.s.c, weakestSec.s.t);
    if (p < 70) tips.push(`Your weakest area is <b>${mod === "listening" ? "Listening" : "Reading"} ${mod === "listening" ? "Part" : "Passage"} ${part}</b> - only ${p}% correct. Do Specific Part Practice for this part before your next full test.`);
  }
  if (typeRows.length) {
    const [t, s] = typeRows[0];
    const p = pct(s.c, s.t);
    if (p < 70 && s.t >= 8) tips.push(`<b>${TYPE_NAMES[t] || t}</b> questions cost you the most marks (${p}% correct out of ${s.t}). Practise this question type on its own - use the part practice of any test that contains it.`);
  }
  const totalQ = attempts.reduce((s, a) => s + a.total, 0);
  const totalBlank = attempts.reduce((s, a) => s + (a.unanswered || 0), 0);
  if (totalQ && pct(totalBlank, totalQ) >= 8) tips.push(`You left <b>${totalBlank} questions unanswered</b> (${pct(totalBlank, totalQ)}% of all questions). In the real exam, always write something - a guess can still score, a blank never does.`);
  const partOnly = attempts.filter(a => a.part_id).length;
  if (partOnly && !full.length) tips.push("You have only done part practice so far. When you feel ready, take a <b>complete test</b> - only complete tests give you a band score.");
  if (full.length >= 2) {
    const first = full[0], last = full[full.length - 1];
    if (last.correct > first.correct) tips.push(`Good progress: your score improved from <b>${first.correct}/${first.total}</b> on your first full test to <b>${last.correct}/${last.total}</b> on your latest one. Keep going.`);
  }
  if (!tips.length) tips.push("Your accuracy is balanced across parts and question types. The next step is more complete tests under Exam Simulation Mode, to build exam stamina.");
  $("#tips").innerHTML = "<ul>" + tips.map(t => `<li>${t}</li>`).join("") + "</ul>";

  // Recent attempts
  const recent = [...attempts].reverse().slice(0, 8);
  $("#recent").innerHTML = recent.map(a => {
    const cat = CATALOGUE.find(c => c.id === a.test_id);
    const title = cat ? cat.title : a.test_id;
    const when = new Date(a.submitted_at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
    return `<div class="recentrow"><span><b>${title}</b> <span class="rmeta">${a.module === "listening" ? "Listening" : a.module === "reading" ? "Reading" : "Writing"}${a.part_id ? " · " + (a.part_id.startsWith("range-") ? "Questions " + a.part_id.slice(6) + " practice" : a.part_id.replace("part-", a.module === "writing" ? "Task " : "Part ") + " practice") : ""} · ${when}</span></span><span>${a.module === "writing" ? `Words <b>${Object.values(a.task_words || {}).reduce((x, y) => x + y, 0)}</b>` : `Score <b>${a.correct}/${a.total}</b>`}${a.band ? ` · Band <b>${a.band.toFixed(1)}</b>` : ""} · <a href="results.html?attempt=${a.id}">View result</a></span></div>`;
  }).join("");
}
