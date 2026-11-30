import { songs, ADVENT_YEAR, PREVIEW_AS_DAY } from "./songs.js";

const STORAGE_KEY = `sister-advent-opened-${ADVENT_YEAR}`;
const DOOR_ICONS = [
  "door-gift",
  "door-cocoa",
  "door-tree",
  "door-cookie",
  "door-star",
  "door-wreath",
  "door-mitten",
  "door-candle",
];

const $ = (sel, root = document) => root.querySelector(sel);

const screenWelcome = $("#screen-welcome");
const screenCalendar = $("#screen-calendar");
const doorGrid = $("#door-grid");
const dateBadge = $("#date-badge");
const toast = $("#toast");
const sheet = $("#day-sheet");
const sheetTitle = $("#sheet-title");
const sheetNote = $("#sheet-note");
const sheetDayLabel = $("#sheet-day-label");
const sheetArt = $("#sheet-art");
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
    fmt.formatToParts(date).filter((p) => p.type !== "literal").map((p) => [p.type, p.value])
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

/** Effective "today" for unlock logic (supports PREVIEW_AS_DAY). */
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
  // Before advent year December, or wrong year: all locked unless preview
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
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set].sort((a, b) => a - b)));
}

let opened = loadOpened();

function songFor(day) {
  return songs.find((s) => s.day === day) || songs[0];
}

