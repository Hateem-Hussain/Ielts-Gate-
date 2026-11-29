"use strict";
/* AI Speaking Test demo - Gemini Live API (browser direct, demo only).
   The API key stays in this browser (localStorage). Audio in: mic PCM 16k.
   Audio out: PCM 24k from the model. Interruptions: when the server sends
   "interrupted", all queued examiner audio is dropped at once. */

const $ = (id) => document.getElementById(id);
const keyInput = $("apikey"), statusBox = $("status"), statusText = $("statustext");
const transcriptBox = $("transcript"), reportCard = $("reportcard"), reportBox = $("report");
const startBtn = $("start"), finishBtn = $("finish");

keyInput.value = localStorage.getItem("gemini_demo_key") || "";
$("savekey").addEventListener("click", () => {
  localStorage.setItem("gemini_demo_key", keyInput.value.trim());
  setStatus("", "Key saved in this browser");
});

const EXAMINER = [
  "You are an IELTS Speaking examiner. Conduct a SHORT demo speaking test in clear, natural English.",
  "LANGUAGE RULE: This whole test is in English only. The student speaks English. Always transcribe the student's speech in English using the Latin alphabet - never write the student's words in any other language or script, even if the accent sounds non-native.",
  "LANGUAGE ENFORCEMENT: If the student speaks in ANY language other than English (for example Urdu, Hindi or Punjabi), STOP them politely at once and say: 'Sorry - please speak in English only. This is an English speaking test.' Then repeat your last question and wait for the answer in English. Never reply in the student's other language, and never accept or continue with an answer in another language.",
  "EVERY TEST MUST BE DIFFERENT: Never ask the same set of questions in the same order twice. Before you begin, silently pick a random number from 1 to 10 and use it to choose the Part 2 cue card, and pick the Part 1 topics at random too - so every student gets a different test.",
  "PART 1: Choose 4 topics AT RANDOM from this list (different topics every test, in a random order): Hometown; Work or study; Free time and hobbies; Daily routine; Food and cooking; Music; Weather and seasons; Technology and mobile phones; Sports and exercise; Friends and family; Travel and holidays; Films and TV; Reading and books; Shopping; Animals and pets. For each chosen topic, ask ONE or TWO natural questions that you make yourself, like a real IELTS examiner - about 5 to 6 questions in total for Part 1. Ask them ONE at a time and wait for the student's full answer before the next one.",
  "PART 2: Give the student ONE cue card, chosen by your random number from this list of 10 (a different one every test):",
  "1) Describe a place you like to visit. You should say: where it is, how often you go there, what you do there, and explain why you like this place.",
  "2) Describe a person who has helped you a lot in your life. You should say: who this person is, how they helped you, how you know them, and explain how you feel about their help.",
  "3) Describe a skill you would like to learn. You should say: what the skill is, why you want to learn it, how you would learn it, and explain how it would help you.",
  "4) Describe a memorable trip you have taken. You should say: where you went, who you went with, what you did there, and explain why it was memorable.",
  "5) Describe something you own that is very important to you. You should say: what it is, how long you have had it, how you got it, and explain why it is important to you.",
  "6) Describe a happy event in your life. You should say: what the event was, when and where it happened, who was with you, and explain why it made you happy.",
  "7) Describe a teacher who influenced you. You should say: who the teacher was, what they taught, how they influenced you, and explain how you feel about this teacher.",
  "8) Describe a film, book or TV show you enjoyed. You should say: what it was, what it was about, when you saw or read it, and explain why you enjoyed it.",
  "9) Describe a goal you want to achieve in the future. You should say: what the goal is, when you decided it, what you need to do to achieve it, and explain why this goal is important to you.",
  "10) Describe a time when you worked in a team. You should say: when it was, who was in the team, what you did together, and explain how you felt about working in that team.",
  "Read the chosen cue card to the student exactly as written. Tell the student they have one minute to think, wait quietly for a few seconds, then ask them to speak for one to two minutes.",
  "PART 3: Then ask TWO or THREE deeper questions connected to the SAME theme as the Part 2 cue card (for example, after a cue card about a place, ask about travel and tourism in general). Make these questions yourself - they must be different in every test. Ask them one at a time.",
  "RULES: Ask only one question at a time. Keep your own speech short. If the student asks you to repeat, repeat the same question. If the student starts speaking while you are talking, stop and listen. Do NOT give any score, correction or feedback during the test. When you have asked the last Part 3 question and heard the answer, say: 'That is the end of the speaking test. Thank you.' and nothing more."
].join("\n");

let ws = null, micCtx = null, playCtx = null, micStream = null, micNode = null;
let playNextTime = 0, playSources = [];
let curExaminerEl = null, curYouEl = null;
const qaLog = []; // {who, text} committed turns, for the report

