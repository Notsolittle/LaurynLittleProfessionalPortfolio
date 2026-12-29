"use strict";

/* =========================================================
   Password Strength Checker (live demo on the project page)
   Adapted from my original demo:
   github.com/notsolittle/LaurynLittleResume/tree/main/demos/password
   ========================================================= */

const $ = (id) => document.getElementById(id);

const form = $("checker");
const input = $("password");
const confirmInput = $("confirm");
const meter = $("strength-meter");
const label = $("strength-label");
const entropyBits = $("entropy-bits");
const crackEl = $("crack-time");
const matchNote = $("match-note");
const createBtn = $("create");
const createNote = $("create-note");
const toggleBtn = $("toggle-visibility");
const lenSlider = $("len");
const lenVal = $("len-val");
const genBtn = $("gen");
const copyBtn = $("copy");
const rules = document.querySelectorAll("#requirements li");

/* ---------- Rules and weights (strict on purpose) ---------- */
const REQUIREMENTS = {
  length:  { test: (s) => s.length >= 12,          weight: 30 },
  lower:   { test: (s) => /[a-z]/.test(s),         weight: 12 },
  upper:   { test: (s) => /[A-Z]/.test(s),         weight: 12 },
  digit:   { test: (s) => /\d/.test(s),            weight: 12 },
  symbol:  { test: (s) => /[^A-Za-z0-9]/.test(s),  weight: 12 },
  repeats: { test: (s) => !/(.)\1{3,}/.test(s),    weight: 12 },
  common:  { test: (s) => !looksCommonPattern(s),  weight: 25 },
};

const CHAR_SETS = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/];
const countSets = (s) => CHAR_SETS.filter((r) => r.test(s)).length;

/* ---------- Pattern detectors ---------- */
function looksWordYearPattern(s) {
  const wordYear = /^(?=.{8,}$)[A-Za-z]+(?:of)?\d{4}[!@#$%^&*()_+{}\[\]:;<>,.?/~`\-=]*$/;
  const seasonsMonths = /(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|spring|summer|fall|autumn|winter)/i;
  return wordYear.test(s) || (seasonsMonths.test(s) && /\d{4}/.test(s));
}

const BAD_FRAGMENTS = [
  "password", "letmein", "iloveyou", "admin", "welcome", "dragon",
  "qwerty", "asdf", "zxcv", "abc", "1234", "1111",
  "sunshine", "princess", "football", "monkey", "shadow", "baseball",
  "summer", "winter", "spring", "fall",
];

function isSequential(str) {
  if (str.length < 5) return false;
  let asc = true;
  let desc = true;
  for (let i = 1; i < str.length; i++) {
    asc = asc && str.charCodeAt(i) === str.charCodeAt(i - 1) + 1;
    desc = desc && str.charCodeAt(i) === str.charCodeAt(i - 1) - 1;
  }
  return asc || desc;
}

function looksCommonPattern(s) {
  const low = s.toLowerCase();
  return BAD_FRAGMENTS.some((b) => low.includes(b)) ||
    isSequential(low) ||
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s) ||   // just an email address
    looksWordYearPattern(s);
}

/* ---------- Entropy and crack time (rough estimates) ---------- */
function estimateEntropyBits(s) {
  if (!s) return 0;
  let charset = 0;
  if (/[a-z]/.test(s)) charset += 26;
  if (/[A-Z]/.test(s)) charset += 26;
  if (/\d/.test(s)) charset += 10;
  if (/[^A-Za-z0-9]/.test(s)) charset += 33;

  // Known patterns are much easier to guess, so mark them down
  if (looksCommonPattern(s)) charset = Math.max(10, Math.floor(charset * 0.6));
  if (looksWordYearPattern(s)) charset = Math.max(8, Math.floor(charset * 0.5));

  return Math.round(s.length * Math.log2(Math.max(charset, 2)));
}

const GUESSES_PER_SECOND = 1e11; // offline attack
const TIME_UNITS = [["year", 31557600], ["day", 86400], ["hour", 3600], ["min", 60], ["sec", 1]];

function formatCrackTime(bits) {
  if (bits <= 1) return "none yet";
  const seconds = Math.pow(2, bits - 1) / GUESSES_PER_SECOND;
  for (const [name, size] of TIME_UNITS) {
    if (seconds >= size) {
      const value = (seconds / size).toFixed(1);
      return `${value} ${name}${value >= 2 ? "s" : ""}`;
    }
  }
  return "under a second";
}