function iconFor(day) {
  return DOOR_ICONS[(day - 1) % DOOR_ICONS.length];
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function formatBadge(today) {
  const months = [
    "",
    "Jan",
    "Feb",
    "Mär",
    "Apr",
    "Mai",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Okt",
    "Nov",
    "Dez",
  ];
  return `${today.day}. ${months[today.month]}`;
}

function updateCountdown() {
  const box = $("#countdown");
  const todayEff = getEffectiveToday();
  const b = berlinParts();

  // Days left until Dec 24 (calendar days in advent year)
  let dayDiff = 24 - todayEff.day;
  if (todayEff.year < ADVENT_YEAR || (todayEff.year === ADVENT_YEAR && todayEff.month < 12)) {
    // Before December of advent year — rough: from "now" Berlin calendar
    if (todayEff.year === ADVENT_YEAR && todayEff.month === 11) {
      dayDiff = 24 - 0; // still show full stretch; refine via real clock below
    }
  }

  // Precise remaining time to Dec 24 18:00 Europe/Berlin
  const endUtc = berlinWallTimeToUtc(ADVENT_YEAR, 12, 24, 18, 0, 0);
  let nowUtc = Date.now();
  if (PREVIEW_AS_DAY != null || new URLSearchParams(location.search).has("day")) {
    nowUtc = berlinWallTimeToUtc(
      ADVENT_YEAR,
      12,
      todayEff.day,
      b.hour,
      b.minute,
      b.second
    );
  }

  const diff = endUtc - nowUtc;
  if (diff <= 0 || (todayEff.year === ADVENT_YEAR && todayEff.month === 12 && todayEff.day >= 24)) {
    box.classList.add("is-done");
    $("#cd-days").textContent = "0";
    $("#cd-hours").textContent = "0";
    $("#cd-mins").textContent = "0";
    $(".countdown__label").textContent = "Frohe Weihnachten!";
    return;
  }

  box.classList.remove("is-done");
  $(".countdown__label").textContent = "Noch bis Heiligabend";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  $("#cd-days").textContent = String(days);
  $("#cd-hours").textContent = String(hours);
  $("#cd-mins").textContent = String(mins);
}

/** Convert a Europe/Berlin wall time to UTC ms (handles CET/CEST). */
function berlinWallTimeToUtc(year, month, day, hour, minute, second) {
  // Start with UTC guess, then correct using Berlin offset of that instant
  let guess = Date.UTC(year, month - 1, day, hour, minute, second);
  for (let i = 0; i < 3; i++) {
    const p = berlinParts(new Date(guess));
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const wanted = Date.UTC(year, month - 1, day, hour, minute, second);
    guess += wanted - asUtc;
  }
  return guess;
}

function renderDoors() {
  const today = getEffectiveToday();
  dateBadge.textContent = formatBadge(today);
  doorGrid.innerHTML = "";

  for (let day = 1; day <= 24; day++) {
    const state = doorState(day, today);
    const isOpened = opened.has(day) && state !== "locked";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "door";
    btn.setAttribute("role", "listitem");
    btn.dataset.day = String(day);

    if (state === "locked") {
      btn.classList.add("door--locked");
      btn.disabled = true;
    } else if (state === "today") {
      btn.classList.add("door--today");
    }
    if (isOpened) btn.classList.add("door--opened");

    const num = document.createElement("span");
    num.className = "door__num";
    num.textContent = String(day);

    const iconWrap = document.createElement("span");
    iconWrap.className = "door__icon";
    const img = document.createElement("img");
    if (state === "locked") {
      img.src = "./assets/lock.svg";
      img.alt = "";
    } else if (isOpened) {
      img.src = `./assets/${iconFor(day)}.svg`;
      img.alt = "";
    } else {
      img.src = "./assets/door-closed.svg";
      img.alt = "";
    }
    iconWrap.appendChild(img);

    btn.appendChild(num);
    btn.appendChild(iconWrap);

    if (state === "locked") {
      const label = document.createElement("span");
      label.className = "door__lock-date";
      label.textContent = `${String(day).padStart(2, "0")}.12.`;
      btn.appendChild(label);
    }

    btn.addEventListener("click", () => onDoorClick(day, btn));
    doorGrid.appendChild(btn);
  }

  updateCountdown();
}

function openSheet(day) {
  const song = songFor(day);
  sheetDayLabel.textContent = `Tag ${day}`;
  sheetTitle.textContent = song.title || `Song für Tag ${day}`;
  sheetNote.textContent = song.note || "";
  sheetNote.hidden = !song.note;
  sheetArt.src = `./assets/${iconFor(day)}.svg`;
  const embed = `https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0`;
  spotifyEmbed.src = embed;
  spotifyOpen.href = `https://open.spotify.com/track/${song.spotifyId}`;
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  sheet.hidden = true;
  spotifyEmbed.src = "about:blank";
  document.body.style.overflow = "";
}

function onDoorClick(day, btn) {
  const today = getEffectiveToday();
  const state = doorState(day, today);

  if (state === "locked") {
    showToast("Noch nicht — diese Tür öffnet erst an ihrem Tag 🔒");
    return;
  }

  const firstOpen = !opened.has(day);
  opened.add(day);
  saveOpened(opened);

  if (firstOpen) {
    btn.classList.add("door--pop", "door--opened");
    const img = btn.querySelector("img");
    if (img) img.src = `./assets/${iconFor(day)}.svg`;
  }

  openSheet(day);
}

function showCalendar() {
  screenWelcome.hidden = true;
  screenWelcome.classList.add("is-hidden");
  screenCalendar.hidden = false;
  screenCalendar.classList.remove("is-hidden");
  renderDoors();
  history.replaceState(null, "", "#kalender");
}

function spawnSnow(count = 36) {
  const root = $("#snow");
  root.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    const size = 2 + Math.random() * 4;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDuration = `${8 + Math.random() * 14}s`;
    flake.style.animationDelay = `${-Math.random() * 12}s`;
    flake.style.opacity = String(0.35 + Math.random() * 0.5);
    root.appendChild(flake);
  }
}

$("#btn-enter").addEventListener("click", showCalendar);
$("#sheet-close").addEventListener("click", closeSheet);
$("#sheet-close-bg").addEventListener("click", closeSheet);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !sheet.hidden) closeSheet();
});

spawnSnow();
if (location.hash === "#kalender") {
  showCalendar();
} else {
  updateCountdown();
}
setInterval(updateCountdown, 30000);
