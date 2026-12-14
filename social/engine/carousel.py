"""Carousels in the Build Ventures brand (build-ventures.com), 1080x1350 (Instagram 4:5).

The rules, straight from the site:
- Two grounds only, white and carbon (#0e0e0c), plus hi-vis orange (#ff4f12) used sparingly:
  the + and = of a formula, the closer card, the type-in cursor.
- Big type is Zuume Edge Bold, all caps, tight; the accent word is italic and outlined.
- Labels are Archivo, narrowed and uppercase. The BUILD wordmark is Zuume Bold Italic.
- Photography is black and white.
"""
import html as H
from html_render import rich, img_uri, INK, WHITE, SIGNAL

W, HGT = 1080, 1350

CSS = """
.s{position:absolute;inset:0;overflow:hidden}
.top{position:absolute;top:52px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center;font-size:24px}
.top .wm{font-size:58px;position:absolute;left:50%;transform:translateX(-50%);top:-14px}
.bot{position:absolute;bottom:50px;left:60px;right:60px;display:flex;justify-content:space-between;font-size:22px}
.rule{height:2px;background:currentColor;opacity:.9}
.ph{position:absolute;object-fit:cover}
.tiles{position:absolute;display:grid;gap:12px}
.tiles div{background-size:cover;background-position:center}
"""

def _chrome(n, total, fg, label="Build Ventures", url="build-ventures.com", bottom=True):
    top = f"<div class='top lab' style='color:{fg}'><span>{label}</span><span class='wm'>BUILD</span><span>{n:02d} / {total:02d}</span></div>"
    bot = f"<div class='bot lab' style='color:{fg};opacity:.75'><span>{url}</span><span>It's time to build</span></div>" if bottom else ""
    return top + bot

def _photo(src, pos="center", style=""):
    return f"<img class='ph bw' src='{img_uri(src)}' style='object-position:{pos};{style}'>"

# ---------------- quote posts ----------------
def quote_type(r, out, text, n, total, tiles=(), sub=None, size=None, dark=False):
    """Type slide: the headline on a white (or carbon) ground, like a site section title, with a
    scattered wall of B&W photo tiles below it (the home page's hero wall)."""
    fg, bg = (WHITE, INK) if dark else (INK, WHITE)
    lines = text.count("\n") + 1
    size = size or ((230 if len(text) < 18 else 178) if lines == 1 else 178 if lines == 2 else 150 if lines == 3 else 124)
    cells = ""
    if tiles:
        # 4 columns x 2 rows, some cells left empty, like the hero grid
        spots = [(1, 1), (3, 1), (4, 1), (2, 2), (4, 2), (1, 2)][:len(tiles)]
        cells = "".join(f"<div style='grid-column:{c};grid-row:{rr};background-image:url({img_uri(t)});filter:grayscale(1) contrast(1.1)'></div>"
                        for (c, rr), t in zip(spots, tiles))
        cells = f"<div class='tiles' style='left:60px;right:60px;bottom:110px;height:330px;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr)'>{cells}</div>"
    subh = f"<div class='lab' style='font-size:26px;margin-top:34px;color:{SIGNAL}'>{H.escape(sub)}</div>" if sub else ""
    body = (f"<div class='s' style='background:{bg};color:{fg};--fg:{fg}'>{_chrome(n, total, fg)}"
            f"<div style='position:absolute;left:60px;right:60px;top:190px'>"
            f"<div class='z' style='font-size:{size}px'>{rich(text)}<span class='cur'></span></div>{subh}</div>{cells}</div>")
    return r.render(body, out, W, HGT, CSS, bg=bg)

def quote_photo(r, out, photo, text, n, total, pos="center", size=None):
    """Photo slide: a full-bleed B&W photograph, the headline in white across the bottom."""
    lines = text.count("\n") + 1
    size = size or (150 if lines <= 2 else 126 if lines == 3 else 108)
    body = (f"<div class='s' style='background:{INK};color:{WHITE};--fg:{WHITE};--stroke:3px'>{_photo(photo, pos, 'inset:0;width:100%;height:100%')}"
            f"<div style='position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,14,12,.55),rgba(14,14,12,0) 30%,rgba(14,14,12,0) 45%,rgba(14,14,12,.82))'></div>"
            f"{_chrome(n, total, WHITE)}<div class='z' style='position:absolute;left:60px;right:60px;bottom:120px;font-size:{size}px'>{rich(text)}<span class='cur'></span></div></div>")
    return r.render(body, out, W, HGT, CSS, bg=INK)

def closer(r, out, text, n, total, url="build-ventures.com"):
    """The closer: the orange card (the site's Pitch Competition card), carbon type."""
    body = (f"<div class='s' style='background:{SIGNAL};color:{INK};--fg:{INK};--stroke:3px'>{_chrome(n, total, INK, bottom=False)}"
            f"<div style='position:absolute;left:60px;right:60px;top:300px'><div class='z' style='font-size:170px'>{rich(text)}</div></div>"
            f"<div style='position:absolute;left:60px;right:60px;bottom:120px'><div class='rule' style='margin-bottom:26px'></div>"
            f"<div style='display:flex;justify-content:space-between;align-items:flex-end'><span class='wm' style='font-size:120px'>BUILD</span>"
            f"<span class='z' style='font-size:52px'>{url} →</span></div></div></div>")
    return r.render(body, out, W, HGT, CSS, bg=SIGNAL)

# ---------------- builder features ----------------
def feature_cover(r, out, photo, title, total, kicker="Builders", pos="center", size=150):
    body = (f"<div class='s' style='background:{INK};color:{WHITE};--fg:{WHITE};--stroke:3px'>{_chrome(1, total, WHITE, label=kicker)}"
            f"{_photo(photo, pos, 'left:60px;right:60px;top:130px;width:960px;height:640px')}"
            f"<div class='lab' style='position:absolute;left:60px;top:800px;background:{SIGNAL};color:{INK};font-size:24px;padding:6px 12px 5px'>The Build Dispatch</div>"
            f"<div class='z' style='position:absolute;left:60px;right:60px;top:862px;font-size:{size}px'>{rich(title)}</div></div>")
    return r.render(body, out, W, HGT, CSS, bg=INK)

def feature_page(r, out, photo, text, n, total, kicker="Builders", caption=None, pos="center"):
    cap = f"<div class='lab' style='font-size:20px;color:#5b5a54;margin-top:14px;text-transform:none;letter-spacing:.01em'>{H.escape(caption)}</div>" if caption else ""
    body = (f"<div class='s' style='background:{WHITE};color:{INK}'>{_chrome(n, total, INK, label=kicker)}"
            f"{_photo(photo, pos, 'left:60px;top:130px;width:960px;height:610px;outline:2px solid #0e0e0c;outline-offset:-1px')}"
            f"<div style='position:absolute;left:60px;right:60px;top:752px'>{cap}</div>"
            f"<div style='position:absolute;left:60px;right:60px;top:830px;display:grid;grid-template-columns:150px 1fr;gap:28px;align-items:start'>"
            f"<div class='z' style='font-size:150px;line-height:.8'>{n:02d}</div>"
            f"<div class='body' style='font-size:40px'>{H.escape(text)}</div></div></div>")
    return r.render(body, out, W, HGT, CSS, bg=WHITE)

def feature_closer(r, out, lesson, total, cta="build-ventures.com"):
    return closer(r, out, lesson, total, total, url=cta)
