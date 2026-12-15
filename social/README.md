# Social: the Instagram machine

Makes nine post options a day for @build__ventures (3 hype reels, 3 quote carousels,
3 builder features) for editorial review. Approved posts
become a post kit (share to Instagram, copy caption, add the named song in the app).

- `data/` — the copy bank (`lines.json`), verified builder features (`features.json`),
  event calendar (`calendar.json`), songs from the Build Ventures playlist (`songs.json`),
  and the free/public-domain footage and stills manifests (`clips.json`, `stills.json`).
- `build_library.py` — downloads sources (Internet Archive / Prelinger, NASA, Library of
  Congress), cuts the clips, pulls the stills into `.cache/`.
- `generate.py <day>` — renders a day's options into `out/<day>/`.
- `publish.py` / `run.py` — batch processing and delivery.
- `.github/workflows/social.yml` — hourly re-cuts; tomorrow's batch at 11:23 UTC (5:23 am CST or 6:23 am CDT).

Brand: everything is rendered in the build-ventures.com brand (engine/html_render.py): Zuume Edge
from the site's Adobe Fonts kit, Archivo labels, white/carbon grounds, hi-vis orange #ff4f12 used
sparingly, outlined italic accent words that scramble in, B&W photography.

Rules: every fact in `features.json` is checked before it goes in; footage stays public
domain or licensed; reels are silent (the song is added in Instagram).

## Reviewing the social branch

Run `python social/test_social.py` from the repository root for offline planner tests.
The PR-only Social creative review workflow compares the base branch and proposed
generator on December 20 and 24, 2026 using the same media cache. Download the
comparison artifact to inspect the full slides, captions and silent videos. This
workflow has read-only access and never calls the desk. Check all slides at phone
size and watch the first second of each reel before merging.

Use [the editorial references](SOURCES.md) when changing factual copy. New stories
using representative images carry an illustration label. Prefer an exact, licensed
image when one is available. A shared ID across hooks and quotes means the two
entries express the same idea and share a rotation history.
