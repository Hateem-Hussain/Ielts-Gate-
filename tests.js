// Mock Test listing — tabs, search, filters, load more, attempt history.
"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const TYPE_NAMES = { mcq: "Multiple Choice", text: "Form / Note Completion", map: "Map Labelling", match: "Matching", headings: "Matching Headings", tfng: "True / False / Not Given", ynng: "Yes / No / Not Given", matchinginfo: "Matching Information", short: "Short Answer" };
const TYPE_EXPLAIN = {
  mcq: "Choose the correct answer from the options given.",
  text: "Complete the notes or form with words and/or numbers from the recording or text.",
  map: "Label places on the map using the letters given.",
  match: "Match each item to the correct person or option.",
  headings: "Choose the correct heading for each paragraph.",
  tfng: "Decide if statements agree with the facts in the text.",
  ynng: "Decide if statements agree with the writer's views.",
  matchinginfo: "Find which paragraph contains each piece of information.",
  short: "Answer questions using words from the text."
};
let module_ = new URLSearchParams(location.search).get("module") || "listening";
let tab = "cambridge", shown = 6;

function myAttempts() {
  let email = "";
  try { email = (JSON.parse(localStorage.getItem("engnovate_session")) || {}).user.email || ""; } catch {}
  return JSON.parse(localStorage.getItem("engnovate_attempts") || "[]").filter(a => a.user_email === email);
}
function statsFor(id) {
  const list = myAttempts().filter(a => a.test_id === id && !a.part_id);
  if (!list.length) return null;
  const last = list[list.length - 1];
  const best = Math.max(...list.map(a => a.correct));
  return { last, best, count: list.length };
}
function filtered() {
  const q = $("#f-search").value.toLowerCase(), book = $("#f-book").value, st = $("#f-status").value;
  return CATALOGUE.filter(c => c.module === module_ && c.tab === tab)
    .filter(c => !q || (c.title + " " + c.provider + " " + c.book).toLowerCase().includes(q))
    .filter(c => !book || (c.book || c.provider) === book)
    .filter(c => !st || (st === "done" ? !!statsFor(c.id) : !statsFor(c.id)));
}
function render() {
  $("#page-title").textContent = (module_ === "listening" ? "Listening" : "Reading") + " Mock Tests";
  const list = filtered();
  const books = [...new Set(CATALOGUE.filter(c => c.module === module_ && c.tab === tab).map(c => c.book || c.provider))];
  const sel = $("#f-book");
  if (sel.dataset.ctx !== module_ + tab) {
    sel.dataset.ctx = module_ + tab;
    sel.innerHTML = `<option value="">All books / providers</option>` + books.map(b => `<option>${b}</option>`).join("");
  }
  $("#cards").innerHTML = list.slice(0, shown).map(c => {
    const st = statsFor(c.id);
    const status = c.inProduction
      ? `<span class="badge2">In production — content being prepared</span>`
      : st ? `<div class="statusline">Last score: <b>${st.last.correct}/${st.last.total}</b> · Band: <b>${st.last.band ? st.last.band.toFixed(1) : "—"}</b><br>Attempts: <b>${st.count}</b> · Best score: <b>${st.best}/${st.last.total}</b><br>Last attempt: ${new Date(st.last.submitted_at).toLocaleDateString()}</div>`
      : `<div class="statusline notatt">Not Attempted</div>`;
    return `<div class="tcard2">
      <h3>${c.title}</h3><div class="prov">${c.provider}${c.book ? " · " + c.book : ""} · ${module_ === "listening" ? "40 questions · 4 parts" : "40 questions · 3 passages"}</div>
      ${status}
      <div class="cardbtns">
        <button class="btn-main2" data-complete="${c.id}" ${c.playable ? "" : "disabled"}>Complete Test</button>
        <button class="btn-line2" data-parts="${c.id}" ${c.playable ? "" : "disabled"}>Specific Part Practice</button>
      </div></div>`;
  }).join("");
  $("#empty").hidden = list.length > 0;
  $("#loadmore").style.display = list.length > shown ? "" : "none";
  $$("[data-complete]").forEach(b => b.addEventListener("click", () => location.href = `exam.html?test=${b.dataset.complete}`));
  $$("[data-parts]").forEach(b => b.addEventListener("click", () => openParts(b.dataset.parts)));
}
function openParts(id) {
  const test = id === "reading-1" ? READING_1 : LISTENING_1;
  const parts = test.sections || test.passages;
  $("#pp-title").textContent = test.title + " — Specific Part Practice";
  $("#pp-body").innerHTML = parts.map(p => `
    <div><h4 style="margin:14px 0 8px;color:var(--green)">Part ${p.no} · Questions ${p.range[0]}–${p.range[1]}</h4>
    ${p.groups.map(g => `<div class="pgroup"><div><b>${TYPE_NAMES[g.type] || g.type}</b> · Questions ${g.range[0]}–${g.range[1]}<small>${TYPE_EXPLAIN[g.type] || ""} (${g.range[1] - g.range[0] + 1} questions)</small></div>
      <button class="btn-main2" data-start="${id}|${p.no}">Start Part Practice</button></div>`).join("")}</div>`).join("");
  $$("#pp-body [data-start]").forEach(b => b.addEventListener("click", () => {
    const [t, part] = b.dataset.start.split("|");
    location.href = `exam.html?test=${t}&part=${part}`;
  }));
  $("#partpanel").hidden = false;
}
$("#pp-close").addEventListener("click", () => $("#partpanel").hidden = true);
$("#partpanel").addEventListener("click", e => { if (e.target.id === "partpanel") $("#partpanel").hidden = true; });
$$(".mtab[data-module]").forEach(b => b.addEventListener("click", () => {
  module_ = b.dataset.module; shown = 6;
  $$(".mtab").forEach(x => x.classList.toggle("active", x === b));
  render();
}));
$$(".ptab").forEach(b => b.addEventListener("click", () => {
  tab = b.dataset.tab; shown = 6;
  $$(".ptab").forEach(x => x.classList.toggle("active", x === b));
  render();
}));
["f-search", "f-book", "f-status"].forEach(id => $("#" + id).addEventListener("input", () => { shown = 6; render(); }));
$("#loadmore").addEventListener("click", () => { shown += 6; render(); });
$$(".mtab").forEach(x => x.classList.toggle("active", x.dataset.module === module_));
$$(".ptab").forEach(x => x.classList.toggle("active", x.dataset.tab === tab));
render();
