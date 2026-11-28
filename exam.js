// Engnovate exam engine — status screen, Listening (Section 19 segment
// sequence), Reading, results, detailed review with highlight + traps.
"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const params = new URLSearchParams(location.search);
let TEST_ID = params.get("test") || (location.hash === "#reading" ? "reading-1" : "listening-1");
const PART = params.get("part") ? parseInt(params.get("part"), 10) : null;
const TEST = TEST_ID === "reading-1" ? READING_1 : LISTENING_1;
const MODULE = TEST_ID === "reading-1" ? "reading" : "listening";
const CAT = CATALOGUE.find(c => c.id === TEST_ID) || {};
const startedAt = Date.now();
let MODE = "practice";
let answers = {};
let currentQ = 1, currentPart = PART || 1;
let finished = false;

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2800); }
function session() { try { return JSON.parse(localStorage.getItem("engnovate_session")); } catch { return null; } }
const norm = v => String(v == null ? "" : v).toLowerCase().replace(/[£.,;:!?'"]/g, "").replace(/\s+/g, " ").trim();

/* ============ STATUS SCREEN ============ */
const MODULE_INFO = {
  "listening-1": { name: "Listening", mins: 30, desc: "4 parts, 40 questions. The recording plays as one continuous exam: introduction, section announcements, preparation pauses, then each recording." },
  "reading-1": { name: "Reading", mins: 60, desc: "3 passages, 40 questions. The passage is on the left and the questions on the right, each with its own scroll." }
};
function statusCard(id) {
  const info = MODULE_INFO[id];
  const active = id === TEST_ID;
  const partNote = active && PART ? `<div class="modtiming"><b>Part Practice — Part ${PART} only</b></div>` : "";
  return `<div class="modcard">
    <div class="modcard-head"><div><h2>${info.name}</h2><div class="modstatus not">Not completed</div><div class="modtiming">Timing: ${info.mins} minutes</div>${partNote}</div></div>
    ${active ? `<details class="infobox" open><summary>Test information. <b>Confirmed below.</b></summary>
      <div class="infobody">${info.desc}<br>Answers are saved as you go. You cannot return after you press Finish test.</div>
      <label class="confirmrow"><input type="checkbox" id="st-confirm"> I confirm I am ready to start.</label>
      <button class="startbtn" id="st-start" disabled>→ Start ${info.name}</button></details>`
    : `<button class="openbtn" data-open="${id}">Open ${info.name} instead</button>`}
  </div>`;
}
function buildStatus() {
  $("#st-title").textContent = PART ? `${TEST.title} — Part ${PART} Practice` : TEST.title.replace(" Test 1", " Mock Test");
  $("#st-cards").innerHTML =
    statusCard("listening-1") + statusCard("reading-1") +
    `<div class="modcard"><div class="modcard-head"><div><h2>Writing</h2><div class="modstatus not">Not completed</div><div class="modtiming">Timing: 60 minutes</div></div></div>
     <div class="modtiming" style="margin-top:10px;color:#999">Coming Soon — the Writing screen is ready, tests open in the Writing phase.</div></div>`;
  $$("[data-open]").forEach(b => b.addEventListener("click", () => {
    location.href = `exam.html?test=${b.dataset.open}${PART ? "&part=" + PART : ""}`;
  }));
  const conf = $("#st-confirm"), start = $("#st-start");
  if (conf) conf.addEventListener("change", () => start.disabled = !conf.checked);
  if (start) start.addEventListener("click", startTest);
  $("#modebox").style.display = PART ? "" : "";
}
buildStatus();

/* ============ SHARED TEST UI ============ */
const partsOf = () => MODULE === "listening"
  ? TEST.sections.filter(s => !PART || s.no === PART)
  : TEST.passages.filter(p => !PART || p.no === PART);
const allQuestions = () => partsOf().flatMap(p => p.questions);
function partOfQ(n) { const p = partsOf().find(p => n >= p.range[0] && n <= p.range[1]); return p ? (MODULE === "listening" ? p.no : p.no) : 1; }

function buildBottomBar() {
  $("#bottombar").innerHTML = partsOf().map(p => `
    <div class="partgroup"><span class="partlabel">Part ${p.no}</span><span class="qnums">
    ${p.questions.map(q => `<button class="qnum" data-q="${q.n}">${q.n}</button>`).join("")}</span></div>`).join("") +
    (PART ? "" : (MODULE === "listening" ? [1, 2, 3, 4] : [1, 2, 3]).filter(n => !partsOf().some(p => p.no === n)).map(n =>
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
    $("#p-sub").textContent = `Listen and answer questions ${p.range[0]} – ${p.range[1]}.`;
    $("#test-body").innerHTML = `<div class="qscroll">${renderGroups(p)}</div>`;
  } else {
    $("#p-sub").textContent = `Read the text below and answer questions ${p.range[0]} – ${p.range[1]}.`;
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
    let html = `<h3>Questions ${g.range[0]} – ${g.range[1]}</h3><p class="qinstr">${g.instr}</p>`;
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
function saveDraft() { try { localStorage.setItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : ""}`, JSON.stringify(answers)); } catch {} }
function loadDraft() { try { answers = JSON.parse(localStorage.getItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : ""}`) || "{}"); } catch { answers = {}; } }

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
  MODE = document.querySelector('input[name="mode"]:checked').value;
  $("#view-status").hidden = true;
  $("#view-test").hidden = false;
  loadDraft();
  buildBottomBar();
  showPart(currentPart);
  gotoQ(partsOf()[0].range[0]);
  $("#t-prev").addEventListener("click", () => gotoQ(Math.max(partsOf()[0].range[0], currentQ - 1)));
  $("#t-next").addEventListener("click", () => gotoQ(Math.min(partsOf()[partsOf().length - 1].range[1], currentQ + 1)));
  $("#t-finish").addEventListener("click", () => finishTest(false));
  if (MODULE === "listening") {
    $("#audioctl").style.display = "";
    initAudio();
    startTimer(PART ? 12 : 32);
  } else {
    $("#audioctl").style.display = "none";
    $("#a-progresswrap").style.display = "none";
    $("#a-timewrap").style.display = "none";
    startTimer(PART ? 20 : 60);
  }
}

/* ============ LISTENING AUDIO (segment sequence) ============ */
let playlist = [], segIdx = 0, segElapsed = 0, playing = false, audioDone = false, tickInt = null, pauseLeft = 0;
function buildPlaylist() {
  playlist = [];
  if (!PART) playlist.push({ t: "announce", text: `This is your IELTS Listening ${TEST.title.replace("Listening ", "")}. You will hear a number of different recordings, and you will have to answer questions on what you hear. The test is in four parts.`, sec: null });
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
  if (sec) $("#a-section").textContent = `Section ${secNo} · Questions ${sec.range[0]}–${sec.range[1]}`;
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
      $("#a-status").textContent = MODE === "practice" ? "Preparation time — look at the questions" : "Preparation time";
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
  const u = new SpeechSynthesisUtterance(sg.text);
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
    $("#a-status").textContent = "Exam Mode — audio plays once";
    setTimeout(() => { playing = true; playSegment(); }, 600);
  }
  $("#a-play").addEventListener("click", () => { if (MODE === "exam") return; playing ? pauseAudio() : startAudio(); });
  $("#a-fwd").addEventListener("click", () => seekTo(elapsedTotal() + 10));
  $("#a-back").addEventListener("click", () => seekTo(elapsedTotal() - 10));
  $("#a-progresswrap").addEventListener("click", e => { if (MODE === "exam") return; const r = e.currentTarget.getBoundingClientRect(); seekTo(((e.clientX - r.left) / r.width) * totalDur()); });
  $("#a-speed").addEventListener("change", () => { if (playing && playlist[segIdx].t !== "pause") { speechSynthesis.cancel(); playSegment(); } });
  $("#prep-skip").addEventListener("click", () => { if (playlist[segIdx] && playlist[segIdx].t === "pause") { $("#prepchip").hidden = true; nextSegment(); } });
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
      await fetch(cfg.SUPABASE_URL + "/rest/v1/attempts", {
        method: "POST",
        headers: { "apikey": cfg.SUPABASE_ANON_KEY, "Authorization": "Bearer " + s.access_token, "Content-Type": "application/json", "Prefer": "return=minimal" },
        body: JSON.stringify({ user_id: s.user.id, test_id: rec.test_id, provider: rec.provider, module: rec.module, part_id: rec.part_id, attempt_number: rec.attempt_number, submitted_at: new Date().toISOString(), answers: rec.answers, total_questions: rec.total, correct_count: rec.correct, incorrect_count: rec.incorrect, unanswered_count: rec.unanswered, raw_score: rec.correct, band: rec.band, time_taken_seconds: rec.time_taken_seconds, question_performance: rec.question_performance, section_performance: rec.section_performance, status: "submitted" })
      });
    } catch (e) { /* local copy is kept regardless */ }
  }
}
let lastResult = null;
function finishTest(auto) {
  if (finished) return;
  if (!auto && !confirm("Finish the test now? You cannot change answers after this.")) return;
  finished = true;
  clearInterval(timerInt); clearInterval(tickInt);
  try { speechSynthesis.cancel(); } catch {}
  const qs = allQuestions();
  let correct = 0, blank = 0;
  const qperf = qs.map(q => { const c = isCorrect(q); if (c === true) correct++; else if (c === null) blank++; return { n: q.n, type: q.type, correct: c }; });
  const wrong = qs.length - correct - blank;
  const band = PART ? null : bandFor(MODULE, correct);
  const secs = partsOf().map(p => {
    const pq = p.questions; const pc = pq.filter(q => isCorrect(q) === true).length;
    return { part: p.no, correct: pc, total: pq.length };
  });
  const timeTaken = Math.round((Date.now() - startedAt) / 1000);
  const s = session();
  lastResult = { test_id: TEST_ID, provider: CAT.provider || "", module: MODULE, part_id: PART ? "part-" + PART : null, user_email: s ? s.user.email : "", answers, total: qs.length, correct, incorrect: wrong, unanswered: blank, band, time_taken_seconds: timeTaken, question_performance: qperf, section_performance: secs, submitted_at: new Date().toISOString() };
  saveAttempt(lastResult);
  try { localStorage.removeItem(`engnovate_draft_${TEST_ID}${PART ? "_p" + PART : ""}`); } catch {}
  $("#view-test").hidden = true;
  $("#view-result").hidden = false;
  $("#r-title").textContent = `${TEST.title}${PART ? " — Part " + PART + " Practice" : ""} · Result`;
  $("#r-score").textContent = `${correct}/${qs.length}`;
  $("#r-band").textContent = band ? band.toFixed(1) : "—";
  $("#r-time").textContent = `${Math.floor(timeTaken / 60)}m ${timeTaken % 60}s`;
  $("#r-correct").textContent = `✓ ${correct} correct`;
  $("#r-wrong").textContent = `✗ ${wrong} incorrect`;
  $("#r-blank").textContent = `– ${blank} unanswered`;
  $("#r-sections").innerHTML = secs.map(x => `<div class="secperf"><span>Part ${x.part} · Questions ${partsOf().find(p => p.no === x.part).range.join("–")}</span><b>${x.correct} / ${x.total}</b></div>`).join("");
  window.scrollTo(0, 0);
}
$("#r-review").addEventListener("click", buildReview);

