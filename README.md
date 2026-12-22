# Reading Python for Research

Read a research chart and check which observations Python used, even if you have never written code.

**[Read a data example](#getting-started)** · No installation or sign-in needed. To run and save in Colab, sign in with Google. You can also [open the notebook source](lessons/00-start/02-first-notebook.ipynb) and download the raw file.

One dot represents one country. In this historical sample of 142 equally weighted countries, higher GDP per person tended to go with longer life expectancy. A country comparison cannot establish causation.

![Life expectancy generally rises with GDP per person in 2007, with variation at similar incomes.](lessons/income-life.svg)

[Gapminder via Jennifer Bryan](data/README.md) · Inflation-adjusted US dollars on a log scale and life expectancy at birth in years.

## Getting Started

Can a chart have the right number of dots but the wrong year? Yes. Both 2002 and 2007 have 142 countries. Look inside the brackets in `year_2007 = countries[countries["year"] == 2007]`. The condition selects the rows. The name only labels the result. The notebook loads the table first.

For example, Afghanistan contributes 43.828 years of life expectancy in 2007 and 42.129 in 2002. If an AI suggests changing the condition to `== 2002`, reject that change for a 2007 chart. Check the plotted year, title, caption and exported filenames together. [Follow the analysis in lesson 0.2](lessons/00-start/02-first-notebook.ipynb).

[Read the chart and filter online](https://ningzhanglab.github.io/Python-for-Beginners/#read). You can follow the example without running a notebook.

## Find your way

The website has four entry points. **Start learning** follows the course in order, **Browse topics** searches by task or error message, the **Cheat sheet** prints on a page or two, and Examples lists finished products.

- [Learn](https://ningzhanglab.github.io/Python-for-Beginners/lessons/index.html): Quick Start, Beginner, Intermediate and two Advanced tracks. Includes all 31 lessons and two guided projects.
- [Topics](https://ningzhanglab.github.io/Python-for-Beginners/topics/index.html): for example, why an average became negative or why a merge added rows.
- [Reference](https://ningzhanglab.github.io/Python-for-Beginners/reference/index.html): errors, syntax, pandas, glossary and Stata/R bridges.
- [Examples](https://ningzhanglab.github.io/Python-for-Beginners/projects/index.html)

These links describe the site after this change is merged and deployed.

## Course maintenance

**Status: full curriculum available; first-release review in progress.** There are 31 lessons in Parts 0–5, two guided projects with separate starters and complete solutions, nine topic pages and seven reference pages. Phase 1 was reviewed and merged in [PR #4](https://github.com/ningzhanglab/Python-for-Beginners/pull/4); Phases 2–3 were authorized directly on main ([Issue #5](https://github.com/ningzhanglab/Python-for-Beginners/issues/5), [Issue #6](https://github.com/ningzhanglab/Python-for-Beginners/issues/6)). Phase 4 was merged in [PR #8](https://github.com/ningzhanglab/Python-for-Beginners/pull/8). [Phase 5](https://github.com/ningzhanglab/Python-for-Beginners/pull/10) addressed usability, accessibility and release readiness ([Issue #9](https://github.com/ningzhanglab/Python-for-Beginners/issues/9)); see the [first-release checklist](RELEASE_CHECKLIST.md) for remaining human review.

Regenerate the introductory chart with `python scripts/reading_chart.py` after changing the teaching extract. The source data and full research exports remain documented separately.

## Build and preview locally

For contributors, install **Python 3.12** and **[Quarto 1.11.9](https://github.com/quarto-dev/quarto-cli/releases/tag/v1.11.9)**. With this repository as your working folder:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python scripts/build.py
python -m http.server 8765 --directory _site --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8765/). Stop the server with Ctrl+C. Windows setup notes and details of the checks are in [CONTRIBUTING.md](CONTRIBUTING.md). This is contributor setup; learners can start with Colab.

`requirements.txt` pins the Python environment for CI and local builds. The build checks sources and datasets, executes lesson/project code and solutions plus the Python reference examples, renders the website, and checks internal links, fragment targets, assets, downloads and image alt text. Execution is isolated so notebook sources stay unchanged. It uses committed data without downloading anything; installation needs internet access. Lesson-specific outcome checks verify samples, transformations, model results and generated figure/table exports without adding validation cells to learner notebooks. The standalone regression notebooks include prepared package setup generated from this same dependency file; contributors synchronize it with `python scripts/notebook_packages.py --sync` after changing pins.

## Sources and generated files

| Location | Purpose |
| --- | --- |
| `lessons/**/*.ipynb`, `projects/*/02-solution.ipynb` | Authoritative, output-free lesson/project sources; also runnable in Colab |
| `index.qmd`, `about.qmd`, `lessons/index.qmd`, `projects/`, `topics/`, `reference/` | Website pages, derived project starters and executable reference pages |
| `_quarto.yml`, `styles.css` | Built-in light/dark themes, navigation, search and small style adjustments |
| `econ101.catalog.json` | Stable page IDs, search aliases, literal commands/errors and learning paths; also supplies page summaries |
| `scripts/textbook.js` | Reader snapshot generated by the Econ101 site’s `lesson/build.py`; regenerate when pages are added, renamed or retitled |
| `scripts/search.js`, `scripts/install_reader.py` | Local topic search, section links and page summaries |
| `data/` | Country panel, derived region lookup, simulated survey and data dictionaries |
| `examples/income-life/` | Authoritative portable analysis scripts and README; bundled with the raw input and shared requirements |
| `scripts/`, `tests/` | Data preparation, isolated build and meaningful safeguard checks |
| `.github/workflows/course.yml` | PR checks and main-branch Pages deployment |
| `_site/`, `downloads/`, `scratch/`, `.quarto/` | Generated or temporary output; ignored by Git |

## Reproducibility and rights

The 1,704-row Gapminder teaching extract is pinned to an upstream commit and checksum. It covers 142 countries at five-year intervals from 1952 to 2007; it is not current statistics. See [data/README.md](data/README.md) for its CC0 license, source, units, limitations and exact regeneration command. The Excel and Stata practice files are generated conversions of that same dataset. The country-region lookup is also derived from it. A separate fixed-seed simulation creates 120 fictional person records for missing-value and recoding practice. The dates lesson derives its time series from Canada's panel observations; it does not invent annual measurements. The guided projects add two 2019 World Bank extracts, preserving 217 economies each, raw JSON snapshots, provider attribution and CC BY 4.0 terms with World Bank additions. Six missing GDP values and 28 missing internet-use values remain in the inputs. `python scripts/prepare_projects.py --check` verifies exact transformations offline. Prepared notebooks bundle these small public snapshots so no private-repository access is needed after obtaining a notebook. Regenerate the simulated CSV with `python scripts/simulate_people.py`; verify it and the shared notebook setup with `python scripts/simulate_people.py --check`.

## License

The course's original code, text, figures and simulated data are released under the [MIT License](LICENSE), copyright 2026 Ning Zhang. Third-party datasets keep their own terms (CC0 and CC BY 4.0, above and in [data/README.md](data/README.md)); see [LICENSE_GUIDANCE.md](LICENSE_GUIDANCE.md).

## Review and publication

Pages is already configured for GitHub Actions. After reviewing and merging approved content, the main-branch workflow builds, checks and deploys it; an owner can also rerun **Course build and Pages** on the existing main branch. PR builds provide review artifacts without deploying their content. Review the curriculum for instructional accuracy, pace and clarity before a first release. Deployment does not change visibility or Pages settings itself.

The optional learner setup uses uv-managed Python 3.12 and VS Code. The environment commands and portable analysis passed in an isolated macOS environment and an automated Windows runner. Installer/editor screens and a human beginner review remain separate checks. Browser accessibility and actual Colab coverage are recorded in the [first-release checklist](RELEASE_CHECKLIST.md). Stata/R reference expressions are reading bridges; those programs were not run.

Every successful build uploads a `course-site` Actions artifact for inspection. Download and unzip it, then serve the extracted folder using a local HTTP server. The workflow deploys only checked main-branch output, never PR code.

See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), [CHANGELOG.md](CHANGELOG.md), and the [site-tooling decision](records/2026-11-11-site-tooling.md) for maintenance and review details.
