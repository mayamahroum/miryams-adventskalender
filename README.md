# Sister Advent Calendar

Mobile advent calendar: one Spotify song per day (1–24 December 2026).

## Live

After deploy, share the Vercel URL with her.

## Add your 24 songs

Edit `songs.js`:

1. Find each track on Spotify → Share → Copy link  
   Example: `https://open.spotify.com/track/XXXXXXXX`
2. Put `XXXXXXXX` in `spotifyId`
3. Optional: set `title` and a short `note` (memory / dedication)
4. Set `PREVIEW_AS_DAY` to `null` before she uses it for real
5. Redeploy (or push to GitHub if connected to Vercel)

```js
export const PREVIEW_AS_DAY = null; // important for real December

export const songs = [
  { day: 1, spotifyId: "abc123", title: "Song name", note: "Remember this?" },
  // …
];
```

### Preview / testing

- `PREVIEW_AS_DAY = 1` in `songs.js` pretends today is Dec 1  
- Or open `?day=11` to pretend it’s Dec 11

## Local preview

```bash
cd sister-advent
npx --yes serve .
```

Then open the URL on your phone (same Wi‑Fi) or browser DevTools mobile view.

## Deploy (Vercel, free)

```bash
npx vercel --yes
```

Or drag the folder into [vercel.com/new](https://vercel.com/new).
