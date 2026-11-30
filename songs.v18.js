/**
 * Day content for Miri's Adventskalender
 *
 * type:
 *   spotify          → track embed (id)
 *   spotify-episode  → podcast episode embed (id)
 *   youtube          → youtube embed (id, optional start seconds)
 *   link             → external link button (url)
 *   video            → local/hosted video file (videoSrc)
 *
 * PREVIEW_UNLOCK_ALL = true while testing. Before Dec 1 for her:
 *   PREVIEW_UNLOCK_ALL = false
 *   PREVIEW_AS_DAY = null
 */
export const ADVENT_YEAR = 2026;
export const PREVIEW_UNLOCK_ALL = true;
export const PREVIEW_AS_DAY = 24;

export const WELCOME = {
  title: "Happy December Habibi!",
  body: `Bc you said you didnt want any stuff, and i didnt have so much time to go buy stuff, this years calendar is digital.

For me, december is really such a nice time to get cozy, be with friends, think about the past year and reminisce on old times (you kow how much i love doing that!)

Hope you can have some fun with each day! (we can open the last 2 together) love you!`,
};

/**
 * @typedef {{
 *   day: number,
 *   title: string,
 *   note?: string,
 *   type: 'spotify'|'spotify-episode'|'youtube'|'link'|'video'|'todo',
 *   id?: string,
 *   start?: number,
 *   url?: string,
 *   videoSrc?: string,
 *   cta?: string,
 * }} DayContent
 */

/** @type {DayContent[]} */
export const songs = [
  {
    day: 1,
    title: "Teddy Geiger — For You I Will (Confidence)",
    type: "spotify",
    id: "0fFz7MF2y8Z1AuRIatTgtF",
  },
  {
    day: 2,
    title: "MyScene — Shopping Spree 2",
    note: "A little game break 💅",
    type: "link",
    url: "https://www.numuki.com/game/shopping-spree-2/",
    cta: "Play the game",
  },
  {
    day: 3,
    title: "Ghannoujet Bayya",
    type: "youtube",
    id: "7DOnAXmJE20",
    start: 127,
  },
  {
    day: 4,
    title: "I'm Not Missing You",
    type: "spotify",
    id: "6ov3CLgYLyyUm8o9ww1Y8S",
  },
  {
    day: 5,
    title: "Lou li loulay",
    note: "Link still missing — send me the track/video and I’ll drop it in!",
    type: "todo",
  },
  {
    day: 6,
    title: "Sex and the City podcast",
    note: "I heard this in 2022 and liked it then, idk if its still up to date",
    type: "spotify-episode",
    id: "1ZwQldRsG93BAb2NPntN54",
  },
  {
    day: 7,
    title: "In Soothe",
    type: "youtube",
    id: "FiW4VKtOCxE",
  },
  {
    day: 8,
    title: "Boats & Birds",
    type: "spotify",
    id: "6UUo0zoBpiLHQWY792B6w1",
  },
  {
    day: 9,
    title: "Heated Rivalry scene",
    note: "Need the exact clip link for this one (day 18 has another Heated Rivalry link).",
    type: "todo",
  },
  {
    day: 10,
    title: "Love Generation",
    type: "youtube",
    id: "v0NSeysrDYw",
  },
  {
    day: 11,
    title: "Las de la Intuición",
    type: "youtube",
    id: "GKlpL4FhzUs",
  },
  {
    day: 12,
    title: "Don't Funk With My Heart × Pink Panther",
    note: "Your edit!!",
    type: "video",
    videoSrc: "./media/day-12.m4v",
  },
  {
    day: 13,
    title: "Ha ha haaaa",
    note: "Which one is this? Send a link and I’ll wire it.",
    type: "todo",
  },
  {
    day: 14,
    title: "Give a Little Love",
    note: "Wired as Noah & The Whale for now — tell me if you meant another version.",
    type: "link",
    url: "https://open.spotify.com/search/Give%20a%20Little%20Love%20Noah%20and%20the%20Whale",
    cta: "Open on Spotify",
  },
  {
    day: 15,
    title: "Alesana — The Third Temptation of Paris",
    type: "link",
    url: "https://open.spotify.com/search/The%20Third%20Temptation%20of%20Paris%20Alesana",
    cta: "Open on Spotify",
  },
  {
    day: 16,
    title: "Liars — The Other Side of Mt. Heart Attack",
    type: "spotify",
    id: "6tb40zRFG8Vhx9aAlwpVv2",
  },
  {
    day: 17,
    title: "Day 17",
    type: "youtube",
    id: "8qNpe8koFcU",
    start: 1146,
  },
  {
    day: 18,
    title: "Heated Rivalry",
    note: "Release date vibes 📅",
    type: "youtube",
    id: "EikdJe2cF6k",
    start: 237,
  },
  {
    day: 19,
    title: "(The only thing more annoying than me) TOE MAY TOE",
    type: "youtube",
    id: "CjAsJfz9dBc",
  },
  {
    day: 20,
    title: "Never Shout Never",
    type: "youtube",
    id: "KA62IuYI6gs",
  },
  {
    day: 21,
    title: "Ashrafieh walking tour",
    type: "youtube",
    id: "NI2e3aGPR7E",
  },
  {
    day: 22,
    title: "Day 22",
    note: "Still empty — what goes here?",
    type: "todo",
  },
  {
    day: 23,
    title: "Day 23",
    note: "Still empty — what goes here?",
    type: "todo",
  },
  {
    day: 24,
    title: "Day 24 — open together?",
    note: "Still empty — we can fill this when you’re ready.",
    type: "todo",
  },
];
