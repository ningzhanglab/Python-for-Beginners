"""Check the page catalog against the sources: IDs, routes, anchors, links and learning paths."""
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
KINDS = {"overview", "lesson", "topic", "reference", "error", "example", "glossary"}
LEVELS = {"beginner", "intermediate", "advanced", "all"}


def page_sources(root=ROOT):
    """Every source that becomes a page, mapped to its built path."""
    sources = [root / "index.qmd", root / "about.qmd", *(root / "lessons").glob("index.qmd"),
               *(root / "lessons").rglob("*.ipynb"), *(root / "lessons").glob("*/*.qmd"),
               *(root / "work-with-ai").glob("*.qmd"), root / "projects/index.qmd", *(root / "projects").rglob("*.ipynb"),
               *(root / "reference").glob("*.qmd"), *(root / "topics").glob("*.qmd")]
    return {source.relative_to(root).with_suffix(".html").as_posix(): source for source in sources}


def check_catalog(root=ROOT):
    data = json.loads((root / "econ101.catalog.json").read_text(encoding="utf-8"))
    assert data["schema"] == 1 and data["tool"] == "python"
    items = {item["id"]: item for item in data["items"]}
    assert len(items) == len(data["items"]), "Duplicate catalog ID."
    pages = page_sources(root)
    routes = [item["path"] for item in data["items"]]
    assert len(routes) == len(set(routes)), "Duplicate catalog route."
    for key, item in items.items():
        assert re.fullmatch(r"python\.[a-z0-9]+(-[a-z0-9]+)*", key), key
        assert item["kind"] in KINDS and item["level"] in LEVELS, key
        assert item["title"] and 38 <= len(item["summary"]) <= 220, f"Title or summary: {key}"
        path, _, anchor = item["path"].partition("#")
        assert path in pages, f"No source for {key}: {path}"
        if anchor:
            assert f"{{#{anchor}}}" in pages[path].read_text(encoding="utf-8"), f"Missing anchor: {item['path']}"
        for reference in item["requires"] + item["related"]:
            assert reference in items and reference != key, f"{key}: unknown reference {reference}"
    missing = set(pages) - {route for route in routes if "#" not in route}
    assert not missing, f"Pages without a catalog entry: {sorted(missing)}"
    done = set()

    def visit(key, seen):
        assert key not in seen, f"Circular prerequisite: {key}"
        if key not in done:
            for other in items[key]["requires"]:
                visit(other, seen | {key})
            done.add(key)

    for key in items:
        visit(key, set())
    listed = []
    for name in ["quick", "beginner", "intermediate", "advanced", "work-with-ai", "examples", "reference"]:
        steps = data["paths"][name]
        assert steps and all(step in items for step in steps), f"Learning path: {name}"
        listed += steps
    assert len(listed) == len(set(listed)), "A page belongs to one chapter only."
    whole_pages = {key for key, item in items.items() if "#" not in item["path"]}
    assert whole_pages - set(listed) == {"python.overview"}, f"Pages without a chapter: {sorted(whole_pages - set(listed))}"
    old = [route for item in items.values() for route in item["legacy"]]
    assert len(old) == len(set(old)) and not set(old) & set(pages), "An old address must lead to exactly one page."
    print(f"PASS: catalog of {len(items)} items covers {len(pages)} pages; anchors and learning paths resolve.")


if __name__ == "__main__":
    check_catalog()
