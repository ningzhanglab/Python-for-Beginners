# Contributing

Help us make Python approachable for a social-science student who has never programmed. Report unclear explanations and broken examples through GitHub Issues. For a substantial change, explain the intended learner outcome and acceptance criteria before writing it. Small corrections need no separate issue.

Work on a focused topic branch and open a pull request. Include what changed, why, the checks you actually ran, and any limits. Review AI-assisted material yourself. AI agents must also follow [AGENTS.md](AGENTS.md).

## Set up the contributor environment

Use Python 3.12 and Quarto 1.11.9. Get Quarto from its [official release](https://github.com/quarto-dev/quarto-cli/releases/tag/v1.11.9) and make sure `quarto --version` reports `1.11.9`. Python dependencies come from `requirements.txt` only. We add libraries when an available lesson or a build check needs them.

On macOS or Linux, from the repository folder:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

On Windows, the equivalent PowerShell commands are:

```powershell
py -3.12 -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m unittest discover -s tests -v
.venv\Scripts\python scripts/build.py
```

CI checks the optional learner uv commands and portable analysis on a Windows runner, including paths with spaces and an unrelated working folder. The optional [learner installation lesson](lessons/00-start/01-get-python-running.qmd) uses uv and VS Code. macOS environment commands were also checked; installer screens, editor setup, kernel selection and a full Windows Quarto build remain untested. A university-managed computer may prevent installation; the full curriculum can be taken in Colab.

## Required checks

With the environment active:

```sh
python -m unittest discover -s tests -v
python scripts/build.py
```

The safeguard tests reject changed data, skipped execution and stale generated setup cells. Independent numerical tests check HC1 covariance against its sandwich calculation and two-way fixed effects against double demeaning. The build validates the dataset and lesson structure, renders all pages with fresh notebook execution, and checks internal links and fragments, assets, image alt text, notebook downloads and the search index. Exercise solutions execute too. The converted Excel and Stata values are compared against the CSV after lesson execution. Additional checks in each notebook's `course.checks` metadata verify samples, transformations and model results. Declare generated figure/table exports in `course.exports` and expected PNG dimensions in `course.export_sizes`; the build validates them too. Validation cells are added only to disposable execution copies; source notebooks and downloads contain learner code only.

**Use `scripts/build.py` for the authoritative build.** Quarto executes notebook inputs in place; this wrapper renders disposable copies and publishes their generated output to `_site/`, preserving the clean source notebooks even on failure. Do not commit generated output, notebook execution counts or saved outputs. Deliberate error demonstrations catch and explain specific exceptions; unexpected errors must fail the build.

For notebook setup or data changes, also run:

```sh
python scripts/check_fresh_runtime.py
python scripts/prepare_data.py --check
python scripts/simulate_people.py --check
python scripts/notebook_packages.py
python scripts/prepare_projects.py --check
python scripts/course_setups.py
python scripts/project_starters.py
```

The first two commands need internet access; the simulation, project-data and generated-source checks are offline. The fresh-runtime check executes all 24 tutorial notebooks, six look-up notebooks and four project notebooks from empty working folders, then verifies required inputs and declared exports. Optional notebook paths restrict it to selected sources while iterating; run all notebooks before completing a phase. This exercises browser-style input preparation, including reconstruction of bundled World Bank snapshots; it does **not** establish that Google's Colab service/UI was tested. The upstream check verifies the pinned checksum and complete transformation; add `--source data/raw/gapminder.tsv` for the committed offline source.

## Preview and review

```sh
python -m http.server 8765 --directory _site --bind 127.0.0.1
```

Visit [the preview](http://127.0.0.1:8765/) and stop the server with Ctrl+C. Rebuild after editing. Review a desktop and a phone-width window, light/dark themes, sidebar, search, previous/next links, figure labels and exercise disclosures. For a browser audit, run `python scripts/build.py --profile review` and serve `_site-review/`. Quarto runs its bundled axe-core audit against WCAG 2.2 AA plus best-practice rules and prints JSON in the browser console. This separate build is ignored by Git and never published by CI. Inspect both themes and phone/desktop layouts, then rebuild normally for delivery. Run `python scripts/check_external_links.py` against the normal build (or add `--site _site-review`); the report is saved under `scratch/`. HTTP 404/410 fail the check; rate limits, authentication refusals and other service failures are reported for review. HTTP success does not establish that a linked notebook executes. The build derives custom stylesheet filenames from `styles.css`; edit that source, not the generated CSS. `scripts/accessible-tables.lua` supplies pandas index headers, and `scripts/figure-accessibility.html` preserves image descriptions and keyboard focus in the built-in figure viewer. Recheck these integrations after an approved Quarto upgrade. Automated checks do not replace keyboard, assistive-technology or human beginner review; see [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).

## Write and update sources

Edit the `.qmd` files for tutorial pages, then run `python scripts/make_notebooks.py --sync` to update their Colab and download copies in `notebooks/`. The build stops when a copy is out of date. The look-up pages that are still `.ipynb` files under `lessons/` are edited directly. After changing `reference/cheat-sheet.qmd`, make the PDF again with `python scripts/make_cheat_sheet_pdf.py <econ101.net>/design-system`. Generated notebook downloads are staged automatically by the pre-render script. Keep solutions in executable code blocks inside `<details>`, so the website can hide them while the build still tests them. Declare each notebook's required data files and outcome checks in its `course` metadata. The simulated-data setup cell is generated from `scripts/simulate_people.py`; change that source first, then run `python scripts/simulate_people.py --sync-notebooks` to update the CSV and tagged cell together.

Keep learning steps small. Define new terms, explain what each cell does and what its output means, and state when numbers are made up. Document every added dataset in [data/README.md](data/README.md) after checking its redistribution rights. Remove personal information from any bug report or example.

The project notebooks declare `course.packages` and start with a tagged package setup cell generated by `scripts/notebook_packages.py`. Change `requirements.txt` first, then run `python scripts/notebook_packages.py --sync`. Do not hand-edit embedded versions. In a prepared contributor environment the cell installs nothing; in a fresh browser runtime it installs the requested analysis libraries under the shared constraints. If analysis libraries were already imported, the cell requires a session restart after installation. Verify changed installation paths in a clean environment as well as the normal build.

Project solutions in `projects/*/02-solution.ipynb` are authoritative. Each task cell has a `starter_source` hint that replaces its solution code in the derived starter; selected interpretation cells carry `project-answer` tags and are omitted there. Run `python scripts/project_starters.py --sync` after editing a solution. Starters execute their supplied setup and input checks, with TODO comments for the learner's unfinished analysis; full solution checks verify the completed model and exports. Do not claim that executing a starter solved the project.

Edit portable scripts and their README in `examples/income-life/`. Run `python scripts/course_setups.py --sync` after changing those files or the bundled, rights-documented project inputs. It embeds exact prepared input snapshots so no private-repository credentials are required in a fresh notebook. After synchronizing package/setup cells, synchronize project starters last. The build rejects stale generated cells or starters. The generated ZIP and dependency download use the exact authoritative `requirements.txt`; do not maintain another package list in the example folder.

Reference `.qmd` pages contain executable Python blocks, including outcome assertions where useful; Quarto runs them in the same fresh build. Stata/R expressions are reading bridges and have not been executed in those languages. The portable-script test also runs from an unrelated folder with spaces, verifies results and rejects corrupted raw input. Declare ZIP members in `course.export_members`; generated archives are checked for integrity, expected members and the exact shared dependency file.

## History and review

Git commits and PRs record routine changes. Update [CHANGELOG.md](CHANGELOG.md) for significant learner-facing changes, under Unreleased with a PR link (or a tracking issue for an explicitly authorized direct-to-main phase). Use a [record](records/README.md) only when a substantial decision or investigation deserves preserving its reasoning. Do not create one for each lesson or work session.

The tutorial replaced the first 31 lessons in December 2026. A full beginner read-through and the first-release sign-off remain open. Do not claim a live-site or release check before it happened.

## Adding or renaming a page

1. Add the source (topic pages go in `topics/`) and list it in `_quarto.yml` navigation and `topics/index.qmd` picks it up from the catalog.
2. Add its entry to `econ101.catalog.json` with a stable ID, summary, aliases and literal commands or errors. Add a search expectation to `tests/test_catalog_search.py` if learners will look for it.
   Add side notes for it in `scripts/notes.json`.
3. Run `python scripts/build.py`, then regenerate the reader snapshot with the Econ101 site checkout at its committed `main`: `python <econ101.net>/lesson/build.py python _site scripts/textbook.js`, and build again.
4. Keep published paths and section anchors. When a page goes away, add its address to the `legacy` list of the catalog item that replaces it. When you rename a heading, add `[]{#old-anchor}` above it.
