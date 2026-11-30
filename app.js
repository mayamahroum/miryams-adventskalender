import {
  songs,
  ADVENT_YEAR,
  PREVIEW_AS_DAY,
  PREVIEW_UNLOCK_ALL,
  TOTAL_DAYS,
  WELCOME,
} from "./songs.v23.js";
import { tiles } from "./tiles.v23.js";

const STORAGE_KEY = `sister-advent-opened-${ADVENT_YEAR}-v5`;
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
const sheetMedia = $("#sheet-media");
const sheetCta = $("#sheet-cta");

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
    if (n >= 1 && n <= TOTAL_DAYS) {
      return { year: ADVENT_YEAR, month: 12, day: n };
    }
  }
  if (PREVIEW_AS_DAY != null && PREVIEW_AS_DAY >= 1 && PREVIEW_AS_DAY <= TOTAL_DAYS) {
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

const opened = loadOpened();

function songFor(day) {
  return songs.find((s) => s.day === day) || {
    day,
    title: `Day ${day}`,
    type: "todo",
    note: "Coming soon",
  };
}

function tileFor(day) {
  return (
    tiles.find((t) => t.day === day) || {
      day,
      src: null,
      fit: "contain",
      span: 1,
    }
  );
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function clearMedia() {
  sheetMedia.innerHTML = "";
  sheetMedia.hidden = true;
  sheetCta.hidden = true;
  sheetCta.removeAttribute("href");
}

function renderMedia(item) {
  clearMedia();
  const type = item.type || "todo";

  if (type === "spotify" && item.id) {
    const iframe = document.createElement("iframe");
    iframe.title = "Spotify player";
    iframe.src = `https://open.spotify.com/embed/track/${item.id}?utm_source=generator&theme=0`;
    iframe.width = "100%";
    iframe.height = "152";
    iframe.allow =
      "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.loading = "lazy";
    sheetMedia.appendChild(iframe);
    sheetMedia.hidden = false;
    sheetCta.href = `https://open.spotify.com/track/${item.id}`;
    sheetCta.textContent = item.cta || "Open in Spotify";
    sheetCta.hidden = false;
    return;
  }

  if (type === "spotify-episode" && item.id) {
    const iframe = document.createElement("iframe");
    iframe.title = "Spotify episode";
    iframe.src = `https://open.spotify.com/embed/episode/${item.id}?utm_source=generator&theme=0`;
    iframe.width = "100%";
    iframe.height = "232";
    iframe.allow =
      "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.loading = "lazy";
    sheetMedia.appendChild(iframe);
    sheetMedia.hidden = false;
    sheetCta.href = `https://open.spotify.com/episode/${item.id}`;
    sheetCta.textContent = item.cta || "Open in Spotify";
    sheetCta.hidden = false;
    return;
  }

  if (type === "youtube" && item.id) {
    const start = item.start ? `&start=${item.start}` : "";
    const iframe = document.createElement("iframe");
    iframe.title = "YouTube video";
    iframe.src = `https://www.youtube.com/embed/${item.id}?rel=0${start}`;
    iframe.width = "100%";
    iframe.height = "220";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    sheetMedia.appendChild(iframe);
    sheetMedia.hidden = false;
    const t = item.start ? `&t=${item.start}s` : "";
    sheetCta.href = `https://www.youtube.com/watch?v=${item.id}${t}`;
    sheetCta.textContent = item.cta || "Open on YouTube";
    sheetCta.hidden = false;
    return;
  }

  if (type === "video" && item.videoSrc) {
    const video = document.createElement("video");
    video.className = "sheet__video";
    video.src = item.videoSrc;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    sheetMedia.appendChild(video);
    sheetMedia.hidden = false;
    return;
  }

  if (type === "link" && item.url) {
    sheetCta.href = item.url;
    sheetCta.textContent = item.cta || "Open link";
    sheetCta.hidden = false;
    return;
  }

  // todo / missing
  sheetCta.hidden = true;
}

function renderDoors() {
  const today = getEffectiveToday();
  doorGrid.innerHTML = "";

  for (let day = 1; day <= TOTAL_DAYS; day++) {
    const state = doorState(day, today);
    const tile = tileFor(day);
    const unlocked = state !== "locked";
    const isRevealed = state === "past" || opened.has(day);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "door";
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", `Day ${day}`);
    btn.dataset.day = String(day);

    if (!tile.src) btn.classList.add("door--empty");
    if (!unlocked) btn.classList.add("door--locked");
    else if (state === "today") btn.classList.add("door--today");
    // Past days stay clear; future stay blurred; today clears after first open
    if (state === "locked") {
      btn.classList.add("door--blurred");
    } else if (isRevealed || state === "past") {
      btn.classList.add("door--revealed", "door--opened");
    } else {
      btn.classList.add("door--blurred");
    }

    if (tile.src) {
      const wrap = document.createElement("span");
      wrap.className = "door__media";
      const img = document.createElement("img");
      img.className = "door__img";
      img.src = tile.src;
      img.alt = "";
      img.loading = "eager";
      img.draggable = false;
      wrap.appendChild(img);
      btn.appendChild(wrap);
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
  const item = songFor(day);
  const tile = tileFor(day);
  sheetDayLabel.textContent = `Day ${day}`;
  sheetTitle.textContent = item.title || `Day ${day}`;
  sheetNote.textContent = item.note || "";
  sheetNote.hidden = !item.note;
  if (tile.src) {
    sheetImg.src = tile.src;
    sheetHero.hidden = false;
  } else {
    sheetImg.src = "";
    sheetHero.hidden = true;
  }
  renderMedia(item);
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  sheet.hidden = true;
  clearMedia();
  document.body.style.overflow = "";
}

function onDoorClick(day, btn, state) {
  if (state === "locked") {
    showToast("Not yet — this door opens on its day");
    return;
  }

  // Past doors are already clear — open content immediately.
  // Today’s first open: short unblur, then sheet.
  const alreadyClear = state === "past" || opened.has(day);
  opened.add(day);
  saveOpened(opened);

  if (!alreadyClear) {
    btn.classList.remove("door--blurred");
    btn.classList.add("door--revealing", "door--opened");
    window.setTimeout(() => {
      btn.classList.remove("door--revealing");
      btn.classList.add("door--revealed");
      openSheet(day);
    }, 320);
    return;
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
