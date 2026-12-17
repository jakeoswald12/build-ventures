"""4:5 editions: a quotation with its context, or a five-page builder story."""
from html import escape

from html_render import CACHE, INK, WHITE, img_uri, rich

CSS = """
main{position:absolute;inset:0;padding:58px 68px 75px;display:flex;flex-direction:column}
header,footer{display:flex;align-items:center;justify-content:space-between}
header{height:80px}
.wm{font-size:84px}
.lab{font-size:34px;font-weight:600}
header .lab{display:flex;align-items:center;gap:24px}
.index{font-variant-numeric:tabular-nums}
header i{display:block;height:31px;width:7px;background:var(--signal);transform:skew(-10deg)}
section{flex:1;display:flex;flex-direction:column;justify-content:center;gap:40px}
.head{font-size:162px;line-height:.91}
.body{font-size:60px;line-height:1.15;letter-spacing:-.026em;text-wrap:pretty}
.quote{font-size:102px;font-weight:560;line-height:1.06;letter-spacing:-.04em}
.mark{height:94px;font:700 235px/.94 Archivo;color:var(--signal);letter-spacing:-.12em}
.source{display:flex;flex-direction:column;gap:10px;padding-top:28px;border-top:5px solid var(--signal)}
.name{font-size:68px;line-height:1}
.title{font-size:142px;line-height:.92}
.detail{font-size:33px;line-height:1.12;text-transform:none;letter-spacing:0}
figure{display:flex;flex-direction:column;gap:16px}
img{height:600px;width:100%;object-fit:cover}
figcaption{color:var(--ink2)}
.dark figcaption{color:#d0cfc9}
.rule{width:112px;height:9px;background:var(--signal)}
.end{font-size:152px;line-height:.94}
.folio{font-size:34px;text-transform:none}
footer{border-top:3px solid currentColor;padding-top:22px}
"""


def slide(r, path, n, total, label, content, dark=False, foot=""):
    fg, bg = (WHITE, INK) if dark else (INK, WHITE)
    body = (f"<main class='{'dark' if dark else ''}' style='color:{fg};--fg:{fg}'>"
            f"<header><span class='wm'>BUILD</span><span class='lab'>{escape(label)}"
            f"<i></i><span class='index'>{n:02d} / {total:02d}</span></span></header>"
            f"<section>{content}</section>{foot}</main>")
    r.render(body, path / f"{n}.jpg", 1080, 1350, CSS, bg=bg)


def figure(still):
    src = img_uri(CACHE / "stills" / (still["id"] + ".jpg"))
    return (f"<figure><img class='bw' src='{src}' style='object-position:{still['pos']}'>"
            f"<figcaption class='lab detail' data-fit='76' data-min='27'>{escape(still['caption'])}</figcaption></figure>")


def display(text, cls="head", height=680):
    return f"<div class='z {cls}' data-fit='{height}' data-min='72'>{rich(text)}</div>"


def prose(text, height=420):
    return f"<div class='body' data-fit='{height}' data-min='47'>{escape(text)}</div>"


def closer(r, path, n, label, text, dark, source):
    footer = (f"<footer class='lab'><span>{escape(source)}</span>"
              "<span class='folio'>build-ventures.com</span></footer>")
    slide(r, path, n, n, label, "<div class='rule'></div>" + display(text, "end", 800), dark, footer)


def quote(r, path, q, dark):
    label = "On the record" if not q.get("event") else "On this day"
    byline = (f"<div class='source'><div class='z name' data-fit='138'>{escape(q['by'])}</div>"
              f"<div class='lab detail'>{escape(q['work'])}</div></div>")
    if q.get("note"):
        opening = display(q["text"])
    else:
        opening = (f"<div class='mark'>“</div><div class='body quote' data-fit='688' data-min='66'>"
                   f"{escape(q['text'])}”</div>")
    slide(r, path, 1, 3, label, opening, dark, byline)
    slide(r, path, 2, 3, label, display(q["focus"], height=400) + "<div class='rule'></div>" +
          prose(q["context"], 545), not dark)
    closer(r, path, 3, label, q["closer"], dark, "BUILD Ventures")


def feature(r, path, f, stills, alternate=False):
    label = "Builder files"
    cover = figure(stills[f["cover"]]) if f.get("cover") else "<div class='rule'></div>"
    title = display(f["title"], "title", 380 if f.get("cover") else 760)
    slide(r, path, 1, 5, label, title + cover if alternate else cover + title, not alternate)
    for j, page in enumerate(f["pages"], 2):
        if page.get("img"):
            image = figure(stills[page["img"]])
            copy = prose(page["text"], 390)
            content = copy + image if (j == 3) != alternate else image + copy
        else:
            content = display(page["focus"], height=418) + "<div class='rule'></div>" + prose(page["text"], 540)
        slide(r, path, j, 5, label, content, (j == 3) != alternate)
    closer(r, path, 5, label, f["closer"], not alternate, f["label"])
