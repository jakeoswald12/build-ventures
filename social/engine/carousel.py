"""Carousels in the Build Ventures brand (build-ventures.com), 1080x1350 (Instagram 4:5).

The rules, straight from the site:
- Two grounds only, white and carbon (#0e0e0c), plus hi-vis orange (#ff4f12) used sparingly:
  the + and = of a formula and the closer rule.
- Big type is Zuume Edge Bold, all caps, tight; the accent word is italic and outlined.
- Labels are Archivo, narrowed and uppercase. The BUILD wordmark is Zuume Bold Italic.
- Photography is black and white.
"""
import html as H
from html_render import rich, img_uri, INK, WHITE, SIGNAL

W, HGT = 1080, 1350

CSS = """
.s{position:absolute;inset:0;overflow:hidden}
.top{position:absolute;top:52px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center;font-size:26px}
.top .wm{font-size:58px;position:absolute;left:50%;transform:translateX(-50%);top:-14px}
.bot{position:absolute;bottom:50px;left:60px;right:60px;display:flex;justify-content:space-between;font-size:26px}
.rule{height:2px;background:currentColor;opacity:.9}
.ph{position:absolute;object-fit:cover}
.tiles{position:absolute;display:grid;gap:12px}
.tiles div{background-size:cover;background-position:center}
"""

def _chrome(n, total, fg, label="Build Ventures", url="build-ventures.com", bottom=True):
    top = f"<div class='top lab' style='color:{fg}'><span>{label}</span><span class='wm'>BUILD</span><span>{n:02d} / {total:02d}</span></div>"
    bot = f"<div class='bot lab' style='color:{fg};opacity:.75'><span>{url}</span><span>Swipe →</span></div>" if bottom else ""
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
        # Three photos, with a larger lead frame on the left.
        spots = [(1, 1), (2, 1), (3, 1)][:len(tiles)]
        cells = "".join(f"<div style='grid-column:{c};grid-row:{rr};background-image:url({img_uri(t)});filter:grayscale(1) contrast(1.1)'></div>"
                        for (c, rr), t in zip(spots, tiles))
        cells = f"<div class='tiles' style='left:60px;right:60px;bottom:110px;height:330px;grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:1fr'>{cells}</div>"
    subh = f"<div class='lab' style='font-size:30px;margin-top:26px;color:{fg};border-left:7px solid {SIGNAL};padding-left:18px'>{H.escape(sub)}</div>" if sub else ""
    body = (f"<div class='s' style='background:{bg};color:{fg};--fg:{fg}'>{_chrome(n, total, fg)}"
            f"<div style='position:absolute;left:60px;right:60px;top:190px'>"
            f"<div class='z' data-fit='595' style='font-size:{size}px'>{rich(text)}</div>{subh}</div>{cells}</div>")
    return r.render(body, out, W, HGT, CSS, bg=bg)

def quote_photo(r, out, photo, text, n, total, pos="center", size=None):
    """Photo slide: a full-bleed B&W photograph, the headline in white across the bottom."""
    lines = text.count("\n") + 1
    size = size or (150 if lines <= 2 else 126 if lines == 3 else 108)
    body = (f"<div class='s' style='background:{INK};color:{WHITE};--fg:{WHITE};--stroke:3px'>{_photo(photo, pos, 'inset:0;width:100%;height:100%')}"
            f"<div style='position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,14,12,.55),rgba(14,14,12,0) 30%,rgba(14,14,12,.68) 50%,rgba(14,14,12,.96))'></div>"
            f"{_chrome(n, total, WHITE)}<div class='z' data-fit='560' style='position:absolute;left:60px;right:60px;bottom:130px;font-size:{size}px'>{rich(text)}</div></div>")
    return r.render(body, out, W, HGT, CSS, bg=INK)

def closer(r, out, text, n, total, url="build-ventures.com"):
    bg, fg = (INK, WHITE) if total == 3 else (WHITE, INK)
    body = (f"<div class='s' style='background:{bg};color:{fg};--fg:{fg}'>"
            f"<div class='top lab'><span>Build Ventures</span><span>{n:02d} / {total:02d}</span></div>"
            f"<div class='z' data-fit='790' style='position:absolute;left:60px;right:60px;bottom:318px;font-size:192px'>{rich(text)}</div>"
            f"<div style='position:absolute;left:60px;right:60px;bottom:88px;border-top:6px solid {SIGNAL};padding-top:26px;display:flex;justify-content:space-between;align-items:center'>"
            f"<span class='wm' style='font-size:130px'>BUILD</span><span class='lab' style='font-size:38px'>{url} →</span></div></div>")
    return r.render(body, out, W, HGT, CSS, bg=bg)

# ---------------- builder features ----------------
def feature_cover(r, out, photo, title, total, kicker="Builders", pos="center", size=150):
    body = (f"<div class='s' style='background:{INK};color:{WHITE};--fg:{WHITE};--stroke:3px'>{_chrome(1, total, WHITE, label=kicker)}"
            f"{_photo(photo, pos, 'left:60px;right:60px;top:130px;width:960px;height:640px')}"
            f"<div class='lab' style='position:absolute;left:60px;top:800px;background:{SIGNAL};color:{INK};font-size:26px;padding:6px 12px 5px'>The Build Dispatch</div>"
            f"<div class='z' data-fit='410' data-min='78' style='position:absolute;left:60px;right:60px;top:862px;font-size:{size}px'>{rich(title)}</div></div>")
    return r.render(body, out, W, HGT, CSS, bg=INK)

def feature_page(r, out, photo, text, n, total, kicker="Builders", caption=None, pos="center"):
    # Reverse figure and text on the middle spread. Give prose the full width.
    reverse = n == 3
    y, copy_y = (602, 148) if reverse else (130, 840)
    cap = H.escape(caption or "")
    body = (f"<div class='s' style='background:{WHITE};color:{INK}'>{_chrome(n, total, INK, label=kicker)}"
            f"{_photo(photo, pos, f'left:60px;top:{y}px;width:960px;height:545px')}"
            f"<div class='lab' data-fit='88' data-min='21' style='position:absolute;left:60px;right:60px;top:{y+564}px;font-size:27px;text-transform:none'>{cap}</div>"
            f"<div style='position:absolute;left:60px;right:60px;top:{copy_y}px;border-top:6px solid {SIGNAL};padding-top:20px'>"
            f"<div class='body' data-fit='380' data-min='36' style='font-size:50px;line-height:1.19'>{H.escape(text)}</div></div></div>")
    return r.render(body, out, W, HGT, CSS, bg=WHITE)

def feature_closer(r, out, lesson, total, cta="build-ventures.com"):
    return closer(r, out, lesson, total, total, url=cta)
