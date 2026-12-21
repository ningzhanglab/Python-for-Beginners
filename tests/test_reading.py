"""Guard the teaching example against drift in either year or in the rendering."""
import csv
import json
import unittest
from xml.etree import ElementTree

from scripts.reading_chart import chart, ROOT


class ReadingExample(unittest.TestCase):
    def test_equal_size_is_not_equal_year(self):
        page = (ROOT / 'index.qmd').read_text(encoding='utf-8')
        with (ROOT / 'data/gapminder.csv').open(encoding='utf-8') as source:
            panel = list(csv.DictReader(source))
        for year, expected in [('2002', '42.129'), ('2007', '43.828')]:
            rows = [r for r in panel if r['year'] == year]
            self.assertEqual(len(rows), 142)
            self.assertEqual(len({r['country'] for r in rows}), 142)
            value = next(r['life_exp'] for r in rows if r['country'] == 'Afghanistan')
            self.assertEqual(value, expected)
            self.assertIn(f'| Afghanistan | {year} | {value} years', page)
        lesson = ROOT / 'lessons/00-start/02-first-notebook.ipynb'
        code = ''.join(''.join(c['source']) for c in json.loads(lesson.read_text(encoding='utf-8'))['cells']
                       if c['cell_type'] == 'code')
        line = 'year_2007 = countries[countries["year"] == 2007]'
        self.assertIn(line, code)
        self.assertIn(line, page)

    def test_same_chart_for_both_entries(self):
        asset = 'lessons/income-life.svg'
        svg = (ROOT / asset).read_text(encoding='utf-8')
        self.assertEqual(svg, chart())
        self.assertEqual(len(ElementTree.fromstring(svg).findall('{*}circle')), 142)
        for file in ('README.md', 'index.qmd'):
            text = (ROOT / file).read_text(encoding='utf-8')
            for item in (asset, 'Read a data example', 'Start learning', 'Browse topics', 'Cheat sheet'):
                self.assertIn(item, text)
        page = (ROOT / 'index.qmd').read_text(encoding='utf-8')
        # The old entry anchor and every section of the previous home page remain.
        for heading in ('## Getting Started {#read}', '## Go Deeper {#go-deeper}', '## Resources {#resources}'):
            self.assertIn(heading, page)