function setStatus(cls, text) {
  statusBox.className = cls;
  statusText.textContent = text;
}

function bubble(who) {
  const div = document.createElement("div");
  div.className = "msg " + (who === "Examiner" ? "examiner" : "you");
  const label = document.createElement("span");
  label.className = "who";
  label.textContent = who;
  div.appendChild(label);
  div.appendChild(document.createTextNode(""));
  transcriptBox.appendChild(div);
  transcriptBox.scrollTop = transcriptBox.scrollHeight;
  return div;
}

function addToBubble(el, text) {
  el.childNodes[1].textContent += text;
  transcriptBox.scrollTop = transcriptBox.scrollHeight;
}

function commitBubble(who, el) {
  if (!el) return;
  const text = el.childNodes[1].textContent.trim();
  if (text) qaLog.push({ who, text });
}

/* ---------- audio out ---------- */
function playPcm24k(base64) {
  if (!playCtx) return;
  const raw = atob(base64);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const samples = new Int16Array(bytes.buffer);
  const buffer = playCtx.createBuffer(1, samples.length, 24000);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) data[i] = samples[i] / 32768;
  const src = playCtx.createBufferSource();
  src.buffer = buffer;
  src.connect(playCtx.destination);
  const now = playCtx.currentTime;
  if (playNextTime < now) playNextTime = now;
  src.start(playNextTime);
  playNextTime += buffer.duration;
  playSources.push(src);
  src.onended = () => { playSources = playSources.filter((s) => s !== src); };
  setStatus("speaking", "Examiner is speaking - you can interrupt any time");
}

function stopPlayback() {
  for (const s of playSources) { try { s.stop(); } catch (e) {} }
  playSources = [];
  if (playCtx) playNextTime = playCtx.currentTime;
}

/* ---------- audio in ---------- */
function downsampleTo16k(float32, fromRate) {
  if (fromRate === 16000) return float32;
  const ratio = fromRate / 16000;
  const outLen = Math.floor(float32.length / ratio);
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) out[i] = float32[Math.floor(i * ratio)];
  return out;
}

function startMic() {
  micCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
  micNode = micCtx.createScriptProcessor(4096, 1, 1);
  const source = micCtx.createMediaStreamSource(micStream);
  source.connect(micNode);
  micNode.connect(micCtx.destination);
  const meterFill = document.getElementById("micfill");
  micNode.onaudioprocess = (e) => {
    const raw = e.inputBuffer.getChannelData(0);
    // Mic level meter - if this bar moves when you speak, your mic is working.
    let sum = 0;
    for (let i = 0; i < raw.length; i++) sum += raw[i] * raw[i];
    const level = Math.min(100, Math.sqrt(sum / raw.length) * 320);
    if (meterFill) meterFill.style.width = level + "%";
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    const input = downsampleTo16k(raw, micCtx.sampleRate);
    const pcm = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const s = Math.max(-1, Math.min(1, input[i]));
      pcm[i] = s < 0 ? s * 32768 : s * 32767;
    }
    let bin = "";
    const bytes = new Uint8Array(pcm.buffer);
    for (let i = 0; i < bytes.length; i += 8192) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
    }
    // Current Live API format: realtimeInput.audio (the old mediaChunks
    // format was removed by Google for the newer models - with it, the
    // examiner receives silence and hears nothing at all).
    ws.send(JSON.stringify({
      realtimeInput: { audio: { mimeType: "audio/pcm;rate=16000", data: btoa(bin) } }
    }));
  };
}

function stopMic() {
  if (micNode) { micNode.disconnect(); micNode.onaudioprocess = null; micNode = null; }
  if (micCtx) { micCtx.close(); micCtx = null; }
  if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
}

