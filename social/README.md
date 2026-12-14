# Social: the Instagram machine

Makes nine post options a day for @build__ventures (3 hype reels, 3 quote carousels,
3 builder features) and sends them to the desk at **/desk-9b4q** (unlisted, password = `DESK_PASSWORD`;
). Jake approves, rejects or asks for a re-cut there; approved posts
become a post kit (share to Instagram, copy caption, add the named song in the app).

- `data/` — the copy bank (`lines.json`), verified builder features (`features.json`),
  event calendar (`calendar.json`), songs from the Build Ventures playlist (`songs.json`),
  and the free/public-domain footage and stills manifests (`clips.json`, `stills.json`).
- `build_library.py` — downloads sources (Internet Archive / Prelinger, NASA, Library of
  Congress), cuts the clips, pulls the stills into `.cache/`.
- `generate.py <day>` — renders a day's options into `out/<day>/`.
- `publish.py` / `run.py` — the GitHub Actions side; uploads via the desk's
  `/api/social/ingest`, authenticated with GitHub OIDC (no stored secrets).
- `.github/workflows/social.yml` — hourly re-cuts; tomorrow's batch at 5:17 am Central.

Brand: everything is rendered in the build-ventures.com brand (engine/html_render.py): Zuume Edge
from the site's Adobe Fonts kit, Archivo labels, white/carbon grounds, hi-vis orange #ff4f12 used
sparingly, outlined italic accent words that scramble in, a blinking orange cursor, B&W photography.

Rules: every fact in `features.json` is checked before it goes in; footage stays public
domain or licensed; reels are silent (the song is added in Instagram).
