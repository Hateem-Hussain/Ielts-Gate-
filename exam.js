// Hateem IELTS Learning exam engine - status screen, Listening (Section 19 segment
// sequence), Reading, results, detailed review with highlight + traps.
"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const params = new URLSearchParams(location.search);
let TEST_ID = params.get("test") || (location.hash === "#reading" ? "reading-1" : "listening-1");
const PART = params.get("part") ? parseInt(params.get("part"), 10) : null;
const RANGE = (() => { const m = (params.get("range") || "").match(/^(\d+)-(\d+)$/); return m ? [parseInt(m[1], 10), parseInt(m[2], 10)] : null; })();
const CONTENT = { "listening-1": LISTENING_1, "reading-1": READING_1, "listening-pers-1": LISTENING_P1, "reading-pers-1": READING_P1, "listening-2": LISTENING_2, "reading-2": READING_2, "listening-3": LISTENING_3, "listening-idp-1": LISTENING_IDP_1, "listening-4": LISTENING_4, "listening-idp-2": LISTENING_IDP_2, "listening-5": LISTENING_5, "listening-6": LISTENING_6, "listening-7": LISTENING_7, "listening-8": LISTENING_8, "listening-idp-3": LISTENING_IDP_3, "listening-9": LISTENING_9, "listening-10": LISTENING_10, "listening-idp-4": LISTENING_IDP_4, "listening-idp-5": LISTENING_IDP_5, "listening-pers-2": LISTENING_P2, "listening-pers-3": LISTENING_P3, "listening-11": LISTENING_11, "listening-12": LISTENING_12, "listening-idp-6": LISTENING_IDP_6, "listening-idp-7": LISTENING_IDP_7, "listening-pers-4": LISTENING_P4, "listening-pers-5": LISTENING_P5, "listening-13": LISTENING_13, "listening-14": LISTENING_14, "listening-idp-8": LISTENING_IDP_8, "listening-idp-9": LISTENING_IDP_9, "listening-pers-6": LISTENING_P6, "listening-pers-7": LISTENING_P7, "listening-15": LISTENING_15, "listening-16": LISTENING_16, "listening-idp-10": LISTENING_IDP_10, "listening-idp-11": LISTENING_IDP_11, "listening-pers-8": LISTENING_P8, "listening-pers-9": LISTENING_P9, "listening-17": LISTENING_17, "listening-18": LISTENING_18, "listening-idp-12": LISTENING_IDP_12, "listening-idp-13": LISTENING_IDP_13, "listening-pers-10": LISTENING_P10, "listening-pers-11": LISTENING_P11, "listening-19": LISTENING_19, "listening-20": LISTENING_20, "listening-idp-14": LISTENING_IDP_14, "listening-idp-15": LISTENING_IDP_15, "listening-pers-12": LISTENING_P12, "listening-pers-13": LISTENING_P13, "listening-21": LISTENING_21, "listening-22": LISTENING_22, "listening-idp-16": LISTENING_IDP_16, "listening-idp-17": LISTENING_IDP_17, "listening-pers-14": LISTENING_P14, "listening-pers-15": LISTENING_P15, "listening-23": LISTENING_23, "listening-24": LISTENING_24, "listening-idp-18": LISTENING_IDP_18, "listening-idp-19": LISTENING_IDP_19, "listening-pers-16": LISTENING_P16, "listening-pers-17": LISTENING_P17, "listening-25": LISTENING_25, "listening-26": LISTENING_26, "listening-idp-20": LISTENING_IDP_20, "listening-idp-21": LISTENING_IDP_21, "listening-pers-18": LISTENING_P18, "listening-pers-19": LISTENING_P19, "listening-27": LISTENING_27, "listening-28": LISTENING_28, "listening-idp-22": LISTENING_IDP_22, "listening-idp-23": LISTENING_IDP_23, "listening-pers-20": LISTENING_P20, "listening-pers-21": LISTENING_P21, "reading-3": READING_3, "reading-4": READING_4, "reading-idp-1": READING_IDP_1, "reading-idp-2": READING_IDP_2, "reading-pers-2": READING_P2, "reading-pers-3": READING_P3, "reading-5": READING_5, "reading-6": READING_6, "reading-idp-3": READING_IDP_3, "reading-idp-4": READING_IDP_4, "reading-pers-4": READING_P4, "reading-pers-5": READING_P5, "reading-7": READING_7, "reading-8": READING_8, "reading-idp-5": READING_IDP_5, "reading-idp-6": READING_IDP_6, "reading-pers-6": READING_P6, "reading-pers-7": READING_P7, "reading-9": READING_9, "reading-10": READING_10, "reading-idp-7": READING_IDP_7, "reading-idp-8": READING_IDP_8, "reading-pers-8": READING_P8, "reading-pers-9": READING_P9, "reading-11": READING_11, "reading-12": READING_12, "reading-idp-9": READING_IDP_9, "reading-idp-10": READING_IDP_10, "reading-pers-10": READING_P10, "reading-pers-11": READING_P11, "reading-13": READING_13, "reading-14": READING_14, "reading-idp-11": READING_IDP_11, "reading-idp-12": READING_IDP_12, "reading-pers-12": READING_P12, "reading-pers-13": READING_P13, "reading-15": READING_15, "reading-16": READING_16, "reading-idp-13": READING_IDP_13, "reading-idp-14": READING_IDP_14, "reading-pers-14": READING_P14, "reading-pers-15": READING_P15, "reading-17": READING_17, "reading-18": READING_18, "reading-idp-15": READING_IDP_15, "reading-idp-16": READING_IDP_16, "reading-pers-16": READING_P16, "reading-pers-17": READING_P17, "reading-19": READING_19, "reading-20": READING_20, "reading-idp-17": READING_IDP_17, "reading-idp-18": READING_IDP_18, "reading-pers-18": READING_P18, "reading-pers-19": READING_P19, "reading-21": READING_21, "reading-22": READING_22, "reading-idp-19": READING_IDP_19, "reading-idp-20": READING_IDP_20, "reading-pers-20": READING_P20, "reading-pers-21": READING_P21, "reading-23": READING_23, "reading-24": READING_24, "reading-idp-21": READING_IDP_21, "reading-idp-22": READING_IDP_22, "reading-pers-22": READING_P22, "reading-pers-23": READING_P23, "reading-25": READING_25, "reading-26": READING_26, "reading-idp-23": READING_IDP_23, "reading-idp-24": READING_IDP_24, "reading-pers-24": READING_P24, "reading-pers-25": READING_P25, "reading-27": READING_27, "reading-idp-25": READING_IDP_25, "reading-pers-26": READING_P26, "listening-29": LISTENING_29, "listening-30": LISTENING_30, "listening-idp-24": LISTENING_IDP_24, "listening-idp-25": LISTENING_IDP_25, "listening-pers-22": LISTENING_P22, "listening-pers-23": LISTENING_P23, "listening-31": LISTENING_31, "listening-32": LISTENING_32, "listening-idp-26": LISTENING_IDP_26, "listening-idp-27": LISTENING_IDP_27, "listening-pers-24": LISTENING_P24, "listening-pers-25": LISTENING_P25, "listening-33": LISTENING_33, "listening-34": LISTENING_34, "listening-idp-28": LISTENING_IDP_28, "listening-idp-29": LISTENING_IDP_29, "listening-pers-26": LISTENING_P26, "listening-pers-27": LISTENING_P27, "listening-35": LISTENING_35, "listening-36": LISTENING_36, "listening-idp-30": LISTENING_IDP_30, "listening-idp-31": LISTENING_IDP_31, "listening-pers-28": LISTENING_P28, "listening-pers-29": LISTENING_P29, "listening-37": LISTENING_37, "listening-38": LISTENING_38, "listening-idp-32": LISTENING_IDP_32, "listening-pers-30": LISTENING_P30, "reading-28": READING_28, "reading-29": READING_29, "reading-idp-26": READING_IDP_26, "reading-idp-27": READING_IDP_27, "reading-pers-27": READING_P27, "reading-pers-28": READING_P28, "reading-30": READING_30, "reading-31": READING_31, "reading-idp-28": READING_IDP_28, "reading-idp-29": READING_IDP_29, "reading-pers-29": READING_P29, "reading-pers-30": READING_P30, "reading-32": READING_32, "reading-33": READING_33, "reading-idp-30": READING_IDP_30, "reading-idp-31": READING_IDP_31, "reading-pers-31": READING_P31, "reading-pers-32": READING_P32, "reading-34": READING_34, "reading-35": READING_35, "reading-idp-32": READING_IDP_32, "reading-pers-33": READING_P33, "writing-1": WRITING_1, "writing-2": WRITING_2, "writing-idp-1": WRITING_IDP_1, "writing-idp-2": WRITING_IDP_2, "writing-pers-1": WRITING_P1, "writing-pers-2": WRITING_P2, "writing-3": WRITING_3, "writing-4": WRITING_4, "writing-idp-3": WRITING_IDP_3, "writing-idp-4": WRITING_IDP_4, "writing-pers-3": WRITING_P3, "writing-pers-4": WRITING_P4, "writing-5": WRITING_5, "writing-6": WRITING_6, "writing-idp-5": WRITING_IDP_5, "writing-idp-6": WRITING_IDP_6, "writing-pers-5": WRITING_P5, "writing-pers-6": WRITING_P6, "writing-7": WRITING_7, "writing-8": WRITING_8, "writing-idp-7": WRITING_IDP_7, "writing-idp-8": WRITING_IDP_8, "writing-pers-7": WRITING_P7, "writing-pers-8": WRITING_P8, "writing-9": WRITING_9, "writing-10": WRITING_10, "writing-idp-9": WRITING_IDP_9, "writing-idp-10": WRITING_IDP_10, "writing-pers-9": WRITING_P9, "writing-pers-10": WRITING_P10, "writing-11": WRITING_11, "writing-12": WRITING_12, "writing-idp-11": WRITING_IDP_11, "writing-idp-12": WRITING_IDP_12, "writing-pers-11": WRITING_P11, "writing-pers-12": WRITING_P12, "writing-13": WRITING_13, "writing-14": WRITING_14, "writing-idp-13": WRITING_IDP_13, "writing-idp-14": WRITING_IDP_14, "writing-pers-13": WRITING_P13, "writing-pers-14": WRITING_P14, "writing-15": WRITING_15, "writing-16": WRITING_16, "writing-idp-15": WRITING_IDP_15, "writing-idp-16": WRITING_IDP_16, "writing-pers-15": WRITING_P15, "writing-pers-16": WRITING_P16, "writing-17": WRITING_17, "writing-18": WRITING_18, "writing-idp-17": WRITING_IDP_17, "writing-idp-18": WRITING_IDP_18, "writing-pers-17": WRITING_P17, "writing-pers-18": WRITING_P18, "writing-19": WRITING_19, "writing-20": WRITING_20, "writing-idp-19": WRITING_IDP_19, "writing-idp-20": WRITING_IDP_20, "writing-pers-19": WRITING_P19, "writing-pers-20": WRITING_P20, "writing-21": WRITING_21, "writing-22": WRITING_22, "writing-idp-21": WRITING_IDP_21, "writing-idp-22": WRITING_IDP_22, "writing-pers-21": WRITING_P21, "writing-pers-22": WRITING_P22, "writing-23": WRITING_23, "writing-24": WRITING_24, "writing-idp-23": WRITING_IDP_23, "writing-idp-24": WRITING_IDP_24, "writing-pers-23": WRITING_P23, "writing-pers-24": WRITING_P24, "writing-25": WRITING_25, "writing-26": WRITING_26, "writing-idp-25": WRITING_IDP_25, "writing-idp-26": WRITING_IDP_26, "writing-pers-25": WRITING_P25, "writing-pers-26": WRITING_P26, "writing-27": WRITING_27, "writing-28": WRITING_28, "writing-idp-27": WRITING_IDP_27, "writing-idp-28": WRITING_IDP_28, "writing-pers-27": WRITING_P27, "writing-pers-28": WRITING_P28, "writing-29": WRITING_29, "writing-30": WRITING_30, "writing-idp-29": WRITING_IDP_29, "writing-idp-30": WRITING_IDP_30, "writing-pers-29": WRITING_P29, "writing-pers-30": WRITING_P30, "writing-31": WRITING_31, "writing-32": WRITING_32, "writing-idp-31": WRITING_IDP_31, "writing-idp-32": WRITING_IDP_32, "writing-pers-31": WRITING_P31, "writing-pers-32": WRITING_P32, "writing-33": WRITING_33, "writing-34": WRITING_34, "writing-idp-33": WRITING_IDP_33, "writing-pers-33": WRITING_P33 };
const CAT = CATALOGUE.find(c => c.id === TEST_ID) || {};
let TEST = CONTENT[TEST_ID] || LISTENING_1;
const MODULE = CAT.module || "listening";
if (RANGE && MODULE !== "writing") {
  const inR = q => q.n >= RANGE[0] && q.n <= RANGE[1];
  const filt = p => ({ ...p, questions: p.questions.filter(inR), groups: p.groups.filter(g => g.range[1] >= RANGE[0] && g.range[0] <= RANGE[1]) });
  if (TEST.sections) TEST = { ...TEST, sections: TEST.sections.map(filt).filter(p => p.questions.length) };
  else TEST = { ...TEST, passages: TEST.passages.map(filt).filter(p => p.questions.length) };
}
const SCOPED = PART !== null || !!RANGE;
const scopedCount = () => MODULE === "writing" ? TEST.tasks.length : (MODULE === "listening" ? TEST.sections : TEST.passages).reduce((a, p) => a + p.questions.length, 0);
const scopeMins = () => MODULE === "writing" ? (PART === 2 ? 40 : 20) : MODULE === "listening" ? 12 : (PART ? 20 : Math.min(60, Math.max(5, Math.round(scopedCount() * 1.5))));
const startedAt = Date.now();
let MODE = "practice";
let answers = {};
let currentQ = 1, currentPart = PART || (RANGE ? (MODULE === "listening" ? TEST.sections : TEST.passages)[0].no : 1);
let finished = false;

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2800); }
function session() { try { return JSON.parse(localStorage.getItem("engnovate_session")); } catch { return null; } }
const norm = v => String(v == null ? "" : v).toLowerCase().replace(/[£.,;:!?'"]/g, "").replace(/\s+/g, " ").trim();

/* ============ STATUS SCREEN ============ */
const MODULE_INFO = {
  listening: { name: "Listening", mins: 30, desc: "4 parts, 40 questions. The recording plays as one continuous exam: introduction, section announcements, preparation pauses, then each recording." },
  reading: { name: "Reading", mins: 60, desc: "3 passages, 40 questions. The passage is on the left and the questions on the right, each with its own scroll." },
  writing: { name: "Writing", mins: 60, desc: "2 tasks in 60 minutes. Task 1: write at least 150 words in about 20 minutes. Task 2: write at least 250 words in about 40 minutes. Task 2 is worth more marks than Task 1. After you finish, you can compare your writing with a high-band model answer for each task." }
};
function studentName() {
  const s = session();
  if (!s || !s.user) return "Student";
  return s.user.name || s.user.email || "Student";
}
function statusCard(id) {
  const cat = CATALOGUE.find(c => c.id === id) || {};
  const info = MODULE_INFO[cat.module || "listening"];
  const active = id === TEST_ID;
  const partNote = active && PART ? `<div class="modtiming"><b>${MODULE === "writing" ? "Task Practice - Task " + PART + " only" : "Part Practice - Part " + PART + " only"}</b></div>` : active && RANGE ? `<div class="modtiming"><b>Section Practice - Questions ${RANGE[0]}-${RANGE[1]} only</b></div>` : "";
  return `<div class="modcard">
    <div class="modcard-head"><div><h2>${info.name}</h2><div class="modstatus not">Not completed</div><div class="modtiming">Timing: ${active && SCOPED ? scopeMins() : info.mins} minutes</div>${partNote}</div></div>
    ${active ? `<details class="infobox" open><summary>Test information. <b>Confirmed below.</b></summary>
      <div class="infobody">${PART ? (MODULE === "writing" ? `Task Practice - Task ${PART} only, from this test.` : `Part Practice - Part ${PART} only, ${(MODULE === "listening" ? TEST.sections : TEST.passages).find(p => p.no === PART).questions.length} questions from this test.`) : RANGE ? `Section Practice - Questions ${RANGE[0]}-${RANGE[1]} only, ${scopedCount()} questions from this test.` : info.desc}<br>Answers are saved as you go. You cannot return after you press Finish test.</div>
      <label class="confirmrow"><input type="checkbox" id="st-confirm"> I confirm I am ready to start.</label>
      <button class="startbtn" id="st-start" disabled>→ Start ${info.name}</button></details>`
    : `<button class="openbtn" data-open="${id}">Open ${info.name} instead</button>`}
  </div>`;
}
function buildStatus() {
  $("#st-title").textContent = PART ? `${TEST.title} - Part ${PART} Practice` : RANGE ? `${TEST.title} - Questions ${RANGE[0]}-${RANGE[1]} Practice` : TEST.title.replace(" Test 1", " Mock Test");
  $("#st-cand").textContent = studentName();
  const otherDefault = MODULE === "listening" ? "reading-1" : "listening-1";
  $("#st-cards").innerHTML = statusCard(TEST_ID) + statusCard(otherDefault);
  $$("[data-open]").forEach(b => b.addEventListener("click", () => {
    location.href = `exam.html?test=${b.dataset.open}${PART ? "&part=" + PART : RANGE ? "&range=" + RANGE[0] + "-" + RANGE[1] : ""}`;
  }));
  const conf = $("#st-confirm"), start = $("#st-start");
  if (conf) conf.addEventListener("change", () => start.disabled = !conf.checked);
  if (start) start.addEventListener("click", startTest);
  if (SCOPED) startTest(); // section / part practice opens straight into the test - no status screen
  $("#modebox").style.display = PART ? "" : "";
}
buildStatus();

/* ============ SHARED TEST UI ============ */
const partsOf = () => MODULE === "writing"
  ? TEST.tasks.filter(t => !PART || t.no === PART)
  : MODULE === "listening"
  ? TEST.sections.filter(s => !PART || s.no === PART)
  : TEST.passages.filter(p => !PART || p.no === PART);
const allQuestions = () => partsOf().flatMap(p => p.questions);
function partOfQ(n) { const p = partsOf().find(p => n >= p.range[0] && n <= p.range[1]); return p ? (MODULE === "listening" ? p.no : p.no) : 1; }

function buildBottomBar() {
  $("#bottombar").innerHTML = partsOf().map(p => `
    <div class="partgroup"><span class="partlabel">Part ${p.no}</span><span class="qnums">
    ${p.questions.map(q => `<button class="qnum" data-q="${q.n}">${q.n}</button>`).join("")}</span></div>`).join("") +
    (SCOPED ? "" : (MODULE === "listening" ? [1, 2, 3, 4] : [1, 2, 3]).filter(n => !partsOf().some(p => p.no === n)).map(n =>
      `<div class="partgroup dim"><span class="partlabel">Part ${n}</span><span class="ofcount">0 of 10</span></div>`).join(""));
  $$("#bottombar .qnum").forEach(b => b.addEventListener("click", () => gotoQ(+b.dataset.q)));
}
function markAnswered() {
  $$("#bottombar .qnum").forEach(b => {
    const n = +b.dataset.q;
    b.classList.toggle("answered", answers[n] !== undefined && answers[n] !== "");
    b.classList.toggle("current", n === currentQ);
  });
}
function gotoQ(n) {
  const part = partOfQ(n);
  if (part !== currentPart) showPart(part);
  currentQ = n;
  $$(".qitem").forEach(el => el.classList.remove("current"));
  const el = document.getElementById("q-" + n);
  if (el) { el.classList.add("current"); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
  markAnswered();
}
function showPart(no) {
  currentPart = no;
  const p = partsOf().find(x => x.no === no);
  $("#p-title").textContent = "Part " + no;
  if (MODULE === "listening") {
    $("#p-sub").textContent = `Listen and answer questions ${p.range[0]} - ${p.range[1]}.`;
    $("#test-body").innerHTML = `<div class="qscroll">${renderGroups(p)}</div>`;
  } else {
    $("#p-sub").textContent = `Read the text below and answer questions ${p.range[0]} - ${p.range[1]}.`;
    $("#test-body").innerHTML = `<div class="split">
      <div class="rp-pane"><h4>${p.title}</h4>${p.paras.map((para, i) => `<p><span class="para-tag">${para.tag}</span><br>${para.text}</p>`).join("")}</div>
      <div class="rq-pane">${renderGroups(p)}</div></div>`;
  }
  bindInputs();
  $$(".qitem input, .qitem select").forEach(el => { const n = el.dataset.q; if (n && answers[n] !== undefined) restoreInput(el, answers[n]); });
  markAnswered();
}
function restoreInput(el, val) {
  if (el.type === "radio") el.checked = el.value === String(val);
  else el.value = val;
}
function renderGroups(part) {
  return part.groups.map(g => {
    const qs = part.questions.filter(q => q.n >= g.range[0] && q.n <= g.range[1]);
    const gr = RANGE ? [Math.max(g.range[0], RANGE[0]), Math.min(g.range[1], RANGE[1])] : g.range;
    let html = `<h3>Questions ${gr[0]} - ${gr[1]}</h3><p class="qinstr">${g.instr}</p>`;
    if (g.type === "text" && g.formTitle) {
      html += `<div class="formbox"><h4>${g.formTitle}</h4>` + qs.map(q => `
        <div class="frow qitem" id="q-${q.n}"><span><span class="fnum">${q.n}</span>${q.label || q.q}</span>
        <input type="text" data-q="${q.n}" autocomplete="off"></div>`).join("") + `</div>`;
      return html;
    }
    if (g.type === "map") {
      html += renderMap(part) + `<div class="qgrid">` + qs.map(q => `
        <div class="qitem" id="q-${q.n}"><div class="qtext"><span class="qnumtag">${q.n}</span>${q.q}</div>
        <select data-q="${q.n}"><option value="">Choose a letter...</option>${["A","B","C","D","E","F","G","H"].map(L => `<option value="${L}">${L}</option>`).join("")}</select></div>`).join("") + `</div>`;
      return html;
    }
    html += `<div class="qgrid">` + qs.map(q => renderQuestion(q, g)).join("") + `</div>`;
    return html;
  }).join("");
}
function renderQuestion(q, g) {
  const tag = `<span class="qnumtag">${q.n}</span>`;
  if (q.type === "mcq" || q.type === "match") {
    return `<div class="qitem" id="q-${q.n}"><div class="qtext">${tag}${q.q}</div>
      ${q.opts.map((o, i) => `<label class="opt"><input type="radio" name="q${q.n}" data-q="${q.n}" value="${i}"> ${q.type === "match" ? String.fromCharCode(65 + i) + ". " : ""}${o}</label>`).join("")}</div>`;
  }
  if (q.type === "tfng" || q.type === "ynng") {
    const opts = q.type === "tfng" ? ["TRUE", "FALSE", "NOT GIVEN"] : ["YES", "NO", "NOT GIVEN"];
    return `<div class="qitem" id="q-${q.n}"><div class="qtext">${tag}${q.q}</div>
      ${opts.map(o => `<label class="opt"><input type="radio" name="q${q.n}" data-q="${q.n}" value="${o}"> ${o}</label>`).join("")}</div>`;
  }
  if (q.type === "headings") {
    const part = partsOf().find(p => p.questions.includes(q));
    return `<div class="qitem" id="q-${q.n}"><div class="qtext">${tag}${q.q}</div>
      <select data-q="${q.n}"><option value="">Choose a heading...</option>${part.headings.map((h, i) => `<option value="${i}">${h}</option>`).join("")}</select></div>`;
  }
  if (q.type === "matchinginfo") {
    return `<div class="qitem" id="q-${q.n}"><div class="qtext">${tag}${q.q}</div>
      <select data-q="${q.n}"><option value="">Choose a paragraph...</option>${["A","B","C","D","E"].map(L => `<option value="${L}">${L}</option>`).join("")}</select></div>`;
  }
  // text / short
  return `<div class="qitem" id="q-${q.n}"><div class="qtext">${tag}${q.q || q.label}</div>
    <input type="text" data-q="${q.n}" autocomplete="off"></div>`;
}
function renderMap(part) {
  const boxes = part.map.places.map(pl => `
    <g><rect x="${pl.x - 34}" y="${pl.y - 20}" width="68" height="40" rx="6" fill="#fff" stroke="#0a4a3e" stroke-width="1.5"/>
    <text x="${pl.x}" y="${pl.y - 1}" text-anchor="middle" font-size="15" font-weight="bold" fill="#b3001b">${pl.L}</text>
    <text x="${pl.x}" y="${pl.y + 14}" text-anchor="middle" font-size="10.5" fill="#333">${pl.label === "?" ? "" : pl.label}</text></g>`).join("");
  return `<div class="mapwrap"><div style="font-weight:bold;margin-bottom:6px">${part.map.title}</div>
  <svg viewBox="0 0 640 430" width="640" height="430">
    <rect x="8" y="8" width="624" height="414" rx="10" fill="none" stroke="#c9ccd1"/>
    <text x="320" y="34" text-anchor="middle" font-size="13" fill="#4a7a9e">~ ~ ~ sea ~ ~ ~</text>
    <path d="M170 400 L170 130 L430 130 L520 130" stroke="#d9c27a" stroke-width="16" fill="none" opacity="0.6"/>
    <text x="320" y="416" text-anchor="middle" font-size="12.5" fill="#555">▲ MAIN ENTRANCE ▲</text>
    ${boxes}</svg></div>`;
}
function bindInputs() {
  $$("#test-body input, #test-body select").forEach(el => {
    el.addEventListener("change", () => { answers[el.dataset.q] = el.type === "radio" ? el.value : el.value; saveDraft(); markAnswered(); });
    el.addEventListener("input", () => { if (el.type === "text") { answers[el.dataset.q] = el.value; saveDraft(); markAnswered(); } });
    el.addEventListener("focus", () => { currentQ = +el.dataset.q; markAnswered(); $$(".qitem").forEach(x => x.classList.remove("current")); const qi = document.getElementById("q-" + currentQ); if (qi) qi.classList.add("current"); });
  });
}
function saveDraft() { try { localStorage.setItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : RANGE ? "_r" + RANGE[0] + "-" + RANGE[1] : ""}`, JSON.stringify(answers)); } catch {} }
function loadDraft() { try { answers = JSON.parse(localStorage.getItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : RANGE ? "_r" + RANGE[0] + "-" + RANGE[1] : ""}`) || "{}"); } catch { answers = {}; } }

