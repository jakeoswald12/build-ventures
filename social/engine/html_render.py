"""Render HTML snippets to PNG with headless Chrome (real typography: kerning, italics, OpenType)."""
import base64, pathlib
from playwright.sync_api import sync_playwright
import os
CACHE = pathlib.Path(os.environ.get("SOCIAL_CACHE", pathlib.Path(__file__).resolve().parent.parent / ".cache"))
FONTS = CACHE / "fonts"
HERE = pathlib.Path(__file__).parent
def _ff(name, file, style="normal", weight="100 900"):
    b64 = base64.b64encode((FONTS/file).read_bytes()).decode()
    return f"@font-face{{font-family:'{name}';src:url(data:font/ttf;base64,{b64}) format('truetype');font-style:{style};font-weight:{weight}}}"
FONT_CSS = "".join([
    _ff("Anton","Anton-Regular.ttf"), _ff("Fraktur","UnifrakturMaguntia-Book.ttf"),
    _ff("Instrument","InstrumentSerif-Regular.ttf"), _ff("Instrument","InstrumentSerif-Italic.ttf","italic"),
    _ff("Fraunces","Fraunces.ttf"), _ff("Inter","Inter.ttf"), _ff("Oswald","Oswald.ttf"),
])
def img_uri(path):
    p = pathlib.Path(path); ext = p.suffix.lstrip(".").replace("jpg","jpeg")
    return f"data:image/{ext};base64," + base64.b64encode(p.read_bytes()).decode()
WORDMARK_WHITE = str(HERE/"wordmark-white.png"); WORDMARK_BLACK = str(HERE/"wordmark.png")
class Renderer:
    def __enter__(self):
        self.p = sync_playwright().start()
        self.b = self.p.chromium.launch(executable_path="/usr/bin/google-chrome")
        return self
    def __exit__(self, *a): self.b.close(); self.p.stop()
    def render(self, body, out, w, h, css="", transparent=True):
        pg = self.b.new_page(viewport={"width": w, "height": h})
        html = f"<!doctype html><html><head><style>{FONT_CSS}html,body{{margin:0;width:{w}px;height:{h}px;overflow:hidden;{'background:transparent' if transparent else 'background:#000'}}}{css}</style></head><body>{body}</body></html>"
        pg.set_content(html); pg.evaluate("document.fonts.ready")
        kw = {'quality': 92, 'type': 'jpeg'} if str(out).endswith('.jpg') else {'omit_background': transparent}
        pg.screenshot(path=out, full_page=False, **kw)
        pg.close(); return out
