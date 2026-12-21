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
# The cheat sheet must print on two pages: drop the reader's screen-only header
# blocks and side notes from paper. The reader renders them in a shadow root.
CHEAT_SHEET_PRINT = """<script>addEventListener("load", () => {
  const root = document.querySelector("econ-reader")?.shadowRoot;
  if (!root) return;
  const style = document.createElement("style");
  style.textContent = "@media print { .lede, .facts, .head-split, .crumbs, .kicker, #notes, .pager { display: none !important } h1 { font-size: 18pt !important; margin: 0 !important } }";
  root.append(style);
});</script>"""


def summaries():
    catalog = json.loads((SCRIPTS.parent / "econ101.catalog.json").read_text(encoding="utf-8"))
    return {item["path"]: item["summary"] for item in catalog["items"] if "#" not in item["path"]}


def install(site):
    for name in ["textbook.js", "search.js"]:
        copyfile(SCRIPTS / name, site / name)
    described = summaries()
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
        text = text.replace("</head>", scripts + "</head>", 1)
        links = "".join(f'<a href="{url(target)}">{label}</a>' for label, target in SECTIONS)
        text = text.replace(TITLE_BLOCK, f'<nav class="tool-sections" aria-label="Python course sections">{links}</nav>\n{TITLE_BLOCK}', 1)
        # The reader shows the paragraph after the title as the page's summary.
        summary = described.get(relative.as_posix())
        if summary and relative.as_posix() != "index.html":
            text = re.sub(r'(<h1 class="title">.*?</h1>)',
                          lambda match: f"{match[1]}\n<p>{html.escape(summary, quote=False)}</p>", text, count=1, flags=re.S)
        page.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    install(Path(os.environ.get("QUARTO_PROJECT_OUTPUT_DIR") or "_site"))
