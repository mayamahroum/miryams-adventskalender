/**
 * Edit this file when you have your 24 songs.
 *
 * Spotify link → ID:
 *   https://open.spotify.com/track/XXXXXXXX  →  "XXXXXXXX"
 *
 * Optional: set PREVIEW_AS_DAY to 1–24 to pretend it's that December day
 * (handy before Dec 1). Set to null when you share the real link with her.
 */
export const ADVENT_YEAR = 2026;

/** @type {number | null} */
export const PREVIEW_AS_DAY = 1;

const PLACEHOLDER = {
  spotifyId: "0bYg9bo50gSsH3LtXe2SQn",
  title: "All I Want for Christmas Is You",
  note: "Placeholder song — swap me for your pick 💚",
};

/** @type {{ day: number, spotifyId: string, title: string, note: string }[]} */
export const songs = Array.from({ length: 24 }, (_, i) => ({
  day: i + 1,
  spotifyId: PLACEHOLDER.spotifyId,
  title: PLACEHOLDER.title,
  note: PLACEHOLDER.note,
}));
