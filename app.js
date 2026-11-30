import {
  songs,
  ADVENT_YEAR,
  PREVIEW_AS_DAY,
  PREVIEW_UNLOCK_ALL,
  WELCOME,
} from "./songs.js";
import { tiles } from "./tiles.js";

const STORAGE_KEY = `sister-advent-opened-${ADVENT_YEAR}`;
const WELCOME_SEEN_KEY = `miri-advent-welcome-seen-${ADVENT_YEAR}`;

const $ = (sel, root = document) => root.querySelector(sel);

const doorGrid = $("#door-grid");
const toast = $("#toast");
const sheet = $("#day-sheet");
const sheetTitle = $("#sheet-title");
const sheetNote = $("#sheet-note");
const sheetDayLabel = $("#sheet-day-label");
const sheetHero = $("#sheet-hero");
const sheetImg = $("#sheet-img");
const spotifyEmbed = $("#spotify-embed");
const spotifyOpen = $("#spotify-open");

function berlinParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(
    fmt
      .formatToParts(date)
      .filter((p) => p.type !== "literal")
      .map((p) => [p.type, p.value])
  );
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

function getEffectiveToday() {
  const params = new URLSearchParams(location.search);
  const qDay = params.get("day");
  if (qDay && /^\d{1,2}$/.test(qDay)) {
    const n = Number(qDay);
    if (n >= 1 && n <= 24) {
      return { year: ADVENT_YEAR, month: 12, day: n };
    }
  }
  if (PREVIEW_AS_DAY != null && PREVIEW_AS_DAY >= 1 && PREVIEW_AS_DAY <= 24) {
    return { year: ADVENT_YEAR, month: 12, day: PREVIEW_AS_DAY };
  }
  const b = berlinParts();
  return { year: b.year, month: b.month, day: b.day };
}

function doorState(dayNum, today) {
  if (PREVIEW_UNLOCK_ALL) {
    return dayNum === today.day ? "today" : "past";
  }
  if (today.year < ADVENT_YEAR) return "locked";
  if (today.year > ADVENT_YEAR) return "past";
  if (today.month < 12) return "locked";
  if (today.month > 12) return "past";
  if (dayNum < today.day) return "past";
  if (dayNum === today.day) return "today";
  return "locked";
}

function loadOpened() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.map(Number) : []);
  } catch {
    return new Set();
  }
}

function saveOpened(set) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...set].sort((a, b) => a - b))
  );
}

let opened = loadOpened();

function songFor(day) {
  return songs.find((s) => s.day === day) || songs[0];
}

function tileFor(day) {
  return tiles.find((t) => t.day === day) || { day, src: null, fit: "contain", span: 1 };
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function renderDoors() {
  const today = getEffectiveToday();
  doorGrid.innerHTML = "";

  for (let day = 1; day <= 24; day++) {
    const state = doorState(day, today);
    const tile = tileFor(day);
    const unlocked = state !== "locked";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "door";
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", `Tag ${day}`);
    btn.dataset.day = String(day);

    if (!tile.src) btn.classList.add("door--empty");
    if (!unlocked) btn.classList.add("door--locked");
    else if (state === "today") btn.classList.add("door--today");
    if (unlocked) btn.classList.add("door--opened");

    // Image keeps its natural aspect ratio; border is on the img itself
    if (tile.src) {
      const img = document.createElement("img");
      img.className = "door__img";
      img.src = tile.src;
      img.alt = "";
      img.loading = "eager";
      img.draggable = false;
      btn.appendChild(img);
    } else {
      const ph = document.createElement("span");
      ph.className = "door__ph";
      ph.textContent = "✦";
      ph.setAttribute("aria-hidden", "true");
      btn.appendChild(ph);
    }

    const num = document.createElement("span");
    num.className = "door__num";
    num.textContent = String(day);
    btn.appendChild(num);

    btn.addEventListener("click", () => onDoorClick(day, btn, state));
    doorGrid.appendChild(btn);
  }
}

function openSheet(day) {
  const song = songFor(day);
  const tile = tileFor(day);
  sheetDayLabel.textContent = `Tag ${day}`;
  sheetTitle.textContent = song.title || `Song für Tag ${day}`;
  sheetNote.textContent = song.note || "";
  sheetNote.hidden = !song.note;
  if (tile.src) {
    sheetImg.src = tile.src;
    sheetHero.hidden = false;
  } else {
    sheetImg.src = "";
    sheetHero.hidden = true;
  }
  spotifyEmbed.src = `https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0`;
  spotifyOpen.href = `https://open.spotify.com/track/${song.spotifyId}`;
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  sheet.hidden = true;
  spotifyEmbed.src = "about:blank";
  document.body.style.overflow = "";
}

function onDoorClick(day, btn, state) {
  if (state === "locked") {
    showToast("Noch nicht — diese Tür öffnet erst an ihrem Tag");
    return;
  }

  const firstOpen = !opened.has(day);
  opened.add(day);
  saveOpened(opened);

  if (firstOpen) {
    btn.classList.add("door--pop", "door--opened");
  }

  openSheet(day);
}

const welcomeSign = $("#welcome-sign");
const welcomeTitle = $("#welcome-title");
const welcomeBody = $("#welcome-body");

function openWelcome() {
  welcomeTitle.textContent = WELCOME.title;
  welcomeBody.textContent = WELCOME.body;
  welcomeSign.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeWelcome() {
  welcomeSign.hidden = true;
  localStorage.setItem(WELCOME_SEEN_KEY, "1");
  if (sheet.hidden) document.body.style.overflow = "";
}

$("#btn-message").addEventListener("click", openWelcome);
$("#welcome-close").addEventListener("click", closeWelcome);
$("#welcome-close-bg").addEventListener("click", closeWelcome);
$("#welcome-ok").addEventListener("click", closeWelcome);

$("#sheet-close").addEventListener("click", closeSheet);
$("#sheet-close-bg").addEventListener("click", closeSheet);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!welcomeSign.hidden) closeWelcome();
  else if (!sheet.hidden) closeSheet();
});

renderDoors();

if (!localStorage.getItem(WELCOME_SEEN_KEY)) {
  openWelcome();
}
