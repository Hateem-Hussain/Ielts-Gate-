// Mock Tests listing - stacked provider sections (Cambridge, then IDP /
// other providers, then Personalized), 6 cards per section with a
// Load More link that opens the full provider page in a new tab.
// With ?provider= in the URL it renders that provider's full page.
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
const CONTENT = { "listening-1": LISTENING_1, "reading-1": READING_1, "listening-pers-1": LISTENING_P1, "reading-pers-1": READING_P1, "listening-2": LISTENING_2, "reading-2": READING_2, "listening-3": LISTENING_3, "listening-idp-1": LISTENING_IDP_1, "listening-4": LISTENING_4, "listening-idp-2": LISTENING_IDP_2, "listening-5": LISTENING_5, "listening-6": LISTENING_6, "listening-7": LISTENING_7, "listening-8": LISTENING_8, "listening-idp-3": LISTENING_IDP_3, "listening-9": LISTENING_9, "listening-10": LISTENING_10, "listening-idp-4": LISTENING_IDP_4, "listening-idp-5": LISTENING_IDP_5, "listening-pers-2": LISTENING_P2, "listening-pers-3": LISTENING_P3, "listening-11": LISTENING_11, "listening-12": LISTENING_12, "listening-idp-6": LISTENING_IDP_6, "listening-idp-7": LISTENING_IDP_7, "listening-pers-4": LISTENING_P4, "listening-pers-5": LISTENING_P5, "listening-13": LISTENING_13, "listening-14": LISTENING_14, "listening-idp-8": LISTENING_IDP_8, "listening-idp-9": LISTENING_IDP_9, "listening-pers-6": LISTENING_P6, "listening-pers-7": LISTENING_P7, "listening-15": LISTENING_15, "listening-16": LISTENING_16, "listening-idp-10": LISTENING_IDP_10, "listening-idp-11": LISTENING_IDP_11, "listening-pers-8": LISTENING_P8, "listening-pers-9": LISTENING_P9, "listening-17": LISTENING_17, "listening-18": LISTENING_18, "listening-idp-12": LISTENING_IDP_12, "listening-idp-13": LISTENING_IDP_13, "listening-pers-10": LISTENING_P10, "listening-pers-11": LISTENING_P11, "listening-19": LISTENING_19, "listening-20": LISTENING_20, "listening-idp-14": LISTENING_IDP_14, "listening-idp-15": LISTENING_IDP_15, "listening-pers-12": LISTENING_P12, "listening-pers-13": LISTENING_P13, "listening-21": LISTENING_21, "listening-22": LISTENING_22, "listening-idp-16": LISTENING_IDP_16, "listening-idp-17": LISTENING_IDP_17, "listening-pers-14": LISTENING_P14, "listening-pers-15": LISTENING_P15, "listening-23": LISTENING_23, "listening-24": LISTENING_24, "listening-idp-18": LISTENING_IDP_18, "listening-idp-19": LISTENING_IDP_19, "listening-pers-16": LISTENING_P16, "listening-pers-17": LISTENING_P17, "listening-25": LISTENING_25, "listening-26": LISTENING_26, "listening-idp-20": LISTENING_IDP_20, "listening-idp-21": LISTENING_IDP_21, "listening-pers-18": LISTENING_P18, "listening-pers-19": LISTENING_P19, "listening-27": LISTENING_27, "listening-28": LISTENING_28, "listening-idp-22": LISTENING_IDP_22, "listening-idp-23": LISTENING_IDP_23, "listening-pers-20": LISTENING_P20, "listening-pers-21": LISTENING_P21, "reading-3": READING_3, "reading-4": READING_4, "reading-idp-1": READING_IDP_1, "reading-idp-2": READING_IDP_2, "reading-pers-2": READING_P2, "reading-pers-3": READING_P3, "reading-5": READING_5, "reading-6": READING_6, "reading-idp-3": READING_IDP_3, "reading-idp-4": READING_IDP_4, "reading-pers-4": READING_P4, "reading-pers-5": READING_P5, "reading-7": READING_7, "reading-8": READING_8, "reading-idp-5": READING_IDP_5, "reading-idp-6": READING_IDP_6, "reading-pers-6": READING_P6, "reading-pers-7": READING_P7, "reading-9": READING_9, "reading-10": READING_10, "reading-idp-7": READING_IDP_7, "reading-idp-8": READING_IDP_8, "reading-pers-8": READING_P8, "reading-pers-9": READING_P9, "reading-11": READING_11, "reading-12": READING_12, "reading-idp-9": READING_IDP_9, "reading-idp-10": READING_IDP_10, "reading-pers-10": READING_P10, "reading-pers-11": READING_P11, "reading-13": READING_13, "reading-14": READING_14, "reading-idp-11": READING_IDP_11, "reading-idp-12": READING_IDP_12, "reading-pers-12": READING_P12, "reading-pers-13": READING_P13, "reading-15": READING_15, "reading-16": READING_16, "reading-idp-13": READING_IDP_13, "reading-idp-14": READING_IDP_14, "reading-pers-14": READING_P14, "reading-pers-15": READING_P15, "reading-17": READING_17, "reading-18": READING_18, "reading-idp-15": READING_IDP_15, "reading-idp-16": READING_IDP_16, "reading-pers-16": READING_P16, "reading-pers-17": READING_P17, "reading-19": READING_19, "reading-20": READING_20, "reading-idp-17": READING_IDP_17, "reading-idp-18": READING_IDP_18, "reading-pers-18": READING_P18, "reading-pers-19": READING_P19, "reading-21": READING_21, "reading-22": READING_22, "reading-idp-19": READING_IDP_19, "reading-idp-20": READING_IDP_20, "reading-pers-20": READING_P20, "reading-pers-21": READING_P21, "reading-23": READING_23, "reading-24": READING_24, "reading-idp-21": READING_IDP_21, "reading-idp-22": READING_IDP_22, "reading-pers-22": READING_P22, "reading-pers-23": READING_P23, "reading-25": READING_25, "reading-26": READING_26, "reading-idp-23": READING_IDP_23, "reading-idp-24": READING_IDP_24, "reading-pers-24": READING_P24, "reading-pers-25": READING_P25, "reading-27": READING_27, "reading-idp-25": READING_IDP_25, "reading-pers-26": READING_P26, "listening-29": LISTENING_29, "listening-30": LISTENING_30, "listening-idp-24": LISTENING_IDP_24, "listening-idp-25": LISTENING_IDP_25, "listening-pers-22": LISTENING_P22, "listening-pers-23": LISTENING_P23, "listening-31": LISTENING_31, "listening-32": LISTENING_32, "listening-idp-26": LISTENING_IDP_26, "listening-idp-27": LISTENING_IDP_27, "listening-pers-24": LISTENING_P24, "listening-pers-25": LISTENING_P25, "listening-33": LISTENING_33, "listening-34": LISTENING_34, "listening-idp-28": LISTENING_IDP_28, "listening-idp-29": LISTENING_IDP_29, "listening-pers-26": LISTENING_P26, "listening-pers-27": LISTENING_P27, "listening-35": LISTENING_35, "listening-36": LISTENING_36, "listening-idp-30": LISTENING_IDP_30, "listening-idp-31": LISTENING_IDP_31, "listening-pers-28": LISTENING_P28, "listening-pers-29": LISTENING_P29, "listening-37": LISTENING_37, "listening-38": LISTENING_38, "listening-idp-32": LISTENING_IDP_32, "listening-pers-30": LISTENING_P30, "reading-28": READING_28, "reading-29": READING_29, "reading-idp-26": READING_IDP_26, "reading-idp-27": READING_IDP_27, "reading-pers-27": READING_P27, "reading-pers-28": READING_P28, "reading-30": READING_30, "reading-31": READING_31, "reading-idp-28": READING_IDP_28, "reading-idp-29": READING_IDP_29, "reading-pers-29": READING_P29, "reading-pers-30": READING_P30, "reading-32": READING_32, "reading-33": READING_33, "reading-idp-30": READING_IDP_30, "reading-idp-31": READING_IDP_31, "reading-pers-31": READING_P31, "reading-pers-32": READING_P32, "reading-34": READING_34, "reading-35": READING_35, "reading-idp-32": READING_IDP_32, "reading-pers-33": READING_P33, "writing-1": WRITING_1, "writing-2": WRITING_2, "writing-idp-1": WRITING_IDP_1, "writing-idp-2": WRITING_IDP_2, "writing-pers-1": WRITING_P1, "writing-pers-2": WRITING_P2, "writing-3": WRITING_3, "writing-4": WRITING_4, "writing-idp-3": WRITING_IDP_3, "writing-idp-4": WRITING_IDP_4, "writing-pers-3": WRITING_P3, "writing-pers-4": WRITING_P4, "writing-5": WRITING_5, "writing-6": WRITING_6, "writing-idp-5": WRITING_IDP_5, "writing-idp-6": WRITING_IDP_6, "writing-pers-5": WRITING_P5, "writing-pers-6": WRITING_P6, "writing-7": WRITING_7, "writing-8": WRITING_8, "writing-idp-7": WRITING_IDP_7, "writing-idp-8": WRITING_IDP_8, "writing-pers-7": WRITING_P7, "writing-pers-8": WRITING_P8, "writing-9": WRITING_9, "writing-10": WRITING_10, "writing-idp-9": WRITING_IDP_9, "writing-idp-10": WRITING_IDP_10, "writing-pers-9": WRITING_P9, "writing-pers-10": WRITING_P10, "writing-11": WRITING_11, "writing-12": WRITING_12, "writing-idp-11": WRITING_IDP_11, "writing-idp-12": WRITING_IDP_12, "writing-pers-11": WRITING_P11, "writing-pers-12": WRITING_P12, "writing-13": WRITING_13, "writing-14": WRITING_14, "writing-idp-13": WRITING_IDP_13, "writing-idp-14": WRITING_IDP_14, "writing-pers-13": WRITING_P13, "writing-pers-14": WRITING_P14, "writing-15": WRITING_15, "writing-16": WRITING_16, "writing-idp-15": WRITING_IDP_15, "writing-idp-16": WRITING_IDP_16, "writing-pers-15": WRITING_P15, "writing-pers-16": WRITING_P16, "writing-17": WRITING_17, "writing-18": WRITING_18, "writing-idp-17": WRITING_IDP_17, "writing-idp-18": WRITING_IDP_18, "writing-pers-17": WRITING_P17, "writing-pers-18": WRITING_P18, "writing-19": WRITING_19, "writing-20": WRITING_20, "writing-idp-19": WRITING_IDP_19, "writing-idp-20": WRITING_IDP_20, "writing-pers-19": WRITING_P19, "writing-pers-20": WRITING_P20, "writing-21": WRITING_21, "writing-22": WRITING_22, "writing-idp-21": WRITING_IDP_21, "writing-idp-22": WRITING_IDP_22, "writing-pers-21": WRITING_P21, "writing-pers-22": WRITING_P22, "writing-23": WRITING_23, "writing-24": WRITING_24, "writing-idp-23": WRITING_IDP_23, "writing-idp-24": WRITING_IDP_24, "writing-pers-23": WRITING_P23, "writing-pers-24": WRITING_P24, "writing-25": WRITING_25, "writing-26": WRITING_26, "writing-idp-25": WRITING_IDP_25, "writing-idp-26": WRITING_IDP_26, "writing-pers-25": WRITING_P25, "writing-pers-26": WRITING_P26, "writing-27": WRITING_27, "writing-28": WRITING_28, "writing-idp-27": WRITING_IDP_27, "writing-idp-28": WRITING_IDP_28, "writing-pers-27": WRITING_P27, "writing-pers-28": WRITING_P28, "writing-29": WRITING_29, "writing-30": WRITING_30, "writing-idp-29": WRITING_IDP_29, "writing-idp-30": WRITING_IDP_30, "writing-pers-29": WRITING_P29, "writing-pers-30": WRITING_P30, "writing-31": WRITING_31, "writing-32": WRITING_32, "writing-idp-31": WRITING_IDP_31, "writing-idp-32": WRITING_IDP_32, "writing-pers-31": WRITING_P31, "writing-pers-32": WRITING_P32, "writing-33": WRITING_33, "writing-34": WRITING_34, "writing-idp-33": WRITING_IDP_33, "writing-pers-33": WRITING_P33 };
const SECTIONS = [
  { tab: "cambridge", title: "Cambridge Tests", sub: "Cambridge-style practice tests, book by book." },
  { tab: "other", title: "IDP Tests", sub: "Other test providers - IDP-style practice tests." },
  { tab: "personalized", title: "Tests for More Personalized Practice", sub: "Original Hateem IELTS Learning tests made for extra learning practice." }
];
const params = new URLSearchParams(location.search);
let module_ = params.get("module") || "listening";
let providerOnly = params.get("provider") || "";
const PER_SECTION = 6;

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
function groupsOf(id) {
  const t = CONTENT[id];
  if (!t) return [];
  return (t.sections || t.passages || []).flatMap(p => p.groups || []);
}
function testTypes(id) {
  const cat = CATALOGUE.find(c => c.id === id) || {};
  return new Set(groupsOf(id).map(g => groupLabel(cat.module || module_, g)));
}
function firstRangeForType(id, label) {
  const cat = CATALOGUE.find(c => c.id === id) || {};
  const g = groupsOf(id).find(g => groupLabel(cat.module || module_, g) === label);
  return g ? g.range : null;
}
function matchesFilters(c) {
  const q = $("#f-search").value.toLowerCase(), book = $("#f-book").value, st = $("#f-status").value, ty = $("#f-type").value;
  return (!q || (c.title + " " + c.provider + " " + c.book).toLowerCase().includes(q))
    && (!book || (c.book || c.provider) === book)
    && (!st || (st === "done" ? !!statsFor(c.id) : !statsFor(c.id)))
    && (!ty || testTypes(c.id).has(ty));
}
function cardHTML(c) {
  const st = statsFor(c.id);
  const status = c.inProduction
    ? `<span class="badge2">In production - content being prepared</span>`
    : c.module === "writing"
    ? st ? `<div class="scorerow"><div class="bandcircle">✓</div><div><span class="scorelbl">Completed</span><button class="btn-score" data-score="${c.id}">View Score</button></div></div>`
    : `<div class="scorerow"><div class="bandcircle empty">-</div><span class="notatt2">Not Attempted</span></div>`
    : st ? `<div class="scorerow"><div class="bandcircle">${st.last.band ? st.last.band.toFixed(1) : "-"}</div><div><span class="scorelbl">Latest band</span><button class="btn-score" data-score="${c.id}">View Score</button></div></div>`
    : `<div class="scorerow"><div class="bandcircle empty">-</div><span class="notatt2">Not Attempted</span></div>`;
  const ty = $("#f-type").value;
  const typeBtn = ty && c.playable ? `<button class="btn-type" data-typeopen="${c.id}">Practice: ${ty}</button>` : "";
  return `<div class="tcard2">
    <h3>${c.title}</h3><div class="prov">${c.provider}${c.book ? " · " + c.book : ""}</div>
    ${status}
    <div class="cardbtns">
      <button class="btn-main2" data-complete="${c.id}" ${c.playable ? "" : "disabled"}>Complete Test</button>
      <button class="btn-line2" data-parts="${c.id}" ${c.playable ? "" : "disabled"}>Specific Part Practice</button>
      ${typeBtn}
    </div></div>`;
}
function wireCards(root) {
  root.querySelectorAll("[data-complete]").forEach(b => b.addEventListener("click", () => location.href = `exam.html?test=${b.dataset.complete}`));
  root.querySelectorAll("[data-parts]").forEach(b => b.addEventListener("click", () => openParts(b.dataset.parts)));
  root.querySelectorAll("[data-score]").forEach(b => b.addEventListener("click", () => openScore(b.dataset.score)));
  root.querySelectorAll("[data-typeopen]").forEach(b => b.addEventListener("click", () => {
    const ty = $("#f-type").value;
    const r = firstRangeForType(b.dataset.typeopen, ty);
    if (r) window.open(`exam.html?test=${b.dataset.typeopen}&range=${r[0]}-${r[1]}`, "_blank");
  }));
}
function openScore(id) {
  const cat = CATALOGUE.find(c => c.id === id) || {};
  const st = statsFor(id);
  if (!st) return;
  $("#sc-title").textContent = displayTitle(cat);
  const rows = cat.module === "writing"
    ? Object.keys(st.last.task_words || {}).sort().map(k => `<div class="sc-row"><span>Task ${k} words</span><b>${st.last.task_words[k]}</b></div>`).join("") +
      `<div class="sc-row"><span>Attempts</span><b>${st.count}</b></div>
      <div class="sc-row"><span>Last attempt</span><b>${new Date(st.last.submitted_at).toLocaleDateString()}</b></div>`
    : `<div class="sc-row"><span>Last score</span><b>${st.last.correct}/${st.last.total}</b></div>
      <div class="sc-row"><span>Band</span><b>${st.last.band ? st.last.band.toFixed(1) : "-"}</b></div>
      <div class="sc-row"><span>Attempts</span><b>${st.count}</b></div>
      <div class="sc-row"><span>Best score</span><b>${st.best}/${st.last.total}</b></div>
      <div class="sc-row"><span>Last attempt</span><b>${new Date(st.last.submitted_at).toLocaleDateString()}</b></div>`;
  $("#sc-body").innerHTML = `<div class="sc-rows">${rows}</div>
    <div class="sc-btns"><button class="btn-main2" id="sc-again">Practice Again</button><button class="btn-line2" id="sc-done">Close</button></div>`;
  $("#sc-again").addEventListener("click", () => window.open(`exam.html?test=${id}`, "_blank"));
  $("#sc-done").addEventListener("click", () => $("#scorepanel").hidden = true);
  $("#scorepanel").hidden = false;
}
$("#sc-close").addEventListener("click", () => $("#scorepanel").hidden = true);
$("#scorepanel").addEventListener("click", e => { if (e.target.id === "scorepanel") $("#scorepanel").hidden = true; });
function render() {
  $("#page-title").textContent = module_ === "speaking" ? "Speaking - AI Examiner" : (module_ === "listening" ? "Listening" : module_ === "reading" ? "Reading" : "Writing") + " Mock Tests";
  document.querySelector(".controls").style.display = module_ === "speaking" ? "none" : "";
  if (module_ === "speaking") {
    $("#sections").innerHTML = `<section class="prov-section"><div class="prov-head"><h2>Live AI Speaking Examiner</h2><p>There are no written speaking tests here - you speak live with an AI examiner, exactly like the real IELTS Speaking test.</p></div>
      <div class="speakbox">
        <ul>
          <li>Part 1, Part 2 and Part 3, with new questions in every test</li>
          <li>The examiner speaks out loud and listens to your answers</li>
          <li>Ask the examiner to repeat a question at any time</li>
          <li>English only - the examiner will remind you if you switch language</li>
          <li>At the end you get your band score, your mistakes with corrections, and your full answers word by word</li>
        </ul>
        <p>You need a free Google Gemini API key to start. The Speaking page explains, step by step, how to make one in about 2 minutes. The key stays in your own browser only.</p>
        <a class="btn-speak" href="speaking-demo.html" target="_blank" rel="noopener">Open the AI Speaking Test</a>
      </div></section>`;
    return;
  }
  const books = [...new Set(CATALOGUE.filter(c => c.module === module_).map(c => c.book || c.provider))];
  const sel = $("#f-book");
  if (sel.dataset.ctx !== module_) {
    sel.dataset.ctx = module_;
    sel.innerHTML = `<option value="">All books / providers</option>` + books.map(b => `<option>${b}</option>`).join("");
  }
  const tsel = $("#f-type");
  if (tsel.dataset.ctx !== module_) {
    tsel.dataset.ctx = module_;
    const types = [...new Set(CATALOGUE.filter(c => c.module === module_ && c.playable).flatMap(c => [...testTypes(c.id)]))].sort();
    tsel.innerHTML = `<option value="">All question types</option>` + types.map(t => `<option>${t}</option>`).join("");
  }
  const wrap = $("#sections");
  if (providerOnly) {
    const sec = SECTIONS.find(s => s.tab === providerOnly) || SECTIONS[0];
    const list = CATALOGUE.filter(c => c.module === module_ && c.tab === sec.tab).filter(matchesFilters);
    wrap.innerHTML = `<p class="backrow"><a class="backlink" href="tests.html?module=${module_}">← All Mock Tests</a></p>
      <div class="prov-head"><h2>${sec.title}</h2><p>${sec.sub}</p></div>
      ${list.length ? `<div class="cards">${list.map(cardHTML).join("")}</div>` : `<p class="empty">No tests match your search.</p>`}`;
  } else {
    wrap.innerHTML = SECTIONS.map(sec => {
      const list = CATALOGUE.filter(c => c.module === module_ && c.tab === sec.tab).filter(matchesFilters);
      if (!list.length) return "";
      const more = list.length > PER_SECTION
        ? `<div class="center"><a class="btn outline loadmore-link" target="_blank" rel="noopener" href="tests.html?module=${module_}&provider=${sec.tab}">Load More</a></div>` : "";
      return `<section class="prov-section"><div class="prov-head"><h2>${sec.title}</h2><p>${sec.sub}</p></div>
        <div class="cards">${list.slice(0, PER_SECTION).map(cardHTML).join("")}</div>${more}</section>`;
    }).join("") || `<p class="empty">No tests match your search.</p>`;
  }
  wireCards(wrap);
}
function displayTitle(c) {
  const mod = c.module === "listening" ? "Listening" : c.module === "reading" ? "Reading" : "Writing";
  if (c.tab === "cambridge") { const b = (c.book || "").replace("Book ", ""); return `Cambridge IELTS ${b} Academic ${mod} Test ${c.testNo}`; }
  if (c.tab === "other") return `IDP IELTS Academic ${mod} Test ${c.testNo}`;
  return c.title;
}
function groupLabel(mod, g) {
  const instr = (g.instr || "").toLowerCase();
  if (mod === "listening") {
    if (g.type === "match") return "Matching";
    if (g.type === "map") return "Map Labelling";
    if (g.type === "mcq") return instr.includes("two") ? "Two Choices" : "One Choice";
    if (instr.includes("form")) return "Form Completion";
    if (instr.includes("note")) return "Note Completion";
    if (instr.includes("summary")) return "Summary Completion";
    if (instr.includes("sentence")) return "Sentence Completion";
    if (instr.includes("table")) return "Table Completion";
    if (instr.includes("flow")) return "Flow-chart Completion";
    return "Completion";
  }
  if (g.type === "headings") return "Matching Headings";
  if (g.type === "tfng") return "True / False / Not Given";
  if (g.type === "ynng") return "Yes / No / Not Given";
  if (g.type === "matchinginfo") return "Matching Information";
  if (g.type === "mcq") return "Multiple Choice";
  if (g.type === "short") return "Short Answer Questions";
  if (instr.includes("summary")) return "Summary Completion";
  if (instr.includes("sentence")) return "Sentence Completion";
  if (instr.includes("note")) return "Note Completion";
  if (instr.includes("table")) return "Table Completion";
  return "Completion";
}
function chartKindName(kind) {
  return { bar: "Bar Chart", line: "Line Graph", pie: "Pie Chart", table: "Table" }[kind] || "Chart";
}
function openParts(id) {
  const test = CONTENT[id];
  if (!test) return;
  const cat = CATALOGUE.find(c => c.id === id) || {};
  if (test.tasks) {
    $("#pp-title").textContent = displayTitle(cat);
    const rows = test.tasks.map(t =>
      `<button class="pp-row" data-open="exam.html?test=${id}&part=${t.no}"><span>Task ${t.no}</span><b>${t.no === 1 ? chartKindName(t.kind) : "Essay"}</b></button>`).join("");
    $("#pp-body").innerHTML = `<p class="pp-note">Choose a task to practice (opens in a new tab):</p>${rows}`;
    $$("#pp-body [data-open]").forEach(b => b.addEventListener("click", () => window.open(b.dataset.open, "_blank")));
    $("#partpanel").hidden = false;
    return;
  }
  const mod = cat.module || (test.sections ? "listening" : "reading");
  const parts = test.sections || test.passages;
  $("#pp-title").textContent = displayTitle(cat);
  const rows = parts.flatMap(p => p.groups.map(g =>
    `<button class="pp-row" data-open="exam.html?test=${id}&range=${g.range[0]}-${g.range[1]}"><span>Questions ${g.range[0]}-${g.range[1]}</span><b>${groupLabel(mod, g)}</b></button>`)).join("");
  const partRows = parts.map(p =>
    `<button class="pp-row" data-open="exam.html?test=${id}&part=${p.no}"><span>Part ${p.no}</span><b>Questions ${p.range[0]}-${p.range[1]}</b></button>`).join("");
  $("#pp-body").innerHTML = `<p class="pp-note">Choose a section to practice (opens in a new tab):</p>${rows}<p class="pp-note" style="margin-top:20px">Or practice a whole part:</p>${partRows}`;
  $$("#pp-body [data-open]").forEach(b => b.addEventListener("click", () => window.open(b.dataset.open, "_blank")));
  $("#partpanel").hidden = false;
}
$("#pp-close").addEventListener("click", () => $("#partpanel").hidden = true);
$("#partpanel").addEventListener("click", e => { if (e.target.id === "partpanel") $("#partpanel").hidden = true; });
$$(".mtab[data-module]").forEach(b => b.addEventListener("click", () => {
  if (providerOnly) { location.href = `tests.html?module=${b.dataset.module}&provider=${providerOnly}`; return; }
  module_ = b.dataset.module;
  $$(".mtab").forEach(x => x.classList.toggle("active", x === b));
  render();
}));
["f-search", "f-book", "f-status", "f-type"].forEach(id => $("#" + id).addEventListener("input", render));
$$(".mtab").forEach(x => x.classList.toggle("active", x.dataset.module === module_));
const q0 = params.get("q"); if (q0) $("#f-search").value = q0;
render();

// Cloud sync: if attempts arrived from the student's account, redraw the cards.
if (window.__syncPromise) window.__syncPromise.then(changed => { if (changed && typeof render === "function") render(); });
