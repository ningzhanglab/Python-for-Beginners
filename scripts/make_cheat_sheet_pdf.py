"""Make handouts/python-cheat-sheet.pdf from reference/cheat-sheet.qmd, so the text and code live in one place.

Run: python scripts/make_cheat_sheet_pdf.py PATH-TO/econ101.net/design-system
Needs: pip install playwright, playwright install chromium.
"""
import ast, base64, html, io, re, sys, tokenize
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT, KIT = Path(__file__).resolve().parents[1], Path(sys.argv[1])
text = (ROOT / "reference/cheat-sheet.qmd").read_text(encoding="utf-8")
data = lambda f: base64.b64encode((KIT / f).read_bytes()).decode()
# Words in quotes that belong to pandas or statsmodels, so readers must not change them freely.
FIXED = {"count", "mean", "left", "many_to_one", "HC1", "cluster", "groups"}
KEEP = {"fig", "ax"}


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", s)


def formula(s):
    return re.sub(r"(?<![\w])(?!C\()([A-Za-z_]\w*)", r"<i>\1</i>", s)


def code(block, own):
    lines, out = block.split("\n"), []
    marks = {}
    for t in tokenize.generate_tokens(io.StringIO(block).readline):
        (row, a), (_, b), s = t.start, t.end, t.string
        esc = html.escape(s, quote=False)
        if t.type == tokenize.COMMENT:
            marks[row, a] = b, f"<em>{esc[1:].strip()}</em>"
        elif t.type == tokenize.STRING and s.strip('"') not in FIXED:
            marks[row, a] = b, '"' + formula(s[1:-1]) + '"' if "~" in s else f"<i>{esc}</i>"
        elif t.type == tokenize.NUMBER or t.type == tokenize.NAME and s in own:
            if lines[row - 1][:a].endswith(" -"):  # a negative number, such as -99
                a, esc = a - 1, "-" + esc
            marks[row, a] = b, f"<i>{esc}</i>"
    for n, line in enumerate(lines, 1):
        pos, row = 0, ""
        note = ""
        for (r, a), (b, new) in sorted(marks.items()):
            if r != n:
                continue
            row += html.escape(line[pos:a], quote=False)
            if new.startswith("<em>"):
                note = new
            else:
                row += new
            pos = b
        row += html.escape(line[pos:], quote=False)
        out.append(f"<div><code>{row.rstrip() or ' '}</code>{note}</div>")
    return "".join(out)


def side(name):
    part = text.split(f"## {name}")[1].split("\n## ")[0]
    block = re.search(r"```python\n(.*?)\n```", part, re.S)[1]
    own = {n.id for a in ast.walk(ast.parse(block)) if isinstance(a, ast.Assign) for t in a.targets for n in ast.walk(t) if isinstance(n, ast.Name)} - KEEP
    rows = []
    for chunk in re.split(r"\n\n(?=# )", block):
        m = re.match(r"# ([A-Z][A-Z ]+?)(?: {2,}(.+))?\n((?:# {6,}.+\n)*)", chunk + "\n")
        if m:
            title, notes, body = m[1].capitalize(), [m[2] or ""] + [x[1:] for x in m[3].splitlines()], (chunk + "\n")[m.end():].rstrip("\n")
        else:
            title, notes, body = "Start", [], chunk
            extra = re.match(r"# {6,}(.+)\n", chunk)
            if extra:
                title, notes, body = "", [extra[1]], chunk[extra.end():]
        notes = [" &nbsp; ".join(html.escape(x) for x in re.split(r" {2,}", n.strip())) for n in notes if n.strip()]
        rows.append(f'<section><h2>{title}</h2><div class="c">' + "".join(f"<p>{n}</p>" for n in notes) + code(body, own) + "</div></section>")
    after = [inline(p) for p in part.split("```")[-1].strip().split("\n\n") if p and not p.startswith("More:")]
    return "".join(rows) + '<div class="after">' + "".join(f"<p>{p}</p>" for p in after) + "</div>"


logo = (KIT / "logo/econ101-logo.svg").read_text(encoding="utf-8")
face = lambda n, f: f"@font-face{{font-family:{n};font-weight:200 900;src:url(data:font/woff2;base64,{data('fonts/' + f)})}}"
css = face("I", "inter-latin-wght-normal.woff2") + face("M", "jetbrains-mono-latin-wght-normal.woff2") + face("S", "source-serif-4-latin-wght-normal.woff2") + """
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0}body{font:9.4pt/1.45 I;color:#15202b}
.side{width:210mm;height:297mm;padding:11mm 14mm;break-after:page;overflow:hidden}.side:last-child{break-after:auto}.in{height:auto}
header{display:flex;align-items:center;gap:5mm;border-bottom:1.2pt solid #15202b;padding-bottom:2.5mm}header svg{height:8mm;width:auto;display:block}h1{font:600 16pt/1.1 S;flex:1}header span{color:#586572}
.lead{margin:2.2mm 0 1mm}i{font-style:normal;color:#17558f;font-weight:650}em{font:9pt/1.3 I;color:#586572;text-align:left}
section{display:grid;grid-template-columns:25mm 1fr;border-top:.6pt solid #c5ced6;padding:1.7mm 0 1.5mm}.lead+section{border-top:0}h2{font:650 9.9pt/1.6 I}
.c>div{display:flex;justify-content:space-between;gap:4mm;font:9.9pt/1.52 M;font-variant-ligatures:none}.c>div em{flex:0 0 40mm}.c code{white-space:pre;font:inherit}.c p{color:#586572;font:9pt/1.6 I}
code{font-family:M;font-size:9pt;font-variant-ligatures:none}.after{border-top:1.2pt solid #15202b;padding-top:2mm}.after p{margin-bottom:1.2mm}
"""
head = lambda t: f"<header>{logo}<h1>Python on one sheet</h1><span>{t}</span></header>"
lead = '<p class="lead"><b>Change only what is <i>blue</i>:</b> names you made up, names and text from the data, and numbers. Keep everything else, also the quotes. To see a result, put the line inside <code>print( )</code>.</p>'
page = f'<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Python on one sheet</title><style>{css}</style><body><div class="side"><div class="in">{head("Side 1. The basics")}{lead}{side("Side 1. The basics")}</div></div><div class="side"><div class="in">{head("Side 2. Research")}<p class="lead">The names in <i>blue</i> come from the example. Use your own table and columns.</p>{side("Side 2. Research")}</div></div></body></html>'
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    p = browser.new_page(viewport={"width": 794, "height": 1123})
    p.set_content(page)
    p.evaluate("document.fonts.ready")
    # Letter paper is 279 mm high, so the text must end above that to print there too.
    for k in p.evaluate("[...document.querySelectorAll('.in')].map(e=>[e.getBoundingClientRect().height*25.4/96+11,Math.max(...[...e.querySelectorAll('.c>div')].map(d=>d.scrollWidth-d.clientWidth))])"):
        print("text ends at", round(k[0]), "mm; too wide by", k[1])
        assert k[0] < 268 and k[1] <= 0
    p.pdf(path=ROOT / "handouts/python-cheat-sheet.pdf", prefer_css_page_size=True, print_background=True, tagged=True)
    browser.close()
