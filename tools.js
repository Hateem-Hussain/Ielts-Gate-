// Hateem IELTS Learning - Band Score Calculators (tools page).
// All content and logic here is original Hateem IELTS Learning material.
// The two raw-score tables below match BAND_TABLES in data.js (the tables
// the mock test results page uses), so scores agree across the site.
"use strict";

// [lowest raw score for the band, band] - checked from the top down.
const LISTENING_TABLE = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [0, 2.5]];
const READING_TABLE = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [0, 2.5]];

function bandFromRaw(table, raw) {
  for (const [min, band] of table) if (raw >= min) return band;
  return 2.5;
}

// IELTS rounding: the average is rounded to the nearest half band.
// An average ending in .25 rounds up to the next half band, and one
// ending in .75 rounds up to the next whole band.
function roundHalf(value) {
  return Math.round(value * 2) / 2;
}

function overallBand(listening, reading, writing, speaking) {
  const average = (listening + reading + writing + speaking) / 4;
  return { average, band: roundHalf(average) };
}

function writingBand(task1, task2) {
  // Task 2 counts twice as much as Task 1.
  const average = (task1 + 2 * task2) / 3;
  return { average, band: roundHalf(average) };
}

function speakingBand(fluency, lexical, grammar, pronunciation) {
  const average = (fluency + lexical + grammar + pronunciation) / 4;
  return { average, band: roundHalf(average) };
}

// Let the Node test script use the same functions this page uses.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LISTENING_TABLE, READING_TABLE, bandFromRaw, roundHalf, overallBand, writingBand, speakingBand };
}

// ---- Page wiring (browser only) ----
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => (Number.isInteger(n) ? n.toFixed(1) : String(n));

  function readBand(id) {
    const el = $(id);
    const raw = el.value.trim();
    if (raw === "") return { state: "empty" };
    const v = Number(raw);
    if (!Number.isFinite(v) || v < 0 || v > 9) return { state: "error", msg: "Band scores must be between 0 and 9." };
    if (Math.abs(v * 2 - Math.round(v * 2)) > 1e-9) return { state: "error", msg: "Band scores go up in half bands, like 6.0 or 6.5. Please check your numbers." };
    return { state: "ok", value: v };
  }

  function readRaw(id) {
    const el = $(id);
    const raw = el.value.trim();
    if (raw === "") return { state: "empty" };
    const v = Number(raw);
    if (!Number.isFinite(v) || !Number.isInteger(v) || v < 0 || v > 40) return { state: "error", msg: "Please add a whole number between 0 and 40." };
    return { state: "ok", value: v };
  }

  // Shared flow: read inputs, then either show an error, wait quietly for
  // the rest (live typing), or show the result. A button click with a box
  // still empty shows a message instead of staying silent.
  function run(prefix, readers, compute, fromButton) {
    const errEl = $(prefix + "-error");
    const resEl = $(prefix + "-result");
    const detEl = $(prefix + "-detail");
    const values = [];
    let hasError = null;
    let hasEmpty = false;
    for (const read of readers) {
      const r = read();
      if (r.state === "error") { hasError = r.msg; break; }
      if (r.state === "empty") { hasEmpty = true; break; }
      values.push(r.value);
    }
    if (hasError || (hasEmpty && fromButton)) {
      errEl.textContent = hasError || "Please fill in all the boxes first.";
      errEl.hidden = false;
      resEl.textContent = "-";
      detEl.textContent = "Fix the problem above and try again.";
      return;
    }
    errEl.hidden = true;
    errEl.textContent = "";
    if (hasEmpty) {
      resEl.textContent = "-";
      detEl.textContent = detEl.dataset.wait;
      return;
    }
    const out = compute(values);
    resEl.textContent = fmt(out.band);
    detEl.textContent = out.detail;
  }

  const calculators = {
    overall: {
      prefix: "ov",
      inputs: ["ov-listening", "ov-reading", "ov-writing", "ov-speaking"],
      run(fromButton) {
        run("ov", this.inputs.map((id) => () => readBand(id)), (v) => {
          const r = overallBand(v[0], v[1], v[2], v[3]);
          return { band: r.band, detail: "Your average is " + fmt(Math.round(r.average * 100) / 100) + ", rounded to band " + fmt(r.band) + "." };
        }, fromButton);
      }
    },
    listening: {
      prefix: "li",
      inputs: ["li-raw"],
      run(fromButton) {
        run("li", [() => readRaw("li-raw")], (v) => {
          const band = bandFromRaw(LISTENING_TABLE, v[0]);
          return { band, detail: v[0] + " out of 40 gives you a Listening band of " + fmt(band) + "." };
        }, fromButton);
      }
    },
    reading: {
      prefix: "re",
      inputs: ["re-raw"],
      run(fromButton) {
        run("re", [() => readRaw("re-raw")], (v) => {
          const band = bandFromRaw(READING_TABLE, v[0]);
          return { band, detail: v[0] + " out of 40 gives you an Academic Reading band of " + fmt(band) + ". This score is indicative." };
        }, fromButton);
      }
    },
    writing: {
      prefix: "wr",
      inputs: ["wr-task1", "wr-task2"],
      run(fromButton) {
        run("wr", this.inputs.map((id) => () => readBand(id)), (v) => {
          const r = writingBand(v[0], v[1]);
          return { band: r.band, detail: "Task 1 counts once and Task 2 counts twice. That gives band " + fmt(r.band) + "." };
        }, fromButton);
      }
    },
    speaking: {
      prefix: "sp",
      inputs: ["sp-fluency", "sp-lexical", "sp-grammar", "sp-pronunciation"],
      run(fromButton) {
        run("sp", this.inputs.map((id) => () => readBand(id)), (v) => {
          const r = speakingBand(v[0], v[1], v[2], v[3]);
          return { band: r.band, detail: "Your average is " + fmt(Math.round(r.average * 100) / 100) + ", rounded to band " + fmt(r.band) + "." };
        }, fromButton);
      }
    }
  };

  for (const calc of Object.values(calculators)) {
    // Remember the starting help text so live typing can restore it.
    const detEl = $(calc.prefix + "-detail");
    if (detEl) detEl.dataset.wait = detEl.textContent;
    for (const id of calc.inputs) {
      const el = $(id);
      if (el) el.addEventListener("input", () => calc.run(false));
    }
  }
  document.querySelectorAll("[data-calc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const calc = calculators[btn.dataset.calc];
      if (calc) calc.run(true);
    });
  });
}
