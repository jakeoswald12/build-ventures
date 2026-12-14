"""Carousel renderer: Frontierism-style quote posts and Arena-style builder features.
Each post is 1080x1350 slides (Instagram 4:5). Images are graded in the browser:
CSS filters + an SVG film-grain layer, so every photo lands in the same look.
"""
import html as H
from html_render import Renderer, img_uri, WORDMARK_WHITE

W, HGT = 1080, 1350
YELLOW = "#F2DE5C"
INK = "#0b0b0b"
PAPER = "#EFEAE0"

GRAIN = """<svg style='position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:overlay;opacity:.38;pointer-events:none'>
<filter id='g'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter>
<rect width='100%' height='100%' filter='url(#g)'/></svg>"""

LOOKS = {  # CSS filter per look
    "bw": "grayscale(1) contrast(1.18) brightness(.92)",
    "warm": "sepia(.28) saturate(.85) contrast(1.08) brightness(.95)",
    "film": "saturate(.9) contrast(1.06) brightness(.97)",
}

CSS = f"""
*{{box-sizing:border-box}}
.s{{position:absolute;inset:0;overflow:hidden;background:{INK}}}
.ph{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}
.shade{{position:absolute;inset:0}}
.serif{{font-family:Instrument;color:#fff;line-height:1.02;letter-spacing:-.01em}}
.serif i{{font-style:italic}}
.black{{font-family:Fraktur;color:#fff;line-height:1.02}}
.anton{{font-family:Anton;color:#fff;text-transform:uppercase;line-height:.95}}
.fr{{font-family:Fraunces;font-weight:800;font-variation-settings:'SOFT' 50,'WONK' 0,'opsz' 144;line-height:.98;letter-spacing:-.015em}}
.body{{font-family:Fraunces;font-weight:380;font-variation-settings:'opsz' 18;color:#ECE7DD;font-size:40px;line-height:1.34}}
.kick{{font-family:Inter;font-weight:600;font-size:24px;letter-spacing:.22em;text-transform:uppercase;color:#fff}}
.wm{{position:absolute;left:50%;transform:translateX(-50%)}}
.center{{position:absolute;left:70px;right:70px;text-align:center}}
"""

def _rich(t):
    """*word* -> italic (serif accent)."""
    t = H.escape(t); p = t.split("*")
    return "".join(f"<i>{x}</i>" if i % 2 else x for i, x in enumerate(p)).replace("\n", "<br>")

def _photo(img, look="film", pos="center"):
    return f"<img class='ph' src='{img_uri(img)}' style='filter:{LOOKS[look]};object-position:{pos}'>"

# ---------- Frontierism-style quote post ----------
def quote_slide(r, out, img, text, style="serif", look="warm", place="top", size=None, pos="center", mark=True, sub=None):
    size = size or {"serif": 112, "black": 104, "anton": 120}[style]
    y = {"top": "top:120px", "middle": "top:50%;transform:translateY(-50%)", "bottom": "bottom:190px"}[place]
    grad = {"top": "linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,0) 55%)",
            "middle": "radial-gradient(ellipse at center,rgba(0,0,0,.45),rgba(0,0,0,.1) 70%)",
            "bottom": "linear-gradient(0deg,rgba(0,0,0,.65),rgba(0,0,0,0) 55%)"}[place]
    subh = f"<div class='kick' style='margin-top:34px;opacity:.85;font-size:22px'>{H.escape(sub)}</div>" if sub else ""
    wm = f"<img class='wm' src='{img_uri(WORDMARK_WHITE)}' style='bottom:70px;width:220px;opacity:.92'>" if mark else ""
    body = f"""<div class='s'>{_photo(img, look, pos)}<div class='shade' style='background:{grad}'></div>{GRAIN}
      <div class='center {style}' style='{y};font-size:{size}px'>{_rich(text)}{subh}</div>{wm}</div>"""
    return r.render(body, out, W, HGT, CSS, transparent=False)

def closer_slide(r, out, line="It's time to *build.*", paper=False, url="build-ventures.com"):
    bg, fg = (PAPER, INK) if paper else (INK, "#fff")
    wmf = "filter:invert(1)" if paper else ""
    body = f"""<div class='s' style='background:{bg}'>{GRAIN}
      <div class='center serif' style='top:50%;transform:translateY(-62%);font-size:124px;color:{fg}'>{_rich(line)}</div>
      <img class='wm' src='{img_uri(WORDMARK_WHITE)}' style='bottom:150px;width:430px;{wmf}'>
      <div class='center kick' style='bottom:96px;color:{fg};opacity:.6;font-size:22px'>{url}</div></div>"""
    return r.render(body, out, W, HGT, CSS, transparent=False)

# ---------- Arena-style builder feature ----------
def feature_cover(r, out, img, title, kicker="Builders", look="bw", pos="center", size=132):
    body = f"""<div class='s'>{_photo(img, look, pos)}
      <div class='shade' style='background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.2) 40%,rgba(0,0,0,.55))'></div>{GRAIN}
      <div class='kick' style='position:absolute;top:60px;left:64px;font-size:22px'>{H.escape(kicker)}</div>
      <div class='kick' style='position:absolute;top:60px;right:64px;font-size:22px'>The Build Dispatch</div>
      <div class='center fr' style='top:50%;transform:translateY(-50%);font-size:{size}px;color:{YELLOW}'>{_rich(title)}</div>
      <img class='wm' src='{img_uri(WORDMARK_WHITE)}' style='bottom:68px;width:240px'></div>"""
    return r.render(body, out, W, HGT, CSS, transparent=False)

def feature_page(r, out, img, text, kicker, n, total, look="bw", pos="center", caption=None):
    cap = f"<div class='kick' style='font-size:17px;letter-spacing:.14em;opacity:.55;margin-top:14px;text-transform:none;font-weight:500'>{H.escape(caption)}</div>" if caption else ""
    body = f"""<div class='s'>{GRAIN}
      <div class='kick' style='position:absolute;top:56px;left:64px;font-size:20px;opacity:.8'>{H.escape(kicker)}</div>
      <div class='kick' style='position:absolute;top:56px;right:64px;font-size:20px;opacity:.8'>{n:02d} / {total:02d}</div>
      <div style='position:absolute;top:118px;left:64px;right:64px;height:640px;overflow:hidden'>{_photo(img, look, pos)}{GRAIN}</div>
      <div style='position:absolute;top:772px;left:64px;right:64px'>{cap}</div>
      <div class='body' style='position:absolute;top:838px;left:64px;right:64px'>{_rich(text)}</div></div>"""
    return r.render(body, out, W, HGT, CSS, transparent=False)

def feature_closer(r, out, lesson, cta="Build with us — build-ventures.com"):
    body = f"""<div class='s'>{GRAIN}
      <div class='center fr' style='top:50%;transform:translateY(-60%);font-size:96px;color:{YELLOW}'>{_rich(lesson)}</div>
      <img class='wm' src='{img_uri(WORDMARK_WHITE)}' style='bottom:150px;width:400px'>
      <div class='center kick' style='bottom:96px;opacity:.6;font-size:21px'>{H.escape(cta)}</div></div>"""
    return r.render(body, out, W, HGT, CSS, transparent=False)
