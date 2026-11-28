// Engnovate exam interfaces — Listening / Reading / Writing
// All test content below is ORIGINAL Engnovate practice material.
// Listening audio is spoken by the device voice (British English when
// available) in the Cambridge-style format: instructions, parts, pauses.
"use strict";
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(() => (t.hidden = true), 2600);
}
$$("[data-soon]").forEach(el => el.addEventListener("click", () =>
  toast("This demo shows Part 1 only — the full test has all parts.")));

/* ---------------- view switching ---------------- */
$$(".switcher .sw").forEach(btn => btn.addEventListener("click", () => {
  $$(".switcher .sw").forEach(b => b.classList.toggle("active", b === btn));
  ["listening", "reading", "writing"].forEach(v =>
    $("#view-" + v).hidden = v !== btn.dataset.view);
  startTimer(btn.dataset.view);
}));

/* ---------------- timers ---------------- */
const timers = { listening: 30 * 60, reading: 60 * 60, writing: 60 * 60, _run: {} };
function startTimer(view) {
  if (timers._run[view]) return; timers._run[view] = true;
  const el = { listening: "#l-timer", reading: "#r-timer", writing: "#w-timer" }[view];
  setInterval(() => {
    if (timers[view] > 0) timers[view]--;
    const m = Math.ceil(timers[view] / 60);
    $(el).textContent = m + (m === 1 ? " minute" : " minutes") + " remaining";
    if (timers[view] <= 300) $(el).style.color = "#b3001b";
  }, 1000);
}
startTimer("listening");
// Deep links from the landing page: exam.html#reading / #writing / #listening
(function () {
  const v = (location.hash || "").replace("#", "");
  if (["listening", "reading", "writing"].includes(v)) {
    const btn = document.querySelector(`.switcher .sw[data-view="${v}"]`);
    if (btn) btn.click();
  }
})();

/* ================= LISTENING ================= */
const L_SEGMENTS = [
  "This is the IELTS Listening test. You will hear a number of different recordings, and you will have to answer questions on what you hear. There will be time for you to read the instructions and questions. The test is in four parts. Now turn to Part 1.",
  "Part 1. You will hear a telephone conversation between a hotel receptionist and a man who is booking a room. First, you have some time to look at questions 1 to 10. Now listen carefully and answer questions 1 to 10.",
  "Receptionist: Good morning, Riverside Hotel. How can I help you?",
  "Man: Good morning. I would like to book a room for next month, please. My name is Daniel Carter. I stayed with you twice last year, and the service was excellent.",
  "Receptionist: Thank you, Mr Carter. And where will you be travelling from?",
  "Man: From Manchester. I am driving down on the fourteenth of March.",
  "Receptionist: Could I take your passport number for the booking?",
  "Man: Yes, it is five one two, four seven eight, nine zero three. No wait, let me check. It ends nine three zero, not nine zero three. So, five one two, four seven eight, nine three zero.",
  "Receptionist: Thank you. And what kind of room would you like?",
  "Man: A double room, please, for two nights — the Friday and the Saturday. My wife Sarah is coming with me this time.",
  "Receptionist: Of course. What time do you expect to arrive?",
  "Man: Our train gets in at eight fifteen, but we have to collect the car first, so we should reach the hotel at about nine thirty in the evening.",
  "Receptionist: No problem. Will you be bringing the car into our car park?",
  "Man: Yes. The registration is M G, four seven two one.",
  "Receptionist: And breakfast is included. Because you are arriving late, we can bring it to your room on the first morning, if you like.",
  "Man: That would be lovely, thank you.",
  "Receptionist: Finally, a contact number, please.",
  "Man: My mobile is zero seven seven four two, five five five, three one eight.",
  "Receptionist: Perfect. That is all booked, Mr Carter. We look forward to seeing you.",
  "That is the end of Part 1. You now have some time to check your answers."
];
const L_MCQ = [
  { n: 1, q: "Mr Carter has been to the Riverside Hotel ...", opts: ["once previously.", "twice previously.", "three times previously."], a: 1 },
  { n: 2, q: "Mr Carter is travelling from ...", opts: ["London.", "Manchester.", "Leeds."], a: 1 },
  { n: 3, q: "Mr Carter's passport number is ...", opts: ["512478903.", "512478930.", "512748930."], a: 1 },
  { n: 4, q: "Mr Carter wants to book ...", opts: ["a single room for 2 nights.", "a double room for 2 nights.", "a double room for 1 night."], a: 1 },
  { n: 5, q: "Mr Carter will arrive at the hotel at ...", opts: ["8.15 p.m.", "9.30 p.m.", "10.00 p.m."], a: 1 },
  { n: 6, q: "On the first morning, breakfast will be ...", opts: ["served in the dining room.", "brought to his room.", "not included."], a: 1 }
];
const L_FORM = [
  { n: 7, label: "Guest staying with him:", hint: "first name", a: ["sarah"] },
  { n: 8, label: "Car registration:", hint: "letters + number", a: ["mg4721"] },
  { n: 9, label: "Arrival date:", hint: "day + month", a: ["14march", "march14"] },
  { n: 10, label: "Contact phone:", hint: "mobile number", a: ["07742555318"] }
];
// build MCQs
$("#l-mcq").innerHTML = L_MCQ.map(item => `
  <div class="qitem" id="lq-${item.n}">
    <div class="qtext"><span class="qnumtag">${item.n}</span>${item.q}</div>
    ${item.opts.map((o, i) => `<label class="opt"><input type="radio" name="lq${item.n}" value="${i}"> ... ${o}</label>`).join("")}
  </div>`).join("");