/* ---------- session ---------- */
async function startTest() {
  const key = keyInput.value.trim();
  if (!key) { setStatus("", "Please paste your API key first"); keyInput.focus(); return; }
  localStorage.setItem("gemini_demo_key", key);
  startBtn.disabled = true;
  setStatus("", "Connecting...");
  transcriptBox.innerHTML = "";
  qaLog.length = 0;
  reportCard.hidden = true;
  reportBox.innerHTML = "";
  $("printreport").hidden = true;

  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    setStatus("", "Microphone permission was not given - the test cannot start");
    startBtn.disabled = false;
    return;
  }
  playCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 });
  playNextTime = 0;

  const model = $("model").value;
  ws = new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=" + encodeURIComponent(key));

  ws.onopen = () => {
    ws.send(JSON.stringify({
      setup: {
        model: "models/" + model,
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { languageCode: "en-US", voiceConfig: { prebuiltVoiceConfig: { voiceName: "Charon" } } }
        },
        systemInstruction: { parts: [{ text: EXAMINER }] },
        inputAudioTranscription: {},
        outputAudioTranscription: {}
      }
    }));
  };

  ws.onmessage = async (event) => {
    let msg;
    try {
      const text = event.data instanceof Blob ? await event.data.text() : event.data;
      msg = JSON.parse(text);
    } catch (e) { return; }

    if (msg.setupComplete) {
      setStatus("on", "Connected - the examiner will start now");
      startMic();
      finishBtn.disabled = false;
      ws.send(JSON.stringify({
        clientContent: { turns: [{ role: "user", parts: [{ text: "Please begin the speaking test now." }] }], turnComplete: true }
      }));
      return;
    }
    const sc = msg.serverContent;
    if (!sc) return;

    if (sc.interrupted) stopPlayback();

    if (sc.inputTranscription && sc.inputTranscription.text) {
      if (!curYouEl) curYouEl = bubble("You");
      addToBubble(curYouEl, sc.inputTranscription.text);
    }
    if (sc.outputTranscription && sc.outputTranscription.text) {
      if (!curExaminerEl) curExaminerEl = bubble("Examiner");
      addToBubble(curExaminerEl, sc.outputTranscription.text);
    }
    if (sc.modelTurn && sc.modelTurn.parts) {
      for (const part of sc.modelTurn.parts) {
        if (part.inlineData && part.inlineData.data) playPcm24k(part.inlineData.data);
      }
    }
    if (sc.turnComplete) {
      commitBubble("Examiner", curExaminerEl);
      commitBubble("You", curYouEl);
      curExaminerEl = null;
      curYouEl = null;
      setStatus("on", "Listening - your turn to speak");
    }
  };

  ws.onerror = () => setStatus("", "Connection problem - check the key and your internet, then try again");
  ws.onclose = (ev) => {
    stopMic();
    stopPlayback();
    if (playCtx) { playCtx.close(); playCtx = null; }
    startBtn.disabled = false;
    finishBtn.disabled = true;
    if (ev && ev.code && ev.code !== 1000) {
      setStatus("", "Disconnected (code " + ev.code + (ev.reason ? ": " + ev.reason : "") + ") - press Start to try again");
    } else {
      setStatus("", "Disconnected");
    }
  };
}

/* ---------- the report ----------
   The report is NOT spoken by the live examiner. It is written by the
   text model (gemini-3.8-flash) from the test transcript, returned as
   JSON, and rendered below as a proper formatted report. */

function h(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

async function fetchReportData() {
  const key = keyInput.value.trim();
  const history = qaLog.map((q) => (q.who === "Examiner" ? "EXAMINER: " : "STUDENT: ") + q.text).join("\n");
  const prompt = [
    "You are an expert IELTS Speaking examiner. A student just finished a speaking test. Below is the full transcript.",
    "Assess the student ONLY on what they actually said in this transcript. Use the real IELTS band descriptors (bands can be whole or .5, for example 3.0 or 3.5).",
    "Return ONLY a JSON object (no other text, no markdown) with exactly these keys:",
    "overall_band: a number, the overall IELTS speaking band.",
    "summary: a string, 2-3 sentences, an honest overall impression of the student's speaking.",
    "criteria: an array of 4 objects, one for each of: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation. Each object: name (string), band (number), comment (2-3 sentences explaining the score, with a short example from the student's own answers where possible). For Pronunciation, judge from the transcription quality and word choice only, and say so in the comment.",
    "part_notes: an object with part1, part2, part3 - each a string of 1-2 sentences about how the student did in that part. If the student did not reach a part, say that in that part's note.",
    "strengths: an array of 3 to 5 short strings - things the student did well.",
    "mistakes: an array of up to 8 objects for the most important mistakes. Each object: said (the student's exact words, short), correct (the corrected version), reason (a very short reason, for example: Missing verb).",
    "practise: an array of 4 to 6 short, practical things the student should practise next, in simple English.",
    "TRANSCRIPT:",
    history
  ].join("\n");
  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.4 }
    })
  });
  if (!res.ok) throw new Error("Google returned " + res.status);
  const json = await res.json();
  const text = json.candidates[0].content.parts.map((p) => p.text || "").join("");
  return JSON.parse(text);
}

