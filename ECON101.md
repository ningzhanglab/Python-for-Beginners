# Standalone edition

Keep the native course sources and their existing prerequisites. From the root with Node 22 and Python 3.12, build the course, then fill a clean output directory.

```sh
python scripts/build.py
python econ101.py
python -m http.server 8000 --directory econ101-site
```

The local snapshot lives in design-system/econ101.zip. It includes the source templates, component library, fonts, licenses and rendering code. Extract it in a temporary directory to inspect examples. The builder installs parse5 with npm. The finished reader needs no hub script or stylesheet at runtime. Global links return to Econ101.

Use a fresh output path for each run. `python econ101.py --latest --output review-site` verifies and renders the latest public design. `--sync` also refreshes the two snapshot files after a successful build. Commit both files together for a reproducible offline template copy. Do not edit the archive or add overrides.

The build stops when a page shows something the template does not have. The rules are in [AGENTS.md](AGENTS.md).

Pull requests, production and daily builds validate the local copy and fetch the latest successful Econ101 deployment. A failed check stops publication. The build records the version and digest in design-release.json. Roll back by releasing a corrected version with a higher version number. Existing course checks still run on the native source build.