// build form
$("#l-form").innerHTML = `<h4>Riverside Hotel — Booking Form</h4>
  <div class="frow"><span>Name:</span><span>Daniel Carter</span></div>
  ${L_FORM.map(f => `<div class="frow"><span><span class="fnum">${f.n}</span>${f.label}</span><input id="lf-${f.n}" placeholder="${f.hint}"></div>`).join("")}
  <div class="frow"><span>Room type:</span><span>Double, 2 nights</span></div>`;
// bottom numbers
$("#l-nums").innerHTML = Array.from({ length: 10 }, (_, i) =>
  `<button class="qnum" data-q="${i + 1}">${i + 1}</button>`).join("");

let lCurrent = 1;
function lSetCurrent(n) {
  lCurrent = Math.min(10, Math.max(1, n));
  $$("#l-questions .qitem").forEach(el => el.classList.remove("current"));
  const q = $("#lq-" + lCurrent); if (q) { q.classList.add("current"); q.scrollIntoView({ block: "center", behavior: "smooth" }); }
  $$("#l-nums .qnum").forEach(b => b.classList.toggle("current", +b.dataset.q === lCurrent));
}
$$("#l-nums .qnum").forEach(b => b.addEventListener("click", () => lSetCurrent(+b.dataset.q)));
$("#l-prev").addEventListener("click", () => lSetCurrent(lCurrent - 1));
$("#l-next").addEventListener("click", () => lSetCurrent(lCurrent + 1));
document.addEventListener("change", e => {
  if (e.target.name && e.target.name.startsWith("lq"))
    $(`#l-nums .qnum[data-q="${e.target.name.slice(2)}"]`).classList.add("answered");
  if (e.target.id && e.target.id.startsWith("lf-"))
    $(`#l-nums .qnum[data-q="${e.target.id.slice(3)}"]`).classList.toggle("answered", !!e.target.value.trim());
});
lSetCurrent(1);

/* ---- audio player: fixed bar, play/pause, ±10s, red drag line ---- */
const segDur = L_SEGMENTS.map(s => Math.max(2.5, s.split(/\s+/).length / 2.5));
const totalDur = segDur.reduce((a, b) => a + b, 0);
let segIdx = 0, intra = 0, playing = false, tickInt = null, finished = false;
const cum = i => segDur.slice(0, i).reduce((a, b) => a + b, 0);
const elapsed = () => Math.min(totalDur, cum(segIdx) + intra);
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
$("#l-dur").textContent = fmt(totalDur);

