"""Add the reader, section links and page summaries to rendered pages only.

Notebook downloads and exported files under downloads/ stay untouched.
"""
import html
import json
import os
from pathlib import Path
import re
from shutil import copyfile

SCRIPTS = Path(__file__).resolve().parent
SECTIONS = [("Learn", "lessons/index.html"), ("Topics", "topics/index.html"),
            ("Reference", "reference/index.html"), ("Examples", "projects/index.html")]
TITLE_BLOCK = '<header id="title-block-header"'
# Hands-on widgets, placed under a section heading of the rendered page only, so
# notebook downloads stay plain.
WIDGETS = {
    "topics/missing-values.html": [["missing", "do-this"]],
    "topics/duplicate-keys.html": [["merge", "do-this"]],
}
# The cheat sheet must print on two pages: drop the reader's screen-only header
# blocks and side notes from paper. The reader renders them in a shadow root.
CHEAT_SHEET_PRINT = """<script>addEventListener("load", () => {
  const root = document.querySelector("econ-reader")?.shadowRoot;
  if (!root) return;
  const style = document.createElement("style");
  style.textContent = "@media print { .lede, .facts, .head-split, .crumbs, .kicker, #notes, .pager { display: none !important } h1 { font-size: 18pt !important; margin: 0 !important } }";
  root.append(style);
});</script>"""


def catalog_items():
    return json.loads((SCRIPTS.parent / "econ101.catalog.json").read_text(encoding="utf-8"))["items"]


def summaries():
    return {item["path"]: item["summary"] for item in catalog_items() if "#" not in item["path"]}


def forward_old_addresses(site):
    """Keep every address in a catalog item's "legacy" list: it sends readers to that item's page."""
    for item in catalog_items():
        for old in item["legacy"]:
            page = site / old
            assert not page.exists(), f"Old address is still a page: {old}"
            page.parent.mkdir(parents=True, exist_ok=True)
            target = Path(os.path.relpath(site / item["path"], page.parent)).as_posix()
            title = html.escape(item["title"], quote=False)
            page.write_text(
                f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>{title}</title>'
                f'<meta http-equiv="refresh" content="0; url={target}"><link rel="canonical" href="{target}">'
                f'<script>location.replace({json.dumps(target)} + location.hash)</script></head>'
                f'<body><p>This page has moved: <a href="{target}">{title}</a>.</p></body></html>\n', encoding="utf-8")


def plain_side_notes(text):
    """Quarto adds its own layout classes around an <aside>. The Econ101 components do not use them."""
    def clean(match):
        names = [name for name in match[1].split() if name not in {"page-columns", "page-full"}]
        return f' class="{" ".join(names)}"' if names else ""

    return re.sub(r"<div data-econ-kit.*?</aside>",
                  lambda block: re.sub(r' class="([^"]*)"', clean, block[0]), text, flags=re.S)


def install(site):
    for name in ["textbook.js", "search.js", "notes.js"]:
        copyfile(SCRIPTS / name, site / name)
    described = summaries()
    notes = json.loads((SCRIPTS / "notes.json").read_text(encoding="utf-8"))
    for page in site.rglob("*.html"):
        relative = page.relative_to(site)
        if "downloads" in relative.parts:
            continue
        text = page.read_text(encoding="utf-8")
        if "data-local-reader" in text:
            continue

        def url(target):
            return Path(os.path.relpath(site / target, page.parent)).as_posix()

        scripts = f'<script defer data-local-reader src="{url("textbook.js")}"></script>'
        if 'id="python-search"' in text:
            scripts += f'<script defer src="{url("search.js")}"></script>'
        if relative.as_posix() == "reference/cheat-sheet.html":
            scripts += CHEAT_SHEET_PRINT
        # Always present: it also removes the reader's one-size-fits-all side notes.
        data = json.dumps({"root": url(".") + "/", "notes": notes.get(relative.as_posix(), []),
                           "widgets": WIDGETS.get(relative.as_posix(), [])}, ensure_ascii=False).replace("<", "\\u003c")
        scripts += (f'<script type="application/json" id="page-notes">{data}</script>'
                    f'<script defer src="{url("notes.js")}"></script>')
        text = text.replace("</head>", scripts + "</head>", 1)
        links = "".join(f'<a href="{url(target)}">{label}</a>' for label, target in SECTIONS)
        text = text.replace(TITLE_BLOCK, f'<nav class="tool-sections" aria-label="Python course sections">{links}</nav>\n{TITLE_BLOCK}', 1)
        # The reader shows the paragraph after the title as the page's summary.
        summary = described.get(relative.as_posix())
        if summary and relative.as_posix() != "index.html":
            text = re.sub(r'(<h1 class="title">.*?</h1>)',
                          lambda match: f"{match[1]}\n<p>{html.escape(summary, quote=False)}</p>", text, count=1, flags=re.S)
        page.write_text(plain_side_notes(text), encoding="utf-8")


if __name__ == "__main__":
    output = Path(os.environ.get("QUARTO_PROJECT_OUTPUT_DIR") or "_site")
    install(output)
    forward_old_addresses(output)
