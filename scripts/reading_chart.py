"""Regenerate the shared README and landing-page illustration from course data."""
import csv
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def chart():
    with (ROOT / "data/gapminder.csv").open(encoding="utf-8") as source:
        rows = [row for row in csv.DictReader(source) if row["year"] == "2007"]
    assert len(rows) == len({r["country"] for r in rows}) == 142

    def x(value):
        return 42 + 130 * math.log10(value / 200)

    def y(value):
        return 215 - (value - 35) * 3.5

    lines = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 260" width="570" height="390" font-family="sans-serif" font-size="13" fill="#192C2A">',
        '<title>142 countries in 2007. Life expectancy generally rises with GDP per person, with substantial variation at similar incomes.</title>',
        '<rect width="380" height="260" fill="white"/>',
        '<text x="10" y="17">Life expectancy at birth (years) · 2007</text>',
    ]
    for value in range(40, 81, 10):
        lines.append(f'<path stroke="#D5DEDB" d="M40 {y(value)}h328"/><text x="14" y="{y(value)+4}">{value}</text>')
    for value in (300, 1000, 3000, 10000, 30000):
        lines.append(f'<text x="{x(value):.2f}" y="230" text-anchor="middle">{value:,}</text>')
    for row in rows:
        a, b = x(float(row["gdp_pc"])), y(float(row["life_exp"]))
        lines.append(f'<circle cx="{a:.2f}" cy="{b:.2f}" r="2.8" fill="#21645A" opacity=".76"/>')
    lines.append('<text x="190" y="252" text-anchor="middle">GDP per person (inflation-adjusted US $, log scale)</text></svg>')
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    (ROOT / "lessons/income-life.svg").write_text(chart(), encoding="utf-8")