function gbVoice() {
  const vs = speechSynthesis.getVoices();
  return vs.find(v => v.lang === "en-GB") || vs.find(v => v.lang && v.lang.startsWith("en")) || null;
}
function speakSegment() {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(L_SEGMENTS[segIdx]);
  const v = gbVoice(); if (v) u.voice = v;
  u.lang = "en-GB";
  u.rate = parseFloat($("#l-speed").value);
  u.volume = parseFloat($("#l-vol").value);
  u.onend = () => { if (!playing) return; if (segIdx < L_SEGMENTS.length - 1) { segIdx++; intra = 0; speakSegment(); } else { stopAudio(true); } };
  u.onerror = () => {};
  speechSynthesis.speak(u);
}
function drawProgress() {
  const f = totalDur ? elapsed() / totalDur : 0;
  $("#l-progress").style.width = (f * 100) + "%";
  $("#l-knob").style.left = (f * 100) + "%";
  $("#l-cur").textContent = fmt(elapsed());
}
function startTick() {
  clearInterval(tickInt);
  tickInt = setInterval(() => {
    intra += 0.2 * parseFloat($("#l-speed").value);
    if (intra > segDur[segIdx]) intra = segDur[segIdx];
    drawProgress();
  }, 200);
}
function playAudio() {
  if (finished) { segIdx = 0; intra = 0; finished = false; }
  playing = true; $("#l-play").textContent = "⏸";
  $("#l-status").textContent = "Audio is playing";
  speakSegment(); startTick();
}
function pauseAudio() {
  playing = false; $("#l-play").textContent = "▶";
  $("#l-status").textContent = "Audio is paused";
  speechSynthesis.pause(); clearInterval(tickInt); drawProgress();
}
function stopAudio(done) {
  playing = false; finished = !!done; clearInterval(tickInt);
  $("#l-play").textContent = "▶";
  $("#l-status").textContent = done ? "Audio finished — press play to listen again" : "Audio is ready";
  if (done) { segIdx = L_SEGMENTS.length - 1; intra = segDur[segIdx]; }
  drawProgress();
}
$("#l-play").addEventListener("click", () => {
  if (playing) { pauseAudio(); return; }
  if (speechSynthesis.paused && !finished && (segIdx || intra)) {
    playing = true; $("#l-play").textContent = "⏸";
    $("#l-status").textContent = "Audio is playing";
    speechSynthesis.resume(); startTick(); return;
  }
  playAudio();
});
function seekTo(seconds) {
  seconds = Math.max(0, Math.min(totalDur - 0.1, seconds));
  let acc = 0, i = 0;
  while (i < segDur.length - 1 && acc + segDur[i] <= seconds) { acc += segDur[i]; i++; }
  segIdx = i; intra = seconds - acc; finished = false;
  if (playing) speakSegment(); drawProgress();
}
$("#l-fwd").addEventListener("click", () => seekTo(elapsed() + 10));
$("#l-back").addEventListener("click", () => seekTo(elapsed() - 10));
$("#l-progresswrap").addEventListener("click", e => {
  const r = e.currentTarget.getBoundingClientRect();
  seekTo(((e.clientX - r.left) / r.width) * totalDur);
});
$("#l-speed").addEventListener("change", () => { if (playing) speakSegment(); });
drawProgress();

$("#l-finish").addEventListener("click", () => {
  pauseAudio();
  let score = 0, lines = [];
  L_MCQ.forEach(item => {
    const sel = document.querySelector(`input[name="lq${item.n}"]:checked`);
    const ok = sel && +sel.value === item.a;
    if (ok) score++;
    lines.push(`<div class="${ok ? "right" : "wrong"}">Q${item.n}: ${ok ? "✓ Correct" : "✗ Correct answer: " + item.opts[item.a]}</div>`);
  });
  L_FORM.forEach(f => {
    const val = ($("#lf-" + f.n).value || "").toLowerCase().replace(/[\s-]/g, "");
    const ok = f.a.includes(val);
    if (ok) score++;
    lines.push(`<div class="${ok ? "right" : "wrong"}">Q${f.n}: ${ok ? "✓ Correct" : "✗ Check the spelling / number and try again"}</div>`);
  });
  const box = $("#l-result");
  box.hidden = false;
  box.innerHTML = `<h4>Listening Part 1 — Score: ${score} / 10</h4>` + lines.join("");
  box.scrollIntoView({ behavior: "smooth" });
});

