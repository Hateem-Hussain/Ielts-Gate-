// Results page - a separate route. Loads one saved attempt by ID and
// renders the summary, question-by-question analysis and detailed review.
// Refresh-safe: everything comes from the saved attempt record + test data.
"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const attemptId = new URLSearchParams(location.search).get("attempt");
const attempts = JSON.parse(localStorage.getItem("engnovate_attempts") || "[]");
const att = attempts.find(a => a.id === attemptId);
const TARGET_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>';
document.querySelector(".h3ic").innerHTML = TARGET_SVG;

if (!att) {
  document.querySelector(".resultview").innerHTML = `<div class="resultcard notfound">
    <h1>Result not found</h1>
    <p>This result link does not match any saved attempt on this device${window.ENGNOVATE_CONFIG && window.ENGNOVATE_CONFIG.SUPABASE_ANON_KEY ? "" : ""}.<br>Your attempts are listed on the Mock Tests page.</p>
    <a class="btn-line" href="tests.html">Go to Mock Tests</a></div>`;
  throw new Error("attempt not found");
}
const CONTENT = { "listening-1": LISTENING_1, "reading-1": READING_1, "listening-pers-1": LISTENING_P1, "reading-pers-1": READING_P1, "listening-2": LISTENING_2, "reading-2": READING_2, "listening-3": LISTENING_3, "listening-idp-1": LISTENING_IDP_1, "listening-4": LISTENING_4, "listening-idp-2": LISTENING_IDP_2, "listening-5": LISTENING_5, "listening-6": LISTENING_6, "listening-7": LISTENING_7, "listening-8": LISTENING_8, "listening-idp-3": LISTENING_IDP_3, "listening-9": LISTENING_9, "listening-10": LISTENING_10, "listening-idp-4": LISTENING_IDP_4, "listening-idp-5": LISTENING_IDP_5, "listening-pers-2": LISTENING_P2, "listening-pers-3": LISTENING_P3, "listening-11": LISTENING_11, "listening-12": LISTENING_12, "listening-idp-6": LISTENING_IDP_6, "listening-idp-7": LISTENING_IDP_7, "listening-pers-4": LISTENING_P4, "listening-pers-5": LISTENING_P5, "listening-13": LISTENING_13, "listening-14": LISTENING_14, "listening-idp-8": LISTENING_IDP_8, "listening-idp-9": LISTENING_IDP_9, "listening-pers-6": LISTENING_P6, "listening-pers-7": LISTENING_P7, "listening-15": LISTENING_15, "listening-16": LISTENING_16, "listening-idp-10": LISTENING_IDP_10, "listening-idp-11": LISTENING_IDP_11, "listening-pers-8": LISTENING_P8, "listening-pers-9": LISTENING_P9, "listening-17": LISTENING_17, "listening-18": LISTENING_18, "listening-idp-12": LISTENING_IDP_12, "listening-idp-13": LISTENING_IDP_13, "listening-pers-10": LISTENING_P10, "listening-pers-11": LISTENING_P11, "listening-19": LISTENING_19, "listening-20": LISTENING_20, "listening-idp-14": LISTENING_IDP_14, "listening-idp-15": LISTENING_IDP_15, "listening-pers-12": LISTENING_P12, "listening-pers-13": LISTENING_P13, "listening-21": LISTENING_21, "listening-22": LISTENING_22, "listening-idp-16": LISTENING_IDP_16, "listening-idp-17": LISTENING_IDP_17, "listening-pers-14": LISTENING_P14, "listening-pers-15": LISTENING_P15, "listening-23": LISTENING_23, "listening-24": LISTENING_24, "listening-idp-18": LISTENING_IDP_18, "listening-idp-19": LISTENING_IDP_19, "listening-pers-16": LISTENING_P16, "listening-pers-17": LISTENING_P17, "listening-25": LISTENING_25, "listening-26": LISTENING_26, "listening-idp-20": LISTENING_IDP_20, "listening-idp-21": LISTENING_IDP_21, "listening-pers-18": LISTENING_P18, "listening-pers-19": LISTENING_P19, "listening-27": LISTENING_27, "listening-28": LISTENING_28, "listening-idp-22": LISTENING_IDP_22, "listening-idp-23": LISTENING_IDP_23, "listening-pers-20": LISTENING_P20, "listening-pers-21": LISTENING_P21, "reading-3": READING_3, "reading-4": READING_4, "reading-idp-1": READING_IDP_1, "reading-idp-2": READING_IDP_2, "reading-pers-2": READING_P2, "reading-pers-3": READING_P3, "reading-5": READING_5, "reading-6": READING_6, "reading-idp-3": READING_IDP_3, "reading-idp-4": READING_IDP_4, "reading-pers-4": READING_P4, "reading-pers-5": READING_P5, "reading-7": READING_7, "reading-8": READING_8, "reading-idp-5": READING_IDP_5, "reading-idp-6": READING_IDP_6, "reading-pers-6": READING_P6, "reading-pers-7": READING_P7, "reading-9": READING_9, "reading-10": READING_10, "reading-idp-7": READING_IDP_7, "reading-idp-8": READING_IDP_8, "reading-pers-8": READING_P8, "reading-pers-9": READING_P9, "reading-11": READING_11, "reading-12": READING_12, "reading-idp-9": READING_IDP_9, "reading-idp-10": READING_IDP_10, "reading-pers-10": READING_P10, "reading-pers-11": READING_P11, "reading-13": READING_13, "reading-14": READING_14, "reading-idp-11": READING_IDP_11, "reading-idp-12": READING_IDP_12, "reading-pers-12": READING_P12, "reading-pers-13": READING_P13, "reading-15": READING_15, "reading-16": READING_16, "reading-idp-13": READING_IDP_13, "reading-idp-14": READING_IDP_14, "reading-pers-14": READING_P14, "reading-pers-15": READING_P15, "reading-17": READING_17, "reading-18": READING_18, "reading-idp-15": READING_IDP_15, "reading-idp-16": READING_IDP_16, "reading-pers-16": READING_P16, "reading-pers-17": READING_P17, "reading-19": READING_19, "reading-20": READING_20, "reading-idp-17": READING_IDP_17, "reading-idp-18": READING_IDP_18, "reading-pers-18": READING_P18, "reading-pers-19": READING_P19, "reading-21": READING_21, "reading-22": READING_22, "reading-idp-19": READING_IDP_19, "reading-idp-20": READING_IDP_20, "reading-pers-20": READING_P20, "reading-pers-21": READING_P21, "reading-23": READING_23, "reading-24": READING_24, "reading-idp-21": READING_IDP_21, "reading-idp-22": READING_IDP_22, "reading-pers-22": READING_P22, "reading-pers-23": READING_P23, "reading-25": READING_25, "reading-26": READING_26, "reading-idp-23": READING_IDP_23, "reading-idp-24": READING_IDP_24, "reading-pers-24": READING_P24, "reading-pers-25": READING_P25, "reading-27": READING_27, "reading-idp-25": READING_IDP_25, "reading-pers-26": READING_P26, "listening-29": LISTENING_29, "listening-30": LISTENING_30, "listening-idp-24": LISTENING_IDP_24, "listening-idp-25": LISTENING_IDP_25, "listening-pers-22": LISTENING_P22, "listening-pers-23": LISTENING_P23, "listening-31": LISTENING_31, "listening-32": LISTENING_32, "listening-idp-26": LISTENING_IDP_26, "listening-idp-27": LISTENING_IDP_27, "listening-pers-24": LISTENING_P24, "listening-pers-25": LISTENING_P25, "listening-33": LISTENING_33, "listening-34": LISTENING_34, "listening-idp-28": LISTENING_IDP_28, "listening-idp-29": LISTENING_IDP_29, "listening-pers-26": LISTENING_P26, "listening-pers-27": LISTENING_P27, "listening-35": LISTENING_35, "listening-36": LISTENING_36, "listening-idp-30": LISTENING_IDP_30, "listening-idp-31": LISTENING_IDP_31, "listening-pers-28": LISTENING_P28, "listening-pers-29": LISTENING_P29, "listening-37": LISTENING_37, "listening-38": LISTENING_38, "listening-idp-32": LISTENING_IDP_32, "listening-pers-30": LISTENING_P30, "reading-28": READING_28, "reading-29": READING_29, "reading-idp-26": READING_IDP_26, "reading-idp-27": READING_IDP_27, "reading-pers-27": READING_P27, "reading-pers-28": READING_P28, "reading-30": READING_30, "reading-31": READING_31, "reading-idp-28": READING_IDP_28, "reading-idp-29": READING_IDP_29, "reading-pers-29": READING_P29, "reading-pers-30": READING_P30, "reading-32": READING_32, "reading-33": READING_33, "reading-idp-30": READING_IDP_30, "reading-idp-31": READING_IDP_31, "reading-pers-31": READING_P31, "reading-pers-32": READING_P32, "reading-34": READING_34, "reading-35": READING_35, "reading-idp-32": READING_IDP_32, "reading-pers-33": READING_P33, "writing-1": WRITING_1, "writing-2": WRITING_2, "writing-idp-1": WRITING_IDP_1, "writing-idp-2": WRITING_IDP_2, "writing-pers-1": WRITING_P1, "writing-pers-2": WRITING_P2, "writing-3": WRITING_3, "writing-4": WRITING_4, "writing-idp-3": WRITING_IDP_3, "writing-idp-4": WRITING_IDP_4, "writing-pers-3": WRITING_P3, "writing-pers-4": WRITING_P4, "writing-5": WRITING_5, "writing-6": WRITING_6, "writing-idp-5": WRITING_IDP_5, "writing-idp-6": WRITING_IDP_6, "writing-pers-5": WRITING_P5, "writing-pers-6": WRITING_P6, "writing-7": WRITING_7, "writing-8": WRITING_8, "writing-idp-7": WRITING_IDP_7, "writing-idp-8": WRITING_IDP_8, "writing-pers-7": WRITING_P7, "writing-pers-8": WRITING_P8, "writing-9": WRITING_9, "writing-10": WRITING_10, "writing-idp-9": WRITING_IDP_9, "writing-idp-10": WRITING_IDP_10, "writing-pers-9": WRITING_P9, "writing-pers-10": WRITING_P10, "writing-11": WRITING_11, "writing-12": WRITING_12, "writing-idp-11": WRITING_IDP_11, "writing-idp-12": WRITING_IDP_12, "writing-pers-11": WRITING_P11, "writing-pers-12": WRITING_P12, "writing-13": WRITING_13, "writing-14": WRITING_14, "writing-idp-13": WRITING_IDP_13, "writing-idp-14": WRITING_IDP_14, "writing-pers-13": WRITING_P13, "writing-pers-14": WRITING_P14, "writing-15": WRITING_15, "writing-16": WRITING_16, "writing-idp-15": WRITING_IDP_15, "writing-idp-16": WRITING_IDP_16, "writing-pers-15": WRITING_P15, "writing-pers-16": WRITING_P16, "writing-17": WRITING_17, "writing-18": WRITING_18, "writing-idp-17": WRITING_IDP_17, "writing-idp-18": WRITING_IDP_18, "writing-pers-17": WRITING_P17, "writing-pers-18": WRITING_P18, "writing-19": WRITING_19, "writing-20": WRITING_20, "writing-idp-19": WRITING_IDP_19, "writing-idp-20": WRITING_IDP_20, "writing-pers-19": WRITING_P19, "writing-pers-20": WRITING_P20, "writing-21": WRITING_21, "writing-22": WRITING_22, "writing-idp-21": WRITING_IDP_21, "writing-idp-22": WRITING_IDP_22, "writing-pers-21": WRITING_P21, "writing-pers-22": WRITING_P22, "writing-23": WRITING_23, "writing-24": WRITING_24, "writing-idp-23": WRITING_IDP_23, "writing-idp-24": WRITING_IDP_24, "writing-pers-23": WRITING_P23, "writing-pers-24": WRITING_P24, "writing-25": WRITING_25, "writing-26": WRITING_26, "writing-idp-25": WRITING_IDP_25, "writing-idp-26": WRITING_IDP_26, "writing-pers-25": WRITING_P25, "writing-pers-26": WRITING_P26, "writing-27": WRITING_27, "writing-28": WRITING_28, "writing-idp-27": WRITING_IDP_27, "writing-idp-28": WRITING_IDP_28, "writing-pers-27": WRITING_P27, "writing-pers-28": WRITING_P28, "writing-29": WRITING_29, "writing-30": WRITING_30, "writing-idp-29": WRITING_IDP_29, "writing-idp-30": WRITING_IDP_30, "writing-pers-29": WRITING_P29, "writing-pers-30": WRITING_P30, "writing-31": WRITING_31, "writing-32": WRITING_32, "writing-idp-31": WRITING_IDP_31, "writing-idp-32": WRITING_IDP_32, "writing-pers-31": WRITING_P31, "writing-pers-32": WRITING_P32, "writing-33": WRITING_33, "writing-34": WRITING_34, "writing-idp-33": WRITING_IDP_33, "writing-pers-33": WRITING_P33 };
const TEST = CONTENT[att.test_id];
const CAT = CATALOGUE.find(c => c.id === att.test_id) || {};
const MODULE = att.module;
const RANGE_M = att.part_id && att.part_id.startsWith("range-") ? att.part_id.slice(6).split("-").map(Number) : null;
const answers = att.answers || {};

