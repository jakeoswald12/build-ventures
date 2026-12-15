# Social: the Instagram machine

Makes nine post options a day for @build__ventures (3 hype reels, 3 quote carousels,
3 builder features) and sends them to the desk at **/desk-9b4q** (unlisted, password = `DESK_PASSWORD`).
Jake approves, rejects or asks for a re-cut there; approved posts
become a post kit (share to Instagram, copy caption, add the named song in the app).

- `data/` — the copy bank (`lines.json`), verified builder features (`features.json`),
  event calendar (`calendar.json`), songs from the Build Ventures playlist (`songs.json`),
  and the free/public-domain footage and stills manifests (`clips.json`, `stills.json`).
- `build_library.py` — downloads sources (Internet Archive / Prelinger, NASA, Library of
  Congress), cuts the clips, pulls the stills into `.cache/`.
- `generate.py <day>` — renders a day's options into `out/<day>/`.
- `publish.py` / `run.py` — the GitHub Actions side; uploads via the desk's
  `/api/social/ingest`, authenticated with GitHub OIDC (no stored secrets).
- `.github/workflows/social.yml` — hourly re-cuts at :23; tomorrow's batch at 11:23 UTC
  (05:23 CST / 06:23 CDT), also triggered by `social-tick`.

Brand: everything is rendered in the build-ventures.com brand (engine/html_render.py): Zuume Edge
from the site's Adobe Fonts kit, Archivo labels, white/carbon grounds, hi-vis orange #ff4f12 used
sparingly, outlined italic accents, B&W photography. Chrome checks both display faces and
the local Archivo font and fits actual text before capturing a frame.

## Review without publishing

Use Python 3.12, ffmpeg with ffprobe, Chrome (`CHROME_PATH` if not `/usr/bin/google-chrome`)
and `pip install playwright==1.49.1`. From the repository root:

```sh
python social/test_social.py
python social/build_library.py
python social/generate.py 2026-12-16
python social/generate.py 2026-12-16 --only reel-2 --seed second
```

Only `run.py` and `publish.py` talk to the desk. `--only` needs an existing batch;
it keeps the eight siblings, avoids their tracks and stories, and increments one version.
The day seeds the first cut; production also rotates against `history.offered`.

## Editing the banks

- Reel: screen four specific shots from one source in order. The opening, two middle
  shots and last shot each carry one complete reading beat, at least 2.2 seconds.
  The three text plates stay outside the action. An unavailable shot takes that whole
  cut out of rotation. Never substitute footage by tag.
- Quote: use an exact excerpt, author, work, source, one piece of context and a closing
  observation. Calendar notes are explicitly unquoted. Reserve dated features for
  their anniversaries; if an image is missing, the date gets a text edition instead.
- Feature: cite the evidence in `sources`. A page has either a specific `img` with a
  manifest caption or a short `focus` heading. Use type when the archive has no picture
  of the subject. See [SOURCES.md](SOURCES.md) for the audit and reuse notes.
- Three slots per format consume a finite bank quickly. Review the rotation and add
  independently researched stories, rather than new wording for old slots.

Rules: every fact in `features.json` is checked before it goes in; footage stays public
domain or licensed; reels are silent (the song is added in Instagram).
