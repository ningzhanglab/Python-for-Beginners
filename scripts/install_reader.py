"""Add the local reader to rendered pages only, keeping notebook exports intact."""
import os
from pathlib import Path
from shutil import copyfile

def install(site):
    copyfile(Path(__file__).with_name("textbook.js"), site / "textbook.js")
    for page in site.rglob("*.html"):
        if "downloads" in page.relative_to(site).parts:
            continue
        html = page.read_text(encoding="utf-8")
        if "data-local-reader" in html:
            continue
        url = Path(os.path.relpath(site / "textbook.js", page.parent)).as_posix()
        script = f'<script defer data-local-reader src="{url}"></script>'
        page.write_text(html.replace("</head>", script + "</head>", 1), encoding="utf-8")

if __name__ == "__main__":
    install(Path(os.environ.get("QUARTO_PROJECT_OUTPUT_DIR") or "_site"))