/* ============ WRITING RESULTS ============ */
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const CHART_COLORS = ["#E31E24", "#1b1b23", "#2e7d46", "#b8860b", "#4a7a9e", "#a0128a"];
function chartLegend(items) {
  return `<div class="clegend">${items.map((s, i) => `<span><i style="background:${CHART_COLORS[i % CHART_COLORS.length]}"></i>${esc(s)}</span>`).join("")}</div>`;
}
function renderChart(chart) {
  if (!chart) return "";
  const unit = chart.unit || "";
  const val = v => `${v}${unit === "%" ? "%" : ""}`;
  if (chart.headers) {
    return `<div class="chartbox"><div class="chart-title">${esc(chart.title)}</div>
      <table class="ctable"><thead><tr>${chart.headers.map(hh => `<th>${esc(hh)}</th>`).join("")}</tr></thead>
      <tbody>${chart.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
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
    return `<div class="chartbox"><div class="chart-title">${esc(chart.title)}</div><div class="pie-wrap">
      <svg viewBox="0 0 200 200" width="190" height="190">${paths}</svg>
      <div class="pie-legend">${chart.slices.map((s, i) => `<div><i style="background:${CHART_COLORS[i % CHART_COLORS.length]}"></i>${esc(s.label)} - <b>${val(s.value)}</b></div>`).join("")}</div></div></div>`;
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
    const xlabels = chart.labels.map((lb, i) => `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">${esc(lb)}</text>`).join("");
    return `<div class="chartbox"><div class="chart-title">${esc(chart.title)}${unit ? ` (${esc(unit)})` : ""}</div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${grid}${lines}${xlabels}</svg>${chartLegend(chart.series.map(s => s.name))}</div>`;
  }
  const rows = chart.labels.map((lb, li) => `<div class="cb-row"><span class="cb-label">${esc(lb)}</span><div>
    ${chart.series.map((s, si) => `<div class="cb-bar"><span class="cb-track"><i style="width:${(s.values[li] / max) * 100}%;background:${CHART_COLORS[si % CHART_COLORS.length]}"></i></span><b>${val(s.values[li])}</b></div>`).join("")}
    </div></div>`).join("");
  return `<div class="chartbox"><div class="chart-title">${esc(chart.title)}${unit && unit !== "%" ? ` (${esc(unit)})` : ""}</div>${rows}${chart.series.length > 1 ? chartLegend(chart.series.map(s => s.name)) : ""}</div>`;
}
function paras(text) {
  return String(text || "").split(/\n+/).filter(p => p.trim()).map(p => `<p style="margin-bottom:9px">${esc(p)}</p>`).join("");
}
function renderWritingResult() {
  const tasks = (TEST.tasks || []).filter(t => !att.part_id || t.no === +att.part_id.replace("part-", ""));
  const words = att.task_words || {};
  const d = new Date(att.submitted_at);
  $("#r-title").textContent = `${TEST.title}${att.part_id ? " - Task " + att.part_id.replace("part-", "") + " Practice" : ""} · Result`;
  $("#r-meta").innerHTML = `
    <div>Student: <b>${esc(att.student_name || "Student")}</b></div>
    <div>Test: <b>${esc(TEST.title)}</b></div>
    <div>Provider: <b>${esc(CAT.provider || att.provider || "-")}</b></div>
    <div>Module: <b>Writing</b></div>
    <div>Date: <b>${d.toLocaleDateString()} · ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</b></div>
    <div>Attempt: <b>#${att.attempt_number || 1}</b></div>`;
  const totalWords = tasks.reduce((a, t) => a + (words[t.no] || 0), 0);
  $("#r-score").textContent = totalWords;
  $("#r-score").nextElementSibling.textContent = "Total words";
  $("#r-band").textContent = "-";
  $("#r-band").nextElementSibling.textContent = "Band - marked by an examiner in the real test";
  $("#r-time").textContent = `${Math.floor(att.time_taken_seconds / 60)}m ${att.time_taken_seconds % 60}s`;
  $("#r-correct").textContent = `✓ ${att.correct} task${att.correct === 1 ? "" : "s"} written`;
  $("#r-wrong").textContent = "";
  $("#r-blank").textContent = att.unanswered ? `- ${att.unanswered} not attempted` : "";
  document.querySelector(".fineprint").textContent = "Writing is marked by a trained examiner in the real IELTS test, so no band is given here. Compare your writing with the model answers below - each one shows a high-band way to answer the same task.";
  $("#r-sections").innerHTML = tasks.map(t =>
    `<div class="secperf"><span>Task ${t.no}</span><b>${words[t.no] || 0} words (minimum ${t.minWords})</b></div>`).join("");
  $("#src-name").textContent = "task";
  document.querySelector(".rv-hint").textContent = "Your writing is on the left. The task and its chart are on the right, with a high-band model answer under each task.";
  document.querySelectorAll(".resh2")[0].textContent = "Your Writing, Task by Task";
  $("#qlist").innerHTML = tasks.map(t => {
    const w = words[t.no] || 0;
    const mine = answers[t.no];
    const met = w >= t.minWords;
    return `<div class="qrow">
      <b>Task ${t.no}</b> · ${t.no === 1 ? "Report" : "Essay"} · <span class="${met ? "st-ok" : "st-skip"}">${w} words - minimum ${t.minWords}${met ? " reached" : " not reached"}</span>
      <p>${esc(t.prompt)}</p>
      <div class="wbox">${mine ? esc(mine) : "Not attempted"}</div>
      <details class="modelbox"><summary>See a high-band model answer (${String(t.modelAnswer || "").trim().split(/\s+/).filter(Boolean).length} words)</summary><div class="wbox model">${paras(t.modelAnswer)}</div></details>
    </div>`;
  }).join("");
  $("#rv-questions").innerHTML = tasks.map(t => `
    <div class="rv-q"><b>Task ${t.no} - your answer</b> · ${words[t.no] || 0} words
    <div class="wbox">${answers[t.no] ? esc(answers[t.no]) : "Not attempted"}</div></div>`).join("");
  $("#rv-source").innerHTML = tasks.map(t => `
    <h4>Task ${t.no}</h4><p>${esc(t.prompt)}</p>${t.kind === "essay" ? "" : renderChart(t.chart)}
    <h4>Model answer</h4><div class="wbox model">${paras(t.modelAnswer)}</div>`).join("");
}
if (MODULE === "writing") { renderWritingResult(); throw new Error("writing result rendered"); }
const partsOf = () => {
  const all = MODULE === "listening" ? TEST.sections : TEST.passages;
  if (RANGE_M) return all.filter(p => p.range[1] >= RANGE_M[0] && p.range[0] <= RANGE_M[1])
    .map(p => ({ ...p, questions: p.questions.filter(q => q.n >= RANGE_M[0] && q.n <= RANGE_M[1]) }));
  return all.filter(p => !att.part_id || p.no === +att.part_id.replace("part-", ""));
};
const allQuestions = () => partsOf().flatMap(p => p.questions);
const norm = v => String(v == null ? "" : v).toLowerCase().replace(/[£.,;:!?'"]/g, "").replace(/\s+/g, " ").trim();
function isCorrect(q) {
  const val = answers[q.n];
  if (val === undefined || val === "") return null;
  if (typeof q.a === "number") return +val === q.a;
  if (q.type === "text" || q.type === "short") return q.a.some(x => norm(x) === norm(val));
  return String(val) === String(q.a);
}
function headingText(q, idx) { const part = partsOf().find(p => p.questions.includes(q)); return part && part.headings ? part.headings[idx] : String(idx); }
function answerText(q, val) {
  if (val === undefined || val === "") return "Not Answered";
  if (q.type === "headings") return headingText(q, +val);
  if (typeof q.a === "number") return (q.type === "match" ? String.fromCharCode(65 + +val) + ". " : "") + q.opts[+val];
  return String(val);
}
function correctText(q) {
  if (q.type === "headings") return headingText(q, q.a);
  if (typeof q.a === "number") return (q.type === "match" ? String.fromCharCode(65 + q.a) + ". " : "") + q.opts[q.a];
  if (Array.isArray(q.a) && (q.type === "text" || q.type === "short")) return q.a[0];
  return String(q.a);
}
const TYPE_NAMES = { mcq: "Multiple Choice", text: "Completion", map: "Map Labelling", match: "Matching", headings: "Matching Headings", tfng: "True / False / Not Given", ynng: "Yes / No / Not Given", matchinginfo: "Matching Information", short: "Short Answer" };

/* summary */
const qs = allQuestions();
const d = new Date(att.submitted_at);
$("#r-title").textContent = `${TEST.title}${att.part_id ? (RANGE_M ? " - Questions " + RANGE_M[0] + "-" + RANGE_M[1] + " Practice" : " - Part " + att.part_id.replace("part-", "") + " Practice") : ""} · Result`;
$("#r-meta").innerHTML = `
  <div>Student: <b>${att.student_name || "Student"}</b></div>
  <div>Test: <b>${TEST.title}</b></div>
  <div>Provider: <b>${CAT.provider || att.provider || "-"}</b></div>
  <div>Module: <b>${MODULE === "listening" ? "Listening" : "Reading"}</b></div>
  <div>Date: <b>${d.toLocaleDateString()} · ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</b></div>
  <div>Attempt: <b>#${att.attempt_number || 1}</b></div>`;
$("#r-score").textContent = `${att.correct}/${att.total}`;
$("#r-band").textContent = att.band ? att.band.toFixed(1) : "-";
$("#r-time").textContent = `${Math.floor(att.time_taken_seconds / 60)}m ${att.time_taken_seconds % 60}s`;
$("#r-correct").textContent = `✓ ${att.correct} correct`;
$("#r-wrong").textContent = `✗ ${att.incorrect} incorrect`;
$("#r-blank").textContent = `- ${att.unanswered} unanswered`;
if (att.part_id) document.querySelector(".fineprint").textContent = (RANGE_M ? "Section Practice result" : "Part Practice result") + " - a band score is given for complete tests only. " + document.querySelector(".fineprint").textContent;
$("#r-sections").innerHTML = (att.section_performance || []).map(x =>
  `<div class="secperf"><span>Part ${x.part}</span><b>${x.correct} / ${x.total}</b></div>`).join("");
$("#src-name").textContent = MODULE === "listening" ? "transcript" : "passage";

/* question-by-question */
$("#qlist").innerHTML = qs.map(q => {
  const c = isCorrect(q);
  const st = c === true ? `<span class="st-ok">Correct</span>` : c === null ? `<span class="st-skip">Not Answered</span>` : `<span class="st-bad">Incorrect</span>`;
  return `<div class="qrow">
    <b>Question ${q.n}</b> · ${TYPE_NAMES[q.type] || q.type} · ${st}
    <p>${q.q || q.label || ""}</p>
    <p>Your Answer: <b>${answerText(q, answers[q.n])}</b><br>Correct Answer: <b>${correctText(q)}</b></p>
    <button class="trapbtn" data-trap="${q.n}">${TARGET_SVG} What was the trap here?</button></div>`;
}).join("");

/* detailed review */
$("#rv-questions").innerHTML = qs.map(q => {
  const c = isCorrect(q);
  const st = c === true ? `<span class="st-ok">✓ Correct</span>` : c === null ? `<span class="st-skip">- Not answered</span>` : `<span class="st-bad">✗ Incorrect</span>`;
  return `<div class="rv-q" data-q="${q.n}"><b>Question ${q.n}</b> · ${st}
    <p>${q.q || q.label || ""}</p>
    <p>Your answer: <b>${answerText(q, answers[q.n])}</b><br>Correct answer: <b>${correctText(q)}</b></p>
    <button class="trapbtn" data-trap="${q.n}">${TARGET_SVG} What was the trap here?</button></div>`;
}).join("");
if (MODULE === "listening") {
  $("#rv-source").innerHTML = `<h4>Transcript</h4>` + partsOf().map(sec => `
    <h4>Section ${sec.no} - Questions ${sec.range[0]}-${sec.range[1]}</h4>
    ${sec.segments.map((sg, i) => sg.text ? `<div class="seg" id="seg-${sec.no}-${i}">${sg.text}</div>` : "").join("")}`).join("");
} else {
  $("#rv-source").innerHTML = partsOf().map(p => `
    <h4>Part ${p.no} - ${p.title}</h4>
    ${p.paras.map((para, i) => `<p id="para-${p.no}-${i}"><b>${para.tag}</b> · ${para.text}</p>`).join("")}`).join("");
}
function selectReviewQ(n) {
  $$("#rv-questions .rv-q").forEach(el => el.classList.toggle("sel", +el.dataset.q === n));
  $$("#rv-source .seg.hl").forEach(el => el.classList.remove("hl"));
  $$("#rv-source mark").forEach(el => el.replaceWith(document.createTextNode(el.textContent)));
  const q = qs.find(x => x.n === n);
  if (!q) return;
  if (MODULE === "listening") {
    const sec = partsOf().find(p => n >= p.range[0] && n <= p.range[1]);
    const el = document.getElementById(`seg-${sec.no}-${q.anchor}`);
    if (el) { el.classList.add("hl"); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
  } else {
    const part = partsOf().find(p => n >= p.range[0] && n <= p.range[1]);
    const pel = document.getElementById(`para-${part.no}-${q.anchor.p}`);
    if (pel) {
      if (q.anchor.quote && pel.textContent.includes(q.anchor.quote)) pel.innerHTML = pel.innerHTML.replace(q.anchor.quote, `<mark>${q.anchor.quote}</mark>`);
      else pel.classList.add("hl");
      pel.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
}
$$("#rv-questions .rv-q").forEach(el => el.addEventListener("click", e => { if (!e.target.closest("[data-trap]")) selectReviewQ(+el.dataset.q); }));
$$("[data-trap]").forEach(b => b.addEventListener("click", () => openTrap(+b.dataset.trap)));
function openTrap(n) {
  const q = qs.find(x => x.n === n);
  $("#trap-body").innerHTML = `
    <p><b>Question ${n}:</b> ${q.q || q.label || ""}</p>
    <p>Correct answer: <b>${correctText(q)}</b><br>Your answer: <b>${answerText(q, answers[q.n])}</b></p>
    <p>${q.trap}</p>
    <p style="color:#666;font-size:13.5px">Tip: read the trap, then find the exact line in the ${MODULE === "listening" ? "transcript" : "passage"} - the answer is always there, in the speaker's or writer's own words.</p>`;
  $("#trapmodal").hidden = false;
}
$("#trap-close").addEventListener("click", () => $("#trapmodal").hidden = true);
$("#trapmodal").addEventListener("click", e => { if (e.target.id === "trapmodal") $("#trapmodal").hidden = true; });
selectReviewQ(qs[0].n);
