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
  "PART 1: Ask these questions ONE at a time and wait for the student's full answer before the next one:",
  "1) Where is your hometown? 2) Do you work or are you a student? 3) What do you like to do in your free time? 4) Do you prefer mornings or evenings, and why?",
  "PART 2: Then give this cue card, exactly: 'Describe a place you like to visit. You should say: where it is, how often you go there, what you do there, and explain why you like this place.' Tell the student they have one minute to think, wait quietly for a few seconds, then ask them to speak for one to two minutes.",
  "PART 3: Then ask TWO questions about travel and places, one at a time.",
  "RULES: Ask only one question at a time. Keep your own speech short. If the student asks you to repeat, repeat the same question. If the student starts speaking while you are talking, stop and listen. Do NOT give any score, correction or feedback during the test. When you have asked the last Part 3 question and heard the answer, say: 'That is the end of the speaking test. Thank you.' and nothing more."
].join("\n");

let ws = null, micCtx = null, playCtx = null, micStream = null, micNode = null;
let playNextTime = 0, playSources = [];
let curExaminerEl = null, curYouEl = null;
let reportMode = false;
const qaLog = []; // {who, text} committed turns, for the on-screen report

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
  if (reportMode && el.classList.contains("examiner")) {
    reportBox.textContent += text;
  }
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
  reportBox.textContent = "";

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

function finishTest() {
  if (!ws || ws.readyState !== WebSocket.OPEN) return;
  finishBtn.disabled = true;
  setStatus("on", "Making your report...");
  const history = qaLog.map((q) => (q.who === "Examiner" ? "EXAMINER: " : "STUDENT: ") + q.text).join("\n");
  const prompt = "The speaking test is over. Now write the FINAL REPORT as plain text only, in this exact order:\n" +
    "1) OVERALL BAND: one IELTS band score (for example 6.5).\n" +
    "2) FOUR SCORES: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation - one band each.\n" +
    "3) MAJOR MISTAKES: list the student's most important mistakes. For each one, write what the student said and the corrected version.\n" +
    "4) WHAT TO PRACTISE: simple advice to fix those mistakes.\n" +
    "Base everything only on this test transcript:\n" + history;
  ws.send(JSON.stringify({
    clientContent: { turns: [{ role: "user", parts: [{ text: prompt }] }], turnComplete: true }
  }));
  // The report text arrives as output transcription; collect it into the report box.
  reportMode = true;
  reportCard.hidden = false;
  reportBox.textContent = "";
}

startBtn.addEventListener("click", startTest);
finishBtn.addEventListener("click", finishTest);