/* ---------- Score and label ---------- */
function computeScore(s) {
  if (!s) return 0;
  let total = 0;
  for (const rule of Object.values(REQUIREMENTS)) {
    if (rule.test(s)) total += rule.weight;
  }
  if (s.length >= 16) total = Math.min(100, total + 5);

  const sets = countSets(s);
  if (sets < 3) total -= 15;
  if (sets === 3 && !/[^A-Za-z0-9]/.test(s)) total -= 5;
  if (looksWordYearPattern(s)) total -= 12;

  return Math.max(0, Math.min(100, total));
}

function scoreToLabel(score, s) {
  const sets = countSets(s);
  const veryStrong = score >= 92 && s.length >= 18 && sets === 4 &&
    !looksCommonPattern(s) && !/(.)\1{2,}/.test(s);
  const strong = score >= 80 && s.length >= 14 && sets >= 3 && !looksWordYearPattern(s);

  if (veryStrong) return "Very Strong";
  if (strong) return "Strong";
  if (score >= 55) return "Okay";
  if (score >= 35) return "Weak";
  return "Very Weak";
}

/* ---------- Update the page ---------- */
function updateChecklist(s) {
  rules.forEach((li) => {
    const passed = REQUIREMENTS[li.dataset.check].test(s);
    const icon = li.querySelector(".icon");
    li.classList.toggle("ok", s !== "" && passed);
    li.classList.toggle("nope", s !== "" && !passed);
    icon.textContent = s === "" ? "○" : (passed ? "✓" : "✕");  // circle, check, or x
  });
}

function updateMatch() {
  const p = input.value;
  const c = confirmInput.value;
  const match = p.length > 0 && p === c;

  matchNote.textContent = c ? (match ? "Passwords match" : "Passwords do not match") : "";
  matchNote.className = "note " + (c ? (match ? "ok" : "warn") : "");
  createBtn.disabled = !(match && computeScore(p) >= 85);
  createBtn.classList.toggle("locked", createBtn.disabled);
  createNote.textContent = "";
}

function updateAll() {
  const s = input.value;
  const score = computeScore(s);
  const bits = estimateEntropyBits(s);

  updateChecklist(s);
  meter.value = score;
  label.textContent = s ? scoreToLabel(score, s) : "Start typing";
  entropyBits.textContent = bits;
  crackEl.textContent = formatCrackTime(bits);
  updateMatch();
}

/* ---------- Generator (crypto-secure, no modulo bias) ---------- */
const CHARS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digit: "0123456789",
  symbol: "!@#$%^&*()_+{}[]|:;<>,.?/~`-=",
};

function randInt(n) {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / n) * n;
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % n;
}

function generatePassword(length, pools) {
  if (!pools.length) return "";
  const chars = pools.map((pool) => pool[randInt(pool.length)]); // one from each type
  const all = pools.join("");
  while (chars.length < length) chars.push(all[randInt(all.length)]);

  for (let i = chars.length - 1; i > 0; i--) {                    // Fisher-Yates shuffle
    const j = randInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

/* ---------- Events ---------- */
input.addEventListener("input", updateAll);
confirmInput.addEventListener("input", updateMatch);

toggleBtn.addEventListener("click", () => {
  const showing = input.type === "text";
  input.type = showing ? "password" : "text";
  toggleBtn.textContent = showing ? "Show" : "Hide";
  toggleBtn.setAttribute("aria-pressed", String(!showing));
});

lenSlider.addEventListener("input", () => { lenVal.textContent = lenSlider.value; });

genBtn.addEventListener("click", () => {
  const pools = Object.keys(CHARS)
    .filter((type) => $(`g-${type}`).checked)
    .map((type) => CHARS[type]);
  input.value = generatePassword(Number(lenSlider.value), pools);
  confirmInput.value = "";
  updateAll();
  input.focus();
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(input.value);
    copyBtn.textContent = "Copied!";
  } catch {
    copyBtn.textContent = "Copy failed";
  }
  setTimeout(() => { copyBtn.textContent = "Copy to clipboard"; }, 1200);
});

// Simulated: shows a message instead of creating a real account
form.addEventListener("submit", (event) => {
  event.preventDefault();
  createNote.className = "note ok";
  createNote.textContent = "Password accepted. (Simulated: no account was created.)";
});

updateAll();