/* ================= READING ================= */
const R_HEADINGS = ["i. A problem that nearly destroyed the lake", "ii. Volunteers take the first step", "iii. Wildlife returns to the water", "iv. A famous visitor attraction", "v. Where the dirty water came from", "vi. Rules for the future", "vii. A lake in another country", "viii. The cost of the clean-up"];
const R_PARAS = [
  { tag: "A", text: "Millbrook Lake, in the middle of the city park, was once so polluted that nothing could live in it. By the 1990s the water was dark and smelled badly, and local people had stopped walking near it. Council reports from the time describe the lake as effectively dead.", a: 0 },
  { tag: "B", text: "The pollution had not come from one accident. For decades, small factories along the Mill Brook stream had washed chemicals into the water, and rain carried oil and litter from the roads into the lake after every storm.", a: 4 },
  { tag: "C", text: "In 2005, a group of local residents decided to act. They formed the Friends of Millbrook Lake and began by removing rubbish from the banks every weekend. Their work persuaded the council to fund a proper cleaning programme.", a: 1 },
  { tag: "D", text: "The results came slowly, but they came. Native plants were put back along the edges, and within five years frogs had returned. Today the lake is home to herons, kingfishers and more than twenty kinds of fish — a sight nobody expected to see again.", a: 2 },
  { tag: "E", text: "To protect the lake, new rules now limit what can be built near the stream, and factories must treat their water before it leaves their land. The Friends still test the water every month, so that any new problem is found early.", a: 5 }
];
const R_TFNG = [
  { n: 6, q: "In the 1990s, local people avoided walking near Millbrook Lake.", a: "TRUE" },
  { n: 7, q: "The council paid for the very first clean-up work in 2005.", a: "FALSE" },
  { n: 8, q: "Kingfishers were the first animals to return to the lake.", a: "NOT GIVEN" }
];
$("#r-passage").innerHTML = `<h4>The Return of Millbrook Lake</h4>` + R_PARAS.map(p =>
  `<p><span class="para-tag">Paragraph ${p.tag}</span><br>${p.text}</p>`).join("");
$("#r-match").innerHTML = R_PARAS.map((p, i) => `
  <div class="qitem" id="rq-${i + 1}">
    <div class="qtext"><span class="qnumtag">${i + 1}</span>Paragraph ${p.tag}</div>
    <select id="ra-${i + 1}"><option value="">Choose a heading...</option>
    ${R_HEADINGS.map((h, hi) => `<option value="${hi}">${h}</option>`).join("")}</select>
  </div>`).join("");
$("#r-tfng").innerHTML = R_TFNG.map(item => `
  <div class="qitem" id="rq-${item.n}">
    <div class="qtext"><span class="qnumtag">${item.n}</span>${item.q}</div>
    ${["TRUE", "FALSE", "NOT GIVEN"].map(o => `<label class="opt"><input type="radio" name="rq${item.n}" value="${o}"> ${o}</label>`).join("")}
  </div>`).join("");
$("#r-nums").innerHTML = Array.from({ length: 8 }, (_, i) =>
  `<button class="qnum" data-q="${i + 1}">${i + 1}</button>`).join("");
