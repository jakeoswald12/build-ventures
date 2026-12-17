"""Renders brand HTML to images and to animation frames with headless Chrome.

The brand face, Zuume Edge, comes from Build Ventures' own Adobe Fonts kit (axv1uuz), the
same kit build-ventures.com loads. The kit only serves its own domain, so every page here is
served at https://www.build-ventures.com/__social-render through a request intercept: the
browser asks the kit for fonts on behalf of build-ventures.com, as the live site does.
Archivo (labels and body copy, OFL) is embedded from the local font cache.
"""
import base64, os, pathlib, re, html as H

CACHE = pathlib.Path(os.environ.get("SOCIAL_CACHE", pathlib.Path(__file__).resolve().parent.parent / ".cache"))
FONTS = CACHE / "fonts"
RENDER_URL = "https://www.build-ventures.com/__social-render"
KIT = "https://use.typekit.net/axv1uuz.css"

# ---- the brand (app/globals.css) ----
INK = "#0e0e0c"       # carbon: the one black
WHITE = "#ffffff"     # the one white
SIGNAL = "#ff4f12"    # hi-vis orange, used sparingly
INK2 = "#5b5a54"
INK3 = "#a3a19a"

def _archivo():
    f = FONTS / "Archivo.ttf"
    if not f.exists():
        return ""
    b64 = base64.b64encode(f.read_bytes()).decode()
    return f"@font-face{{font-family:'Archivo';src:url(data:font/ttf;base64,{b64}) format('truetype');font-weight:100 900;font-stretch:62% 125%}}"

BASE_CSS = _archivo() + f"""
:root{{--ink:{INK};--white:{WHITE};--signal:{SIGNAL};--ink2:{INK2};--ink3:{INK3}}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{overflow:hidden;-webkit-font-smoothing:antialiased}}
.z{{font-family:'zuume-edge','Arial Narrow',sans-serif;font-weight:700;text-transform:uppercase;line-height:.86;letter-spacing:.002em}}
.z em{{font-style:italic;color:transparent;-webkit-text-stroke:var(--stroke,3px) var(--fg,var(--ink));padding-right:.04em}}
.z .sig{{color:var(--signal)}}
.wm{{font-family:'zuume-edge',sans-serif;font-weight:700;font-style:italic;text-transform:uppercase;letter-spacing:.01em;line-height:1}}
.lab{{font-family:'Archivo',Helvetica,sans-serif;font-stretch:72%;font-weight:500;text-transform:uppercase;letter-spacing:.02em}}
.body{{font-family:'Archivo',Helvetica,sans-serif;font-weight:400;line-height:1.38}}
.bw{{filter:grayscale(1) contrast(1.15) brightness(.97)}}
"""

def rich(text):
    """Brand markup: *word* -> outlined italic (the site's <em>), + and = -> signal orange, \\n -> line break."""
    t = H.escape(text)
    parts = t.split("*")
    t = "".join(f"<em>{p}</em>" if i % 2 else p for i, p in enumerate(parts))
    t = re.sub(r"(^|\s)([+=])(?=\s)", r"\1<span class='sig'>\2</span>", t)
    return t.replace("\n", "<br>")

def img_uri(path):
    p = pathlib.Path(path); ext = p.suffix.lstrip(".").lower().replace("jpg", "jpeg")
    return f"data:image/{ext};base64," + base64.b64encode(p.read_bytes()).decode()

