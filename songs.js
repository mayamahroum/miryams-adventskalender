/**
 * Edit this file when you have your 24 songs.
 *
 * Spotify link → ID:
 *   https://open.spotify.com/track/XXXXXXXX  →  "XXXXXXXX"
 *
 * PREVIEW_UNLOCK_ALL = true → every door open (for design check).
 * Set both preview flags off before she uses it for real:
 *   PREVIEW_UNLOCK_ALL = false
 *   PREVIEW_AS_DAY = null
 */
export const ADVENT_YEAR = 2026;

/** Show / open every door regardless of date (design preview). */
export const PREVIEW_UNLOCK_ALL = true;

/** @type {number | null} — pretend today is this Dec day (ignored if UNLOCK_ALL). */
export const PREVIEW_AS_DAY = 24;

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