/* ============ TIMER ============ */
let timerInt = null;
function startTimer(totalMins) {
  let left = totalMins * 60;
  const el = $("#t-timer");
  const render = () => { const m = Math.ceil(left / 60); el.textContent = m + (m === 1 ? " minute" : " minutes") + " remaining"; if (left <= 300) el.style.color = "#b3001b"; };
  render();
  timerInt = setInterval(() => { left--; render(); if (left <= 0) { clearInterval(timerInt); finishTest(true); } }, 1000);
}

/* ============ START ============ */
function startTest() {
  const modeEl = document.querySelector('input[name="mode"]:checked'); MODE = modeEl ? modeEl.value : "practice";
  $("#view-status").hidden = true;
  $("#view-test").hidden = false;
  document.querySelector(".cand").textContent = studentName();
  loadDraft();
  if (MODULE === "writing") { startWriting(); return; }
  buildBottomBar();
  showPart(currentPart);
  gotoQ(partsOf()[0].range[0]);
  $("#t-prev").addEventListener("click", () => gotoQ(Math.max(partsOf()[0].range[0], currentQ - 1)));
  $("#t-next").addEventListener("click", () => gotoQ(Math.min(partsOf()[partsOf().length - 1].range[1], currentQ + 1)));
  $("#t-finish").addEventListener("click", () => finishTest(false));
  if (MODULE === "listening") {
    $("#a-progresswrap").title = MODE === "practice" ? "Drag to forward or rewind (Practice Mode)" : "Exam Simulation Mode - the recording plays once, without pause or rewind";
    $("#audioctl").style.display = "";
    initAudio();
    startTimer(SCOPED ? scopeMins() : 30);
  } else {
    $("#audioctl").style.display = "none";
    $("#a-progresswrap").style.display = "none";
    $("#a-timewrap").style.display = "none";
    startTimer(SCOPED ? scopeMins() : 60);
  }
}