# The site's type-in: random glyphs settle into an outlined word left to right (OutlineScramble.tsx).
# Deterministic per frame, so a re-render is identical.
SCRAMBLE_JS = r"""
// Measure final text in the actual kit face before animating or capturing.
window.__fit=function(el){
  if(el.dataset.fitted)return;
  const max=Number(el.dataset.fit), min=Number(el.dataset.min||48);
  let size=parseFloat(getComputedStyle(el).fontSize);
  el.style.textWrap='balance';
  while(el.scrollHeight>max || el.scrollWidth>el.clientWidth+1){
    size-=2;
    if(size<min)throw Error('Text outside safe area: '+el.textContent);
    el.style.fontSize=size+'px';
  }
  el.dataset.fitted='1';
};
window.__GLYPHS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+*';
window.__rand=function(seed){let x=Math.sin(seed*9301+49297)*233280;return x-Math.floor(x)};
window.__scramble=function(el,progress,seed){
  if(!el.__orig){
    el.__orig=el.textContent;
    // Keep the settled word's width throughout the scramble.
    if(el.getClientRects().length===1){
      const width=el.getBoundingClientRect().width;
      el.style.display='inline-block';el.style.width=width+'px';
      el.style.whiteSpace='nowrap';el.style.overflow='clip';el.style.verticalAlign='bottom';
    }
  }
  const o=el.__orig, settled=Math.floor(Math.max(0,Math.min(1,progress))*o.length);
  let s='';for(let i=0;i<o.length;i++){const c=o[i];
    s+=(i<settled||c===' ')?c:window.__GLYPHS[Math.floor(window.__rand(seed*131+i*7)*window.__GLYPHS.length)]}
  el.textContent=s;
  if(progress>=1)el.style.overflow="visible";
};
"""

class Renderer:
    def __enter__(self):
        from playwright.sync_api import sync_playwright
        self.p = sync_playwright().start()
        exe = os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")
        self.b = self.p.chromium.launch(executable_path=exe if os.path.exists(exe) else None)
        self.ctx = self.b.new_context(device_scale_factor=1)
        return self
    def __exit__(self, *a):
        self.ctx.close(); self.b.close(); self.p.stop()

    def _page(self, *args):
        # Retry a transient kit or navigation failure once with a fresh page.
        for attempt in range(2):
            try:
                return self._open(*args)
            except Exception:
                for pg in self.ctx.pages:
                    pg.close()
                if attempt:
                    raise

    def _open(self, body, w, h, css, bg):
        pg = self.ctx.new_page(); pg.set_viewport_size({"width": w, "height": h})
        doc = (f"<!doctype html><html><head><meta charset='utf-8'><link rel='stylesheet' href='{KIT}'>"
               f"<style>{BASE_CSS}html,body{{width:{w}px;height:{h}px;background:{bg}}}{css}</style>"
               f"<script>{SCRAMBLE_JS}</script></head><body>{body}</body></html>")
        pg.route(RENDER_URL, lambda route: route.fulfill(status=200, content_type="text/html; charset=utf-8", body=doc))
        pg.goto(RENDER_URL, wait_until="load")
        ready = pg.evaluate("""async () => {
          const fonts = await Promise.all(['700 40px zuume-edge','italic 700 40px zuume-edge',
            '500 32px Archivo'].map(f => document.fonts.load(f,'BUILD')));
          await document.fonts.ready;
          return fonts.every(matches => matches.length && matches.every(f => f.status === 'loaded'));
        }""")
        if not ready:
            pg.close()
            raise RuntimeError("Missing Zuume Edge, italic, or Archivo. Refusing fallback type.")
        pg.evaluate("document.querySelectorAll('[data-fit]').forEach(el=>{if(el.offsetWidth) __fit(el)})")
        return pg

    def render(self, body, out, w, h, css="", bg=WHITE):
        """One still. .jpg -> JPEG (q93), .png -> PNG (transparent if bg='transparent')."""
        pg = self._page(body, w, h, css, bg)
        if str(out).endswith(".jpg"):
            pg.screenshot(path=str(out), type="jpeg", quality=93)
        else:
            pg.screenshot(path=str(out), omit_background=(bg == "transparent"))
        pg.close(); return out

    def frames(self, body, out_dir, w, h, n, css="", bg="transparent"):
        """An animation: the page defines window.__frame(i); one PNG per frame into out_dir/%05d.png."""
        pathlib.Path(out_dir).mkdir(parents=True, exist_ok=True)
        pg = self._page(body, w, h, css, bg)
        for i in range(n):
            pg.evaluate(f"window.__frame({i})")
            pg.screenshot(path=f"{out_dir}/{i:05d}.png", omit_background=(bg == "transparent"))
        pg.close()
        return f"{out_dir}/%05d.png"
