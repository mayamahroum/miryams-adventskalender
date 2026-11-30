# Sister Advent Calendar

Mobile advent calendar: one Spotify song per day (1–24 December 2026).

## Live link (share with her)

**https://mayamahroum.github.io/cozy-december-songs-f65930/**

Free GitHub Pages — stays up through (and after) Dec 24.

Local preview: open `index.html` via any static server, e.g. `python3 -m http.server 8765` in this folder → http://127.0.0.1:8765/

## Add your 24 songs

Edit `songs.js`:

1. Spotify → Share → Copy link → take the ID after `/track/`
2. Fill `spotifyId`, `title`, optional `note` for each day
3. Set `PREVIEW_AS_DAY` to `null` before she uses it for real
4. Commit & push to update the live site:

```bash
cd sister-advent
git add songs.js && git commit -m "Add real advent songs" && git push
```

### Preview / testing

- `PREVIEW_AS_DAY = 1` pretends today is Dec 1 (currently on)
- Or open `?day=11` to pretend it’s Dec 11