/* ============ LISTENING AUDIO (segment sequence) ============ */
let playlist = [], segIdx = 0, segElapsed = 0, playing = false, audioDone = false, tickInt = null, pauseLeft = 0;
function buildPlaylist() {
  playlist = [];
  if (!SCOPED) playlist.push({ t: "announce", text: `This is your IELTS Listening ${TEST.title.replace("Listening ", "")}. You will hear a number of different recordings, and you will have to answer questions on what you hear. The test is in four parts.`, sec: null });
  partsOf().forEach(sec => sec.segments.forEach(sg => playlist.push({ ...sg, section: sec.no, range: sec.range })));
  // Measured from the reference recording: ~1.3s silence between spoken
  // turns, ~1.8s after announcements/instructions. Insert real gap
  // segments so the pacing feels like the exam recording, not a robot
  // reading lines back to back.
  const withGaps = [];
  playlist.forEach((sg, i) => {
    withGaps.push(sg);
    const next = playlist[i + 1];
    if (next && sg.t !== "pause" && next.t !== "pause") {
      withGaps.push({ t: "gap", sec: sg.t === "speech" ? 1.3 : 1.8, section: sg.section, range: sg.range });
    }
  });
  playlist = withGaps;
  playlist.forEach(sg => { sg.dur = (sg.t === "pause" || sg.t === "gap") ? sg.sec : Math.max(2.2, (sg.text || "").split(/\s+/).length / 2.5); });
}
function voiceFor(sp) {
  const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith("en"));
  const gb = vs.filter(v => v.lang === "en-GB");
  const pick = name => (gb.concat(vs)).find(v => v.name.toLowerCase().includes(name));
  if (sp === "f") return pick("female") || gb[0] || vs[0];
  if (sp === "f2") return pick("zira") || pick("female") || gb[0] || vs[0];
  if (sp === "m") return pick("male") || gb[1] || vs[1] || vs[0];
  if (sp === "m2") return pick("david") || pick("male") || gb[1] || vs[0];
  return gb[0] || vs[0];
}
const PITCH = { narrator: 1, f: 1.05, f2: 1.25, m: 0.85, m2: 0.7 };
function totalDur() { return playlist.reduce((a, s) => a + s.dur, 0); }
function elapsedTotal() { return playlist.slice(0, segIdx).reduce((a, s) => a + s.dur, 0) + segElapsed; }
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function drawProgress() {
  const f = totalDur() ? elapsedTotal() / totalDur() : 0;
  $("#a-progress").style.width = (f * 100) + "%";
  $("#a-knob").style.left = (f * 100) + "%";
  $("#a-cur").textContent = fmt(elapsedTotal());
}
function setSectionUI(secNo) {
  const sec = TEST.sections.find(s => s.no === secNo);
  if (sec) $("#a-section").textContent = `Section ${secNo} · Questions ${sec.range[0]}-${sec.range[1]}`;
  if (secNo !== currentPart && !PART) showPart(secNo);
  if (secNo !== currentPart && PART) { /* part practice: single section */ }
  $$("#bottombar .qnum").forEach(b => b.classList.toggle("playing", partOfQ(+b.dataset.q) === secNo));
}
function playSegment() {
  const sg = playlist[segIdx];
  if (!sg) { stopAudio(true); return; }
  segElapsed = 0;
  if (sg.section) setSectionUI(sg.section);
  if (sg.t === "pause" || sg.t === "gap") {
    pauseLeft = sg.sec;
    if (sg.t === "pause") {
      $("#a-status").textContent = MODE === "practice" ? "Preparation time - look at the questions" : "Preparation time";
      $("#prepchip").hidden = MODE !== "practice";
      $("#prep-left").textContent = pauseLeft;
    }
    clearInterval(tickInt);
    tickInt = setInterval(() => {
      if (!playing) return;
      pauseLeft--; segElapsed++;
      $("#prep-left").textContent = Math.max(0, pauseLeft);
      drawProgress();
      if (pauseLeft <= 0) { $("#prepchip").hidden = true; nextSegment(); }
    }, 1000);
    return;
  }
  $("#prepchip").hidden = true;
  $("#a-status").textContent = "Audio is playing";
  // Speak "IELTS" as one word ("eye-elts"), not spelled out letter by
  // letter. Only the spoken text changes - the transcript keeps "IELTS".
  const u = new SpeechSynthesisUtterance(sg.text.replace(/\bIELTS\b/g, "eye-elts"));
  const v = voiceFor(sg.sp || "narrator"); if (v) u.voice = v;
  u.lang = "en-GB";
  u.pitch = PITCH[sg.sp || "narrator"] || 1;
  u.rate = parseFloat($("#a-speed").value);
  u.volume = parseFloat($("#a-vol").value);
  u.onend = () => { if (playing) nextSegment(); };
  u.onerror = () => { if (playing) nextSegment(); };
  speechSynthesis.speak(u);
  clearInterval(tickInt);
  tickInt = setInterval(() => { segElapsed += 0.2 * parseFloat($("#a-speed").value); if (segElapsed > sg.dur) segElapsed = sg.dur; drawProgress(); }, 200);
}
function nextSegment() { segIdx++; segElapsed = 0; if (segIdx >= playlist.length) { stopAudio(true); return; } playSegment(); }
function startAudio() {
  if (audioDone) { segIdx = 0; audioDone = false; }
  playing = true; $("#a-play").textContent = "⏸";
  if (speechSynthesis.paused) { speechSynthesis.resume(); if (playlist[segIdx] && playlist[segIdx].t === "pause") { /* pause timer resumes via flag */ } return; }
  playSegment();
}
function pauseAudio() {
  playing = false; $("#a-play").textContent = "▶"; $("#a-status").textContent = "Audio is paused";
  speechSynthesis.pause();
}
function stopAudio(done) {
  playing = false; audioDone = done; clearInterval(tickInt);
  $("#a-play").textContent = "▶";
  $("#a-status").textContent = done ? "Audio finished" : "Audio is ready";
  if (done) { segIdx = playlist.length - 1; segElapsed = playlist[segIdx].dur; }
  drawProgress();
}
function seekTo(seconds) {
  if (MODE === "exam") return;
  seconds = Math.max(0, Math.min(totalDur() - 0.1, seconds));
  let acc = 0, i = 0;
  while (i < playlist.length - 1 && acc + playlist[i].dur <= seconds) { acc += playlist[i].dur; i++; }
  speechSynthesis.cancel();
  segIdx = i; segElapsed = seconds - acc; audioDone = false;
  if (playing) playSegment(); else drawProgress();
}
function initAudio() {
  buildPlaylist();
  $("#a-dur").textContent = fmt(totalDur());
  drawProgress();
  if (MODE === "exam") {
    ["a-play", "a-back", "a-fwd", "a-speed", "a-vol"].forEach(id => $("#" + id).disabled = true);
    $("#a-progresswrap").classList.add("locked");
    $("#a-status").textContent = "Exam Mode - audio plays once";
    setTimeout(() => { playing = true; playSegment(); }, 600);
  }
  $("#a-play").addEventListener("click", () => { if (MODE === "exam") return; playing ? pauseAudio() : startAudio(); });
  $("#a-fwd").addEventListener("click", () => seekTo(elapsedTotal() + 10));
  $("#a-back").addEventListener("click", () => seekTo(elapsedTotal() - 10));
  $("#a-progresswrap").addEventListener("click", e => { if (MODE === "exam") return; const r = e.currentTarget.getBoundingClientRect(); seekTo(((e.clientX - r.left) / r.width) * totalDur()); });
  $("#a-speed").addEventListener("change", () => { if (playing && playlist[segIdx].t !== "pause") { speechSynthesis.cancel(); playSegment(); } });
  $("#prep-skip").addEventListener("click", () => { if (playlist[segIdx] && playlist[segIdx].t === "pause") { $("#prepchip").hidden = true; nextSegment(); } });
}