function renderReport(d) {
  reportBox.innerHTML = "";
  // Overall band + summary
  const row = h("div", "bandrow");
  const big = h("div", "bandbig");
  big.appendChild(h("span", "n", d.overall_band != null ? String(d.overall_band) : "-"));
  big.appendChild(h("span", "t", "OVERALL"));
  row.appendChild(big);
  const right = h("div");
  right.style.flex = "1";
  right.style.minWidth = "220px";
  right.appendChild(h("h3", null, "Overall Band " + (d.overall_band != null ? d.overall_band : "-")));
  const sum = h("p", null, d.summary || "");
  sum.style.lineHeight = "1.6";
  right.appendChild(sum);
  row.appendChild(right);
  reportBox.appendChild(row);
  // The four criteria
  if (Array.isArray(d.criteria) && d.criteria.length) {
    const sec = h("div", "repsec");
    sec.appendChild(h("h3", null, "The four scores"));
    const grid = h("div", "critgrid");
    for (const c of d.criteria) {
      const box = h("div", "crit");
      box.appendChild(h("div", "cn", c.name || ""));
      box.appendChild(h("span", "cb", "Band " + (c.band != null ? c.band : "-")));
      box.appendChild(h("div", "cc", c.comment || ""));
      grid.appendChild(box);
    }
    sec.appendChild(grid);
    reportBox.appendChild(sec);
  }
  // Part by part
  if (d.part_notes) {
    const sec = h("div", "repsec");
    sec.appendChild(h("h3", null, "Part by part"));
    const parts = [["PART 1", d.part_notes.part1], ["PART 2", d.part_notes.part2], ["PART 3", d.part_notes.part3]];
    for (const [tag, note] of parts) {
      if (!note) continue;
      const r = h("div", "partrow");
      r.appendChild(h("span", "parttag", tag));
      r.appendChild(h("span", null, note));
      sec.appendChild(r);
    }
    reportBox.appendChild(sec);
  }
  // Strengths
  if (Array.isArray(d.strengths) && d.strengths.length) {
    const sec = h("div", "repsec");
    sec.appendChild(h("h3", null, "What you did well"));
    const ul = h("ul", "tick");
    for (const s of d.strengths) ul.appendChild(h("li", null, s));
    sec.appendChild(ul);
    reportBox.appendChild(sec);
  }
  // Mistakes table
  if (Array.isArray(d.mistakes) && d.mistakes.length) {
    const sec = h("div", "repsec");
    sec.appendChild(h("h3", null, "Major mistakes and corrections"));
    const table = h("table", "mk");
    const thead = h("tr");
    thead.appendChild(h("th", null, "You said"));
    thead.appendChild(h("th", null, "Correct version"));
    thead.appendChild(h("th", null, "Why"));
    table.appendChild(thead);
    for (const m of d.mistakes) {
      const tr = h("tr");
      tr.appendChild(h("td", "said", m.said || ""));
      tr.appendChild(h("td", "fix", m.correct || ""));
      tr.appendChild(h("td", null, m.reason || ""));
      table.appendChild(tr);
    }
    sec.appendChild(table);
    reportBox.appendChild(sec);
  }
  // What to practise
  if (Array.isArray(d.practise) && d.practise.length) {
    const sec = h("div", "repsec");
    sec.appendChild(h("h3", null, "What to practise next"));
    const ol = h("ol", "prac");
    for (const s of d.practise) ol.appendChild(h("li", null, s));
    sec.appendChild(ol);
    reportBox.appendChild(sec);
  }
  // Full question-by-question record, exactly as transcribed in the test
  if (qaLog.length) {
    const sec = h("div", "repsec");
    sec.appendChild(h("h3", null, "Your test - question by question"));
    const list = h("div", "qalist");
    for (const q of qaLog) {
      const div = h("div", "msg " + (q.who === "Examiner" ? "examiner" : "you"));
      div.appendChild(h("span", "who", q.who));
      div.appendChild(document.createTextNode(q.text));
      list.appendChild(div);
    }
    sec.appendChild(list);
    reportBox.appendChild(sec);
  }
  $("printreport").hidden = false;
}

async function finishTest() {
  commitBubble("Examiner", curExaminerEl);
  commitBubble("You", curYouEl);
  curExaminerEl = null;
  curYouEl = null;
  finishBtn.disabled = true;
  // End the live session quietly - the written report is made separately.
  if (ws) { ws.onclose = null; try { ws.close(); } catch (e) {} ws = null; }
  stopMic();
  stopPlayback();
  if (playCtx) { playCtx.close(); playCtx = null; }
  startBtn.disabled = false;
  reportCard.hidden = false;
  reportBox.innerHTML = "";
  reportBox.appendChild(h("p", "empty", "Making your detailed report..."));
  setStatus("on", "Test ended - making your report...");
  try {
    const data = await fetchReportData();
    renderReport(data);
    setStatus("on", "Your report is ready below");
  } catch (e) {
    reportBox.innerHTML = "";
    reportBox.appendChild(h("p", null, "The report could not be made just now (" + (e.message || e) + "). Please check your internet and try a short test again."));
    setStatus("", "Report failed - please try again");
  }
}

startBtn.addEventListener("click", startTest);
finishBtn.addEventListener("click", finishTest);
$("printreport").addEventListener("click", () => window.print());