let rCurrent = 1;
function rSetCurrent(n) {
  rCurrent = Math.min(8, Math.max(1, n));
  $$("#r-questions .qitem").forEach(el => el.classList.remove("current"));
  const q = $("#rq-" + rCurrent); if (q) { q.classList.add("current"); q.scrollIntoView({ block: "center", behavior: "smooth" }); }
  $$("#r-nums .qnum").forEach(b => b.classList.toggle("current", +b.dataset.q === rCurrent));
}
$$("#r-nums .qnum").forEach(b => b.addEventListener("click", () => rSetCurrent(+b.dataset.q)));
$("#r-prev").addEventListener("click", () => rSetCurrent(rCurrent - 1));
$("#r-next").addEventListener("click", () => rSetCurrent(rCurrent + 1));
document.addEventListener("change", e => {
  if (e.target.id && e.target.id.startsWith("ra-"))
    $(`#r-nums .qnum[data-q="${e.target.id.slice(3)}"]`).classList.toggle("answered", e.target.value !== "");
  if (e.target.name && e.target.name.startsWith("rq"))
    $(`#r-nums .qnum[data-q="${e.target.name.slice(2)}"]`).classList.add("answered");
});
rSetCurrent(1);
$("#r-finish").addEventListener("click", () => {
  let score = 0, lines = [];
  R_PARAS.forEach((p, i) => {
    const ok = $("#ra-" + (i + 1)).value === String(p.a);
    if (ok) score++;
    lines.push(`<div class="${ok ? "right" : "wrong"}">Q${i + 1}: ${ok ? "✓ Correct" : "✗ Correct heading: " + R_HEADINGS[p.a]}</div>`);
  });
  R_TFNG.forEach(item => {
    const sel = document.querySelector(`input[name="rq${item.n}"]:checked`);
    const ok = sel && sel.value === item.a;
    if (ok) score++;
    lines.push(`<div class="${ok ? "right" : "wrong"}">Q${item.n}: ${ok ? "✓ Correct" : "✗ Correct answer: " + item.a}</div>`);
  });
  const box = $("#r-result");
  box.hidden = false;
  box.innerHTML = `<h4>Reading Part 1 — Score: ${score} / 8</h4>` + lines.join("");
  box.scrollIntoView({ behavior: "smooth" });
});

/* ================= WRITING ================= */
const W_TASKS = [
  {
    title: "Part 1", instr: "You should spend about 20 minutes on this task. Write at least 150 words.", min: 150,
    body: `<p><i>The table below shows how many people of different ages visited a city museum in two years.</i></p>
    <p><b>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</b></p>
    <table><tr><th>Age group</th><th>2019 (thousands)</th><th>2024 (thousands)</th></tr>
    <tr><td>Under 18</td><td>42</td><td>65</td></tr>
    <tr><td>18 – 30</td><td>58</td><td>74</td></tr>
    <tr><td>31 – 50</td><td>66</td><td>61</td></tr>
    <tr><td>51 – 65</td><td>39</td><td>44</td></tr>
    <tr><td>Over 65</td><td>25</td><td>38</td></tr></table>`
  },
  {
    title: "Part 2", instr: "You should spend about 40 minutes on this task. Write at least 250 words.", min: 250,
    body: `<p><b>Some people think that university education should be free for all students.</b></p>
    <p>To what extent do you agree or disagree?</p>
    <p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>`
  }
];
let wPart = 0; const wTexts = ["", ""];
function wShow(i) {
  wTexts[wPart] = $("#w-text").value;
  wPart = i;
  $("#w-parttitle").textContent = W_TASKS[i].title;
  $("#w-partinstr").textContent = W_TASKS[i].instr;
  $("#w-task").innerHTML = W_TASKS[i].body;
  $("#w-text").value = wTexts[i];
  wCount();
  $("#w-num1").classList.toggle("current", i === 0);
  $("#w-num2").textContent = i === 1 ? "current" : "0 of 1";
  $("#w-num2").style.fontWeight = i === 1 ? "bold" : "normal";
}
function wCount() {
  const words = $("#w-text").value.trim().split(/\s+/).filter(Boolean);
  $("#w-count").textContent = $("#w-text").value.trim() ? words.length : 0;
}
$("#w-text").addEventListener("input", wCount);
$("#w-next").addEventListener("click", () => wShow(Math.min(1, wPart + 1)));
$("#w-prev").addEventListener("click", () => wShow(Math.max(0, wPart - 1)));
$("#w-num1").addEventListener("click", () => wShow(0));
$("#w-num2").addEventListener("click", () => wShow(1));
$("#w-finish").addEventListener("click", () => {
  wTexts[wPart] = $("#w-text").value;
  const counts = wTexts.map(t => (t.trim() ? t.trim().split(/\s+/).filter(Boolean).length : 0));
  toast(`Writing saved — Part 1: ${counts[0]} words (target ${W_TASKS[0].min}+), Part 2: ${counts[1]} words (target ${W_TASKS[1].min}+). Checking comes in the Writing phase.`);
});
wShow(0);