/* ============ WRITING ============ */
const wordCount = t => { const s = String(t || "").trim(); return s ? s.split(/\s+/).length : 0; };
const CHART_COLORS = ["#E31E24", "#1b1b23", "#2e7d46", "#b8860b", "#4a7a9e", "#a0128a"];
function chartLegend(items) {
  return `<div class="clegend">${items.map((s, i) => `<span><i style="background:${CHART_COLORS[i % CHART_COLORS.length]}"></i>${s}</span>`).join("")}</div>`;
}
function renderChart(chart) {
  if (!chart) return "";
  const unit = chart.unit || "";
  const val = v => `${v}${unit === "%" ? "%" : ""}`;
  if (chart.headers) {
    return `<div class="chartbox"><div class="chart-title">${chart.title}</div>
      <table class="ctable"><thead><tr>${chart.headers.map(hh => `<th>${hh}</th>`).join("")}</tr></thead>
      <tbody>${chart.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  if (chart.slices) {
    const total = chart.slices.reduce((a, s) => a + s.value, 0) || 1;
    let acc = 0, paths = "";
    chart.slices.forEach((s, i) => {
      const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2; acc += s.value;
      const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      const x0 = 100 + 82 * Math.cos(a0), y0 = 100 + 82 * Math.sin(a0);
      const x1 = 100 + 82 * Math.cos(a1), y1 = 100 + 82 * Math.sin(a1);
      paths += s.value >= total ? `<circle cx="100" cy="100" r="82" fill="${CHART_COLORS[i % CHART_COLORS.length]}"/>`
        : `<path d="M100 100 L${x0.toFixed(1)} ${y0.toFixed(1)} A82 82 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${CHART_COLORS[i % CHART_COLORS.length]}" stroke="#fff" stroke-width="1.5"/>`;
    });
    return `<div class="chartbox"><div class="chart-title">${chart.title}</div><div class="pie-wrap">
      <svg viewBox="0 0 200 200" width="190" height="190">${paths}</svg>
      <div class="pie-legend">${chart.slices.map((s, i) => `<div><i style="background:${CHART_COLORS[i % CHART_COLORS.length]}"></i>${s.label} - <b>${val(s.value)}</b></div>`).join("")}</div></div></div>`;
  }
  if (!chart.series) return "";
  const allVals = chart.series.flatMap(s => s.values);
  const max = Math.max(...allVals) || 1;
  if (chart.kind === "line") {
    const W = 560, H = 250, L = 46, R = 12, T = 14, B = 32;
    const iw = W - L - R, ih = H - T - B;
    const niceMax = Math.ceil(max * 1.1);
    const x = i => L + (chart.labels.length === 1 ? iw / 2 : (i / (chart.labels.length - 1)) * iw);
    const y = v => T + ih - (v / niceMax) * ih;
    const grid = [0, 0.5, 1].map(f => { const gy = T + ih - f * ih; return `<line x1="${L}" y1="${gy}" x2="${W - R}" y2="${gy}" stroke="#e3e5e8"/><text x="${L - 6}" y="${gy + 4}" text-anchor="end">${Math.round(niceMax * f)}</text>`; }).join("");
    const lines = chart.series.map((s, si) => {
      const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
      const dots = s.values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${CHART_COLORS[si % CHART_COLORS.length]}"/>`).join("");
      return `<polyline points="${pts}" fill="none" stroke="${CHART_COLORS[si % CHART_COLORS.length]}" stroke-width="2.5"/>${dots}`;
    }).join("");
    const xlabels = chart.labels.map((lb, i) => `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">${lb}</text>`).join("");
    return `<div class="chartbox"><div class="chart-title">${chart.title}${unit ? ` (${unit})` : ""}</div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${grid}${lines}${xlabels}</svg>${chartLegend(chart.series.map(s => s.name))}</div>`;
  }
  // bar chart (horizontal grouped bars)
  const rows = chart.labels.map((lb, li) => `<div class="cb-row"><span class="cb-label">${lb}</span><div>
    ${chart.series.map((s, si) => `<div class="cb-bar"><span class="cb-track"><i style="width:${(s.values[li] / max) * 100}%;background:${CHART_COLORS[si % CHART_COLORS.length]}"></i></span><b>${val(s.values[li])}</b></div>`).join("")}
    </div></div>`).join("");
  return `<div class="chartbox"><div class="chart-title">${chart.title}${unit && unit !== "%" ? ` (${unit})` : ""}</div>${rows}${chart.series.length > 1 ? chartLegend(chart.series.map(s => s.name)) : ""}</div>`;
}
let curTask = PART || 1;
function markWritingBar() {
  $$("#bottombar .wtask").forEach(b => {
    const n = +b.dataset.task;
    b.classList.toggle("answered", wordCount(answers[n]) > 0);
    b.classList.toggle("current", n === curTask);
  });
}
function buildWritingBar() {
  $("#bottombar").innerHTML = partsOf().map(t => `
    <div class="partgroup"><span class="partlabel">Part ${t.no}</span><span class="qnums">
    <button class="qnum wtask" data-task="${t.no}">1</button></span></div>`).join("");
  $$("#bottombar .wtask").forEach(b => b.addEventListener("click", () => showWritingTask(+b.dataset.task)));
  markWritingBar();
}
function showWritingTask(no) {
  curTask = no;
  const t = TEST.tasks.find(x => x.no === no);
  $("#p-title").textContent = "Task " + no;
  $("#p-sub").textContent = `${t.instruction} Write at least ${t.minWords} words.`;
  $("#test-body").innerHTML = `<div class="split">
    <div class="rp-pane"><p class="wprompt">${String(t.prompt).replace(/\n/g, "<br>")}</p>${t.kind === "essay" ? "" : renderChart(t.chart)}</div>
    <div class="rq-pane"><textarea id="w-text" class="wtextarea" placeholder="Write your answer here..."></textarea>
    <div class="wcount">Word count: <b id="w-count">0</b> &nbsp;·&nbsp; You should write at least ${t.minWords} words.</div></div></div>`;
  const ta = $("#w-text");
  ta.value = answers[no] || "";
  const upd = () => { const w = wordCount(ta.value); const el = $("#w-count"); el.textContent = w; el.style.color = w >= t.minWords ? "#1e7a34" : "#b3001b"; };
  ta.addEventListener("input", () => { answers[no] = ta.value; saveDraft(); upd(); markWritingBar(); });
  upd();
  markWritingBar();
}
function startWriting() {
  $("#audioctl").style.display = "none";
  $("#a-progresswrap").style.display = "none";
  $("#a-timewrap").style.display = "none";
  buildWritingBar();
  showWritingTask(PART || 1);
  $("#t-prev").addEventListener("click", () => { const ts = partsOf(); const i = ts.findIndex(t => t.no === curTask); if (i > 0) showWritingTask(ts[i - 1].no); });
  $("#t-next").addEventListener("click", () => { const ts = partsOf(); const i = ts.findIndex(t => t.no === curTask); if (i < ts.length - 1) showWritingTask(ts[i + 1].no); });
  $("#t-finish").addEventListener("click", () => finishTest(false));
  startTimer(SCOPED ? scopeMins() : 60);
}
async function doFinishWriting() {
  if (finished) return;
  finished = true;
  const fbtn = $("#t-finish");
  fbtn.disabled = true; fbtn.textContent = "Submitting...";
  clearInterval(timerInt);
  const tasks = partsOf();
  const words = {};
  let attempted = 0;
  tasks.forEach(t => { const w = wordCount(answers[t.no]); words[t.no] = w; if (w > 0) attempted++; });
  const s = session();
  lastResult = { id: "att_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), test_id: TEST_ID, provider: CAT.provider || "", module: "writing", part_id: PART ? "part-" + PART : null, user_email: s ? s.user.email : "", student_name: studentName(), answers, total: tasks.length, correct: attempted, incorrect: 0, unanswered: tasks.length - attempted, band: null, time_taken_seconds: Math.round((Date.now() - startedAt) / 1000), question_performance: tasks.map(t => ({ n: t.no, type: t.no === 1 ? "task1" : "task2", correct: words[t.no] > 0 ? true : null })), section_performance: tasks.map(t => ({ part: t.no, correct: words[t.no] > 0 ? 1 : 0, total: 1 })), task_words: words, submitted_at: new Date().toISOString() };
  const saved = await saveAttempt(lastResult);
  if (!saved) {
    finished = false;
    fbtn.disabled = false; fbtn.textContent = "Finish test";
    toast("Submission failed - your writing is safe. Please check your connection and press Finish again.");
    return;
  }
  try { localStorage.removeItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : ""}`); } catch {}
  location.href = `results.html?attempt=${lastResult.id}`;
}

/* ============ FINISH / MARKING / RESULTS ============ */
function isCorrect(q) {
  const val = answers[q.n];
  if (val === undefined || val === "") return null;
  if (typeof q.a === "number") return +val === q.a;
  if (q.type === "text" || q.type === "short") return q.a.some(x => norm(x) === norm(val));
  return String(val) === String(q.a);
}
async function saveAttempt(rec) {
  const all = JSON.parse(localStorage.getItem("engnovate_attempts") || "[]");
  rec.attempt_number = all.filter(a => a.test_id === rec.test_id && a.user_email === rec.user_email).length + 1;
  all.push(rec);
  localStorage.setItem("engnovate_attempts", JSON.stringify(all));
  const cfg = window.ENGNOVATE_CONFIG || {}, s = session();
  if (cfg.SUPABASE_ANON_KEY && s && s.access_token && !s.demo) {
    try {
      const resp = await fetch(cfg.SUPABASE_URL + "/rest/v1/attempts", {
        method: "POST",
        headers: { "apikey": cfg.SUPABASE_ANON_KEY, "Authorization": "Bearer " + s.access_token, "Content-Type": "application/json", "Prefer": "return=minimal" },
        body: JSON.stringify({ user_id: s.user.id, test_id: rec.test_id, provider: rec.provider, module: rec.module, part_id: rec.part_id, attempt_number: rec.attempt_number, submitted_at: new Date().toISOString(), answers: rec.answers, total_questions: rec.total, correct_count: rec.correct, incorrect_count: rec.incorrect, unanswered_count: rec.unanswered, raw_score: rec.correct, band: rec.band, time_taken_seconds: rec.time_taken_seconds, question_performance: rec.question_performance, section_performance: rec.section_performance, status: "submitted" })
      });
      if (!resp.ok) return false;
    } catch (e) { return false; }
  }
  return true;
}
let lastResult = null;
function finishTest(auto) {
  if (finished) return;
  if (!auto) { $("#finishmodal").hidden = false; return; }
  doFinish();
}
$("#fin-yes").addEventListener("click", () => { $("#finishmodal").hidden = true; doFinish(); });
$("#fin-no").addEventListener("click", () => { $("#finishmodal").hidden = true; });
async function doFinish() {
  if (finished) return;
  if (MODULE === "writing") return doFinishWriting();
  finished = true;
  const fbtn = $("#t-finish");
  fbtn.disabled = true; fbtn.textContent = "Submitting...";
  clearInterval(timerInt); clearInterval(tickInt);
  try { speechSynthesis.cancel(); } catch {}
  const qs = allQuestions();
  let correct = 0, blank = 0;
  const qperf = qs.map(q => { const c = isCorrect(q); if (c === true) correct++; else if (c === null) blank++; return { n: q.n, type: q.type, correct: c }; });
  const wrong = qs.length - correct - blank;
  const band = SCOPED ? null : bandFor(MODULE, correct);
  const secs = partsOf().map(p => {
    const pq = p.questions; const pc = pq.filter(q => isCorrect(q) === true).length;
    return { part: p.no, correct: pc, total: pq.length };
  });
  const timeTaken = Math.round((Date.now() - startedAt) / 1000);
  const s = session();
  lastResult = { id: "att_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), test_id: TEST_ID, provider: CAT.provider || "", module: MODULE, part_id: PART ? "part-" + PART : RANGE ? "range-" + RANGE[0] + "-" + RANGE[1] : null, user_email: s ? s.user.email : "", student_name: studentName(), answers, total: qs.length, correct, incorrect: wrong, unanswered: blank, band, time_taken_seconds: timeTaken, question_performance: qperf, section_performance: secs, submitted_at: new Date().toISOString() };
  const saved = await saveAttempt(lastResult);
  if (!saved) {
    finished = false;
    fbtn.disabled = false; fbtn.textContent = "Finish test";
    toast("Submission failed - your answers are safe. Please check your connection and press Finish again.");
    return;
  }
  try { localStorage.removeItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : RANGE ? "_r" + RANGE[0] + "-" + RANGE[1] : ""}`); } catch {}
  location.href = `results.html?attempt=${lastResult.id}`;
}


