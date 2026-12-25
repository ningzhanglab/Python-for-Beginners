"""Make the Colab and download notebook of every tutorial page (Lesson 0 and Parts 1 to 3).

The .qmd page is the source. A notebook keeps its text and code. Interactive parts
stay on the web page, and solutions stay folded, so "Run all" never runs a solution.

    python scripts/make_notebooks.py --sync   after editing a lesson
"""
import argparse
import html
import json
import os
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://econ101.net/python/"
PARTS = ("00-start", "01-basics", "02-research", "03-models", "04-dynamic")
FENCE = re.compile(r"^```\{python\}\n(.*?)^```[ \t]*$", re.S | re.M)


def lesson_pages(root=ROOT):
    """Every tutorial page, in teaching order."""
    return [page for part in PARTS for page in sorted((root / "lessons" / part).glob("*.qmd"))]


def notebook_name(page):
    """lessons/01-basics/02-read-a-line.qmd -> 1.2-read-a-line.ipynb"""
    part, number, name = int(page.parent.name[:2]), int(page.stem[:2]), page.stem[3:]
    if part == 4:  # Two folders make up Part 3, so its second half goes on from 3.5.
        part, number = 3, number + 4
    return f"{part}.{number}-{name}.ipynb"


def plain(code):
    """The code a learner sees: no page options."""
    return "".join(line for line in code.splitlines(True) if not line.startswith("#| ")).strip("\n")


def text_cell(text, page, root):
    here = page.relative_to(root)
    url = SITE + here.with_suffix(".html").as_posix()

    def link(match):
        target = match[2]
        if urlsplit(target).scheme or target.startswith("#"):
            return f"]({url}{target})" if target.startswith("#") else match[0]
        path, _, anchor = target.partition("#")
        path = Path(os.path.normpath(here.parent / path))
        path = path.with_suffix(".html") if path.suffix in {".qmd", ".ipynb"} else path
        return f"]({SITE}{path.as_posix()}{'#' + anchor if anchor else ''})"

    text = re.sub(r"^::: \{\.lesson-tools\}.*?^:::[ \t]*$", "", text, flags=re.S | re.M)
    text = re.sub(r"^```\{=html\}\n.*?^```[ \t]*$", f"*[This part is interactive. Open it on the web page.]({url})*",
                  text, flags=re.S | re.M)
    text = re.sub(r"`<span data-econ-kit>.*?<button[^>]*>(.*?)</button>.*?`\{=html\}",
                  lambda match: html.unescape(match[1]), text)
    text = re.sub(r"^```\{\.(text|sh)[^}]*\}$", r"```\1", text, flags=re.M)
    text = re.sub(r"(\])\(([^)\s]+)\)", link, text)
    return re.sub(r"\n{3,}", "\n\n", text).strip()


def notebook(page, root=ROOT):
    source = page.read_text(encoding="utf-8")
    header, body = re.match(r"---\n(.*?)\n---\n(.*)", source, re.S).groups()
    title = json.loads(re.search(r"^title: (.*)$", header, re.M)[1])
    url = SITE + page.relative_to(root).with_suffix(".html").as_posix()
    folded = [match.span() for match in re.finditer(r"<details>.*?</details>", body, re.S)]
    cells, text, position = [], f"# {title}\n\n[Read this lesson on the web]({url})\n\n", 0

    def add(kind, value):
        if value:
            cell = {"cell_type": kind, "id": f"cell-{len(cells) + 1:03}", "metadata": {}, "source": value.splitlines(True)}
            cells.append(cell | {"execution_count": None, "outputs": []} if kind == "code" else cell)

    for match in FENCE.finditer(body):
        text += body[position:match.start()]
        position = match.end()
        if any(start < match.start() < end for start, end in folded):
            text += f"```python\n{plain(match[1])}\n```"
            continue
        add("markdown", text_cell(text, page, root))
        add("code", plain(match[1]))
        text = ""
    add("markdown", text_cell(text + body[position:], page, root))
    metadata = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
                "language_info": {"name": "python"}}
    return json.dumps({"cells": cells, "metadata": metadata, "nbformat": 4, "nbformat_minor": 5},
                      ensure_ascii=False, indent=1) + "\n"


def check_notebooks(root=ROOT):
    pages = {notebook_name(page): page for page in lesson_pages(root)}
    found = {path.name for path in (root / "notebooks").glob("*.ipynb")}
    assert found == set(pages), f"Run scripts/make_notebooks.py --sync: {sorted(found ^ set(pages))}"
    for name, page in pages.items():
        assert (root / "notebooks" / name).read_text(encoding="utf-8") == notebook(page, root), \
            f"Stale notebook, run scripts/make_notebooks.py --sync: {name}"
    print(f"PASS: {len(pages)} tutorial notebooks match their pages.")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--sync", action="store_true", help="Write the notebooks again.")
    if parser.parse_args().sync:
        folder = ROOT / "notebooks"
        folder.mkdir(exist_ok=True)
        names = {notebook_name(page): page for page in lesson_pages()}
        for old in folder.glob("*.ipynb"):
            if old.name not in names:
                old.unlink()
        for name, page in names.items():
            (folder / name).write_text(notebook(page), encoding="utf-8")
    check_notebooks()


if __name__ == "__main__":
    main()
