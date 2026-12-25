"""Behaviour checks for stable routes and for what a learner finds by searching."""
import json
from pathlib import Path
import shutil
import subprocess
import unittest

from scripts.check_catalog import check_catalog

ROOT = Path(__file__).resolve().parents[1]
CATALOG = json.loads((ROOT / "econ101.catalog.json").read_text(encoding="utf-8"))

# Query -> page the learner should see first.
FIRST_RESULT = {
    "merge added rows": "python.duplicate-keys",
    "KeyError": "python.key-error",
    "KeyError: 'Wage'": "python.key-error",
    ".loc": "python.load-data",
    "NaN": "python.new-variable",
    "-99": "python.missing-values",
    "average is negative": "python.missing-values",
    "loop": "python.if-for",
    "Stata keep if": "python.from-stata",
    "FileNotFoundError: [Errno 2] No such file or directory: 'data.csv'": "python.file-not-found",
    "groupby": "python.groupby",
}

# Lesson and reference routes published before the V4 redesign.
PUBLISHED = [
    "index.html", "about.html", "lessons/index.html", "projects/index.html",
    *[f"reference/{name}.html" for name in ["index", "errors", "glossary", "pandas", "r-python", "stata-python"]],
]

# The 31 lessons published before the tutorial replaced them. Each address is still a page or leads to one.
PUBLISHED_LESSONS = {
    "00-start": "01-what-python-is-for 02-first-notebook 03-how-to-learn",
    "01-basics": "01-values-variables 02-lists-dictionaries 03-decisions-repetition 04-functions 05-reading-errors 06-importing-libraries",
    "02-data": "01-loading-data 02-selecting 03-transforming 04-missing-types 05-group-summaries 06-combining 07-reshaping 08-dates-time-series",
    "03-viz": "01-first-plots 02-readable-charts 03-groups-small-multiples 04-saving-figures",
    "04-regression": "01-descriptive-statistics 02-correlation-ols 03-multiple-regression 04-robust-clustered 05-fixed-effects 06-regression-tables",
    "05-workflow": "01-local-installation 02-folders-paths-scripts 03-public-data 04-checking-ai",
}


# Section anchors that pages published before the V4 redesign exposed.
PUBLISHED_ANCHORS = {
    "index.qmd": "read go-deeper resources",
    "lessons/index.qmd": "find-a-task part-0-start-here part-1-python-basics part-2-working-with-data part-3-visualization "
                         "part-4-statistics-and-regression part-5-a-workflow-others-can-rerun part-6-guided-projects reference",
    "projects/index.qmd": "part-6-put-the-workflow-together",
    "reference/index.qmd": "look-up-a-term-or-command",
    "reference/common-problems.qmd": "find-the-right-kind-of-problem names-types-and-keys positions-and-invalid-values "
                                     "files-and-packages structure-and-join-contracts code-that-runs-can-still-be-wrong "
                                     "wrong-result asking-for-help",
}


def javascript(program):
    """Run the shipped search code with Node, or with macOS JavaScript when Node is absent."""
    if shutil.which("node"):
        command = ["node", "-e", program + "\nprocess.stdout.write(output)"]
    elif shutil.which("osascript"):
        command = ["osascript", "-l", "JavaScript", "-e", program + "\noutput"]
    else:
        raise unittest.SkipTest("No JavaScript engine available.")
    done = subprocess.run(command, capture_output=True, text=True, encoding="utf-8", check=True)
    return done.stdout.strip()


class CatalogAndSearch(unittest.TestCase):
    def test_catalog_matches_sources(self):
        check_catalog(ROOT)

    def test_published_routes_remain(self):
        routes = {route for item in CATALOG["items"] for route in [item["path"], *item["legacy"]]}
        lessons = [f"lessons/{folder}/{name}.html" for folder, names in PUBLISHED_LESSONS.items() for name in names.split()]
        projects = [p.relative_to(ROOT).with_suffix(".html").as_posix() for p in (ROOT / "projects").rglob("*.ipynb")]
        self.assertEqual((len(lessons), len(projects)), (31, 4))
        self.assertEqual({*PUBLISHED, *lessons, *projects, "topics/own-data.html"} - routes, set())

    def test_published_section_anchors_remain(self):
        for source, anchors in PUBLISHED_ANCHORS.items():
            text = (ROOT / source).read_text(encoding="utf-8")
            for anchor in anchors.split():
                self.assertIn(f"{{#{anchor}}}", text, f"{source}#{anchor}")

    def test_margin_notes_and_widgets_point_at_real_pages(self):
        pages = {item["path"] for item in CATALOG["items"] if "#" not in item["path"]}
        notes = json.loads((ROOT / "scripts/notes.json").read_text(encoding="utf-8"))
        self.assertLessEqual(set(notes), pages)
        for path, items in notes.items():
            for item in items:
                self.assertIn(item["type"], {"term", "think", "myth", "link"}, path)
                if item["type"] == "link":
                    self.assertIn(item["href"], pages, path)

    def test_widgets_agree_with_the_worked_examples(self):
        program = (
            f"var module={{}};\n{(ROOT / 'scripts/notes.js').read_text(encoding='utf-8')}\n"
            "var w=module.exports;"
            "var output=JSON.stringify([w.missing([18,-99,24],false),w.missing([18,-99,24],true),"
            "w.merge(true,'left').length,w.merge(false,'left').length,w.merge(false,'inner').length,w.select(2007,70).length]);"
        )
        self.assertEqual(json.loads(javascript(program)), [{"count": 3, "mean": -19}, {"count": 2, "mean": 21}, 4, 3, 2, 2])

    def test_searches_reach_their_topic(self):
        items = [{"id": i["id"], "names": [i["title"], *i["aliases"]], "literals": i["literals"],
                  "text": " ".join([*i["topics"], i["summary"]])} for i in CATALOG["items"]]
        source = (ROOT / "scripts/search.js").read_text(encoding="utf-8")
        program = ("var module = {exports: {}};\n" + source +
                   f"\nvar items = {json.dumps(items)};\nvar queries = {json.dumps(list(FIRST_RESULT))};\n"
                   "var output = JSON.stringify(queries.map(q => { var r = module.exports.rank(q, items);"
                   " return r.length ? r[0].id : null; }));")
        found = dict(zip(FIRST_RESULT, json.loads(javascript(program))))
        self.assertEqual(found, FIRST_RESULT)

    def test_reader_snapshot_lists_every_page(self):
        reader = (ROOT / "scripts/textbook.js").read_text(encoding="utf-8")
        for item in CATALOG["items"]:
            if "#" not in item["path"]:
                self.assertIn(f'["{item["path"]}", ', reader, item["path"])


if __name__ == "__main__":
    unittest.main()