/* ============ DETAILED REVIEW ============ */
function headingText(q, idx) {
  const part = partsOf().find(p => p.questions.includes(q));
  return part && part.headings ? part.headings[idx] : String(idx);
}
function answerText(q, val) {
  if (val === undefined || val === "") return "Not answered";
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
function buildReview() {
  $("#view-result").hidden = true;
  $("#view-review").hidden = false;
  const qs = allQuestions();
  $("#rv-questions").innerHTML = qs.map(q => {
    const c = isCorrect(q);
    const st = c === true ? `<span class="st-ok">✓ Correct</span>` : c === null ? `<span class="st-skip">– Not answered</span>` : `<span class="st-bad">✗ Incorrect</span>`;
    return `<div class="rv-q" data-q="${q.n}">
      <b>Question ${q.n}</b> · ${st}
      <p>${q.q || q.label || ""}</p>
      <p>Your answer: <b>${answerText(q, answers[q.n])}</b><br>Correct answer: <b>${correctText(q)}</b></p>
      <button class="trapbtn" data-trap="${q.n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> What was the trap here?</button></div>`;
  }).join("");
  if (MODULE === "listening") {
    $("#rv-source").innerHTML = `<h4>Transcript</h4>` + partsOf().map(sec => `
      <h4>Section ${sec.no} — Questions ${sec.range[0]}–${sec.range[1]}</h4>
      ${sec.segments.map((sg, i) => sg.text ? `<div class="seg" id="seg-${sec.no}-${i}">${sg.t === "speech" ? `<b>${sg.sp === "f" || sg.sp === "f2" ? "Speaker:" : "Speaker:"}</b> ` : ""}${sg.text}</div>` : "").join("")}`).join("");
  } else {
    $("#rv-source").innerHTML = partsOf().map(p => `
      <h4>Part ${p.no} — ${p.title}</h4>
      ${p.paras.map((para, i) => `<p id="para-${p.no}-${i}"><b>${para.tag}</b> · ${para.text}</p>`).join("")}`).join("");
  }
  $$("#rv-questions .rv-q").forEach(el => el.addEventListener("click", e => {
    if (e.target.dataset.trap) return;
    selectReviewQ(+el.dataset.q);
  }));
  $$("[data-trap]").forEach(b => b.addEventListener("click", () => openTrap(+b.dataset.trap)));
  selectReviewQ(qs[0].n);
}
function selectReviewQ(n) {
  $$("#rv-questions .rv-q").forEach(el => el.classList.toggle("sel", +el.dataset.q === n));
  $$("#rv-source .seg.hl, #rv-source mark").forEach(el => { if (el.tagName === "MARK") el.replaceWith(document.createTextNode(el.textContent)); else el.classList.remove("hl"); });
  const q = allQuestions().find(x => x.n === n);
  if (!q) return;
  if (MODULE === "listening") {
    const sec = partsOf().find(p => n >= p.range[0] && n <= p.range[1]);
    const el = document.getElementById(`seg-${sec.no}-${q.anchor}`);
    if (el) { el.classList.add("hl"); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
  } else {
    const part = partsOf().find(p => n >= p.range[0] && n <= p.range[1]);
    const pel = document.getElementById(`para-${part.no}-${q.anchor.p}`);
    if (pel) {
      if (q.anchor.quote && pel.textContent.includes(q.anchor.quote)) {
        pel.innerHTML = pel.innerHTML.replace(q.anchor.quote, `<mark>${q.anchor.quote}</mark>`);
      } else pel.classList.add("hl");
      pel.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
}
function openTrap(n) {
  const q = allQuestions().find(x => x.n === n);
  $("#trap-body").innerHTML = `
    <p><b>Question ${n}:</b> ${q.q || q.label || ""}</p>
    <p>Correct answer: <b>${correctText(q)}</b><br>Your answer: <b>${answerText(q, answers[q.n])}</b></p>
    <p>${q.trap}</p>
    <p style="color:#666;font-size:13.5px">Tip: read the trap, then find the exact line in the ${MODULE === "listening" ? "transcript" : "passage"} on the review screen — the answer is always there, in the speaker's or writer's own words.</p>`;
  $("#trapmodal").hidden = false;
}
$("#trap-close").addEventListener("click", () => $("#trapmodal").hidden = true);
$("#trapmodal").addEventListener("click", e => { if (e.target.id === "trapmodal") $("#trapmodal").hidden = true; });
$("#rv-back").addEventListener("click", () => { $("#view-review").hidden = true; $("#view-result").hidden = false; });
