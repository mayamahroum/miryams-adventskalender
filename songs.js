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
export const PREVIEW_AS_DAY = 18;
export const TOTAL_DAYS = 18;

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
    title: "Sex and the City podcast",
    note: "I heard this in 2022 and liked it then, idk if its still up to date",
    type: "spotify-episode",
    id: "1ZwQldRsG93BAb2NPntN54",
  },
  {
    day: 6,
    title: "In Soothe",
    type: "youtube",
    id: "FiW4VKtOCxE",
  },
  {
    day: 7,
    title: "Boats & Birds",
    type: "spotify",
    id: "6UUo0zoBpiLHQWY792B6w1",
  },
  {
    day: 8,
    title: "Love Generation",
    type: "youtube",
    id: "v0NSeysrDYw",
  },
  {
    day: 9,
    title: "Las de la Intuición",
    type: "youtube",
    id: "GKlpL4FhzUs",
  },
  {
    day: 10,
    title: "Don't Funk With My Heart × Pink Panther",
    note: "Your edit!!",
    type: "video",
    videoSrc: "./media/day-12.m4v",
  },
  {
    day: 11,
    title: "Noah & The Whale — Give a Little Love",
    type: "link",
    url: "https://open.spotify.com/search/Give%20a%20Little%20Love%20Noah%20and%20the%20Whale",
    cta: "Open on Spotify",
  },
  {
    day: 12,
    title: "Alesana — The Third Temptation of Paris",
    type: "link",
    url: "https://open.spotify.com/search/The%20Third%20Temptation%20of%20Paris%20Alesana",
    cta: "Open on Spotify",
  },
  {
    day: 13,
    title: "Liars — The Other Side of Mt. Heart Attack",
    type: "spotify",
    id: "6tb40zRFG8Vhx9aAlwpVv2",
  },
  {
    day: 14,
    title: "Day 14",
    type: "youtube",
    id: "8qNpe8koFcU",
    start: 1146,
  },
  {
    day: 15,
    title: "Heated Rivalry",
    note: "Release date vibes 📅",
    type: "youtube",
    id: "EikdJe2cF6k",
    start: 237,
  },
  {
    day: 16,
    title: "(The only thing more annoying than me) TOE MAY TOE",
    type: "youtube",
    id: "CjAsJfz9dBc",
  },
  {
    day: 17,
    title: "Never Shout Never",
    type: "youtube",
    id: "KA62IuYI6gs",
  },
  {
    day: 18,
    title: "Ashrafieh walking tour",
    type: "youtube",
    id: "NI2e3aGPR7E",
  },
];
