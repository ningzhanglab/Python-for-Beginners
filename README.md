# Python for Beginners: Economics & Social Sciences

A free, self-paced course for students and researchers who have never programmed. Start in your browser, then learn to load, clean, summarize and visualize data, interpret regressions, and organize analysis another person can rerun.

**Status: full curriculum available; first-release review in progress.** There are 31 lessons in Parts 0–5, two guided projects with separate starters and complete solutions, and five reference pages. See the [first-release checklist](RELEASE_CHECKLIST.md) for review progress.

## Start learning

**Your first 30 minutes** — [Open lesson 0.2 in Colab](https://colab.research.google.com/github/ningzhanglab/Python-for-Beginners/blob/main/lessons/00-start/02-first-notebook.ipynb) and sign in with a Google account. No installation is required.

1. Choose **File → Save a copy in Drive** so you can keep your edits.
2. In your copy, click the first code cell and press **Shift + Enter**. The difference between the two fictional life expectancies, `73.5 - 68.0`, should appear below the cell as `5.5` years.
3. Change `73.5` to `74.5`. Predict the new difference, then run the cell again to check. Restore the original value and rerun the cell before continuing.

If the link fails, [download the notebook](https://ningzhanglab.github.io/Python-for-Beginners/downloads/00-start/02-first-notebook.ipynb), open [Colab](https://colab.research.google.com/), and choose **File → Upload notebook**.

## Course map

- [0.2 Your first notebook, in the browser](lessons/00-start/02-first-notebook.ipynb) — calculations, variables, functions, errors and a prepared chart.
- [Part 1: Python basics](lessons/01-basics/01-values-variables.ipynb) — values, collections, decisions, functions, errors and libraries.
- [2.1 Loading data and looking at it](lessons/02-data/01-loading-data.ipynb) — inspect the same country panel in CSV, Excel and Stata formats.
- [Part 3: Visualization](lessons/03-viz/01-first-plots.ipynb) — labelled charts, group comparisons and PNG/PDF exports.
- [Part 4: Statistics and regression](lessons/04-regression/01-descriptive-statistics.ipynb) — descriptive tables, OLS, robust/clustered uncertainty, fixed effects and table exports.
- [Part 5: Reproducible workflow](lessons/05-workflow/01-local-installation.ipynb) — optional local setup, portable analysis, public inputs and checking AI suggestions.
- [Guided projects](projects/index.qmd) — fertility/income and internet use/urbanization on documented World Bank snapshots.
- [Reference](reference/index.qmd) — Stata/R bridges, pandas, glossary and common errors.
- [Course map](lessons/index.qmd) — the full sequence, Parts 0–6 and reference pages.

**Website:** [Start the course](https://ningzhanglab.github.io/Python-for-Beginners/). [PR #10](https://github.com/ningzhanglab/Python-for-Beginners/pull/10) merged the Phase 5 accessibility and notebook link improvements. PR builds do not deploy.

## What holds the course together

The running question is **“Do people live longer in richer countries?”** A small historical country panel appears throughout the course. Short introductions use made-up numbers for fictional countries; real data and simulated data are clearly distinguished. We teach errors as part of learning and distinguish association from causation.

The course covers Python basics; pandas data cleaning, grouping, merging and reshaping; charts; OLS and fixed effects; reproducible workflows; and guided projects. The first-hour path stays in the browser.

<details>
<summary>Course development history</summary>

Phase 1 was reviewed and merged in [PR #4](https://github.com/ningzhanglab/Python-for-Beginners/pull/4); Phases 2–3 were authorized directly on main ([Issue #5](https://github.com/ningzhanglab/Python-for-Beginners/issues/5), [Issue #6](https://github.com/ningzhanglab/Python-for-Beginners/issues/6)). Phase 4 was merged in [PR #8](https://github.com/ningzhanglab/Python-for-Beginners/pull/8). [Issue #9](https://github.com/ningzhanglab/Python-for-Beginners/issues/9) tracks Phase 5 and the remaining release review.

</details>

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
| `index.qmd`, `about.qmd`, `lessons/index.qmd`, `projects/`, `reference/` | Website pages, derived project starters and executable reference pages |
| `_quarto.yml`, `styles.css` | Built-in light/dark themes, navigation, search and small style adjustments |
| `data/` | Country panel, derived region lookup, simulated survey and data dictionaries |
| `examples/income-life/` | Authoritative portable analysis scripts and README; bundled with the raw input and shared requirements |
| `scripts/`, `tests/` | Data preparation, isolated build and meaningful safeguard checks |
| `.github/workflows/course.yml` | PR checks and main-branch Pages deployment |
| `_site/`, `downloads/`, `scratch/`, `.quarto/` | Generated or temporary output; ignored by Git |

## Reproducibility and rights

The 1,704-row Gapminder teaching extract is pinned to an upstream commit and checksum. It covers 142 countries at five-year intervals from 1952 to 2007; it is not current statistics. See [data/README.md](data/README.md) for its CC0 license, source, units, limitations and exact regeneration command. The Excel and Stata practice files are generated conversions of that same dataset. The country-region lookup is also derived from it. A separate fixed-seed simulation creates 120 fictional person records for missing-value and recoding practice. The dates lesson derives its time series from Canada's panel observations; it does not invent annual measurements. The guided projects add two 2019 World Bank extracts, preserving 217 economies each, raw JSON snapshots, provider attribution and CC BY 4.0 terms with World Bank additions. Six missing GDP values and 28 missing internet-use values remain in the inputs. `python scripts/prepare_projects.py --check` verifies exact transformations offline. Prepared notebooks bundle these small public snapshots so no private-repository access is needed after obtaining a notebook. Regenerate the simulated CSV with `python scripts/simulate_people.py`; verify it and the shared notebook setup with `python scripts/simulate_people.py --check`.

**The course's original code, text, figures and simulated data do not yet have a selected license.** The owner explicitly left licensing undecided. No `LICENSE` has been added; the dataset retains its separate CC0 terms. See [LICENSE_GUIDANCE.md](LICENSE_GUIDANCE.md).

## Review and publication

Pages is already configured for GitHub Actions. After reviewing and merging approved content, the main-branch workflow builds, checks and deploys it; an owner can also rerun **Course build and Pages** on the existing main branch. PR builds provide review artifacts without deploying their content. Review the curriculum for instructional accuracy, pace and clarity before a first release. Deployment does not change visibility or Pages settings itself.

The optional learner setup uses uv-managed Python 3.12 and VS Code. The environment commands and portable analysis passed in an isolated macOS environment and an automated Windows runner. Installer/editor screens and a human beginner review remain separate checks. Browser accessibility and actual Colab coverage are recorded in the [first-release checklist](RELEASE_CHECKLIST.md). Stata/R reference expressions are reading bridges; those programs were not run.

Every successful build uploads a `course-site` Actions artifact for inspection. Download and unzip it, then serve the extracted folder using a local HTTP server. The workflow deploys only checked main-branch output, never PR code.

See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md), [CHANGELOG.md](CHANGELOG.md), and the [site-tooling decision](records/2026-11-11-site-tooling.md) for maintenance and review details.
