// Econ101 reading shell. Course builds embed a local copy, including the outline.
(() => {
  const catalog = {"python": [["index.html", "Reading Python for Research"], ["about.html", "About this course"], ["lessons/00-start/01-what-python-is-for.html", "0.1 What Python is for in social science"], ["lessons/00-start/02-first-notebook.html", "0.2 Your first notebook, in the browser"], ["lessons/00-start/03-how-to-learn.html", "0.3 How to use this course and get unstuck"], ["lessons/01-basics/01-values-variables.html", "1.1 Values and variables"], ["lessons/01-basics/02-lists-dictionaries.html", "1.2 Lists and dictionaries"], ["lessons/01-basics/03-decisions-repetition.html", "1.3 Making decisions and repeating things"], ["lessons/01-basics/04-functions.html", "1.4 Functions: using them and writing your own"], ["lessons/01-basics/05-reading-errors.html", "1.5 Reading error messages"], ["lessons/01-basics/06-importing-libraries.html", "1.6 Importing libraries"], ["lessons/02-data/01-loading-data.html", "2.1 Loading data and looking at it"], ["lessons/02-data/02-selecting.html", "2.2 Selecting rows and columns"], ["lessons/02-data/03-transforming.html", "2.3 Creating and transforming variables"], ["lessons/02-data/04-missing-types.html", "2.4 Missing values and data types"], ["lessons/02-data/05-group-summaries.html", "2.5 Group summaries: the pivot table lesson"], ["lessons/02-data/06-combining.html", "2.6 Combining datasets safely"], ["lessons/02-data/07-reshaping.html", "2.7 Wide and long data; panel structure"], ["lessons/02-data/08-dates-time-series.html", "2.8 Dates and time series basics"], ["lessons/03-viz/01-first-plots.html", "3.1 First plots from a DataFrame"], ["lessons/03-viz/02-readable-charts.html", "3.2 Making a chart readable"], ["lessons/03-viz/03-groups-small-multiples.html", "3.3 Comparing groups and small multiples"], ["lessons/03-viz/04-saving-figures.html", "3.4 Saving figures for a paper or slides"], ["lessons/04-regression/01-descriptive-statistics.html", "4.1 Descriptive statistics and a Table 1"], ["lessons/04-regression/02-correlation-ols.html", "4.2 Correlation and simple OLS"], ["lessons/04-regression/03-multiple-regression.html", "4.3 Multiple regression, categories and interactions"], ["lessons/04-regression/04-robust-clustered.html", "4.4 Robust and clustered standard errors"], ["lessons/04-regression/05-fixed-effects.html", "4.5 Fixed effects and panel models"], ["lessons/04-regression/06-regression-tables.html", "4.6 Regression tables you can share"], ["lessons/05-workflow/01-local-installation.html", "5.1 Optional local Python installation"], ["lessons/05-workflow/02-folders-paths-scripts.html", "5.2 Folders, paths, notebooks and scripts"], ["lessons/05-workflow/03-public-data.html", "5.3 Getting public data by code"], ["lessons/05-workflow/04-checking-ai.html", "5.4 Checking AI coding assistance"], ["lessons/index.html", "Learn"], ["projects/01-fertility-income/01-starter.html", "6.1 Fertility and income in 2019 · Starter"], ["projects/01-fertility-income/02-solution.html", "6.1 Fertility and income in 2019 · Complete solution"], ["projects/02-internet-urban/01-starter.html", "6.2 Internet use and urbanization in 2019 · Starter"], ["projects/02-internet-urban/02-solution.html", "6.2 Internet use and urbanization in 2019 · Complete solution"], ["projects/index.html", "Examples"], ["reference/cheat-sheet.html", "Python cheat sheet"], ["reference/errors.html", "Common errors and fixes"], ["reference/glossary.html", "Glossary"], ["reference/index.html", "Reference"], ["reference/pandas.html", "pandas quick reference"], ["reference/python-basics.html", "Python syntax reference"], ["reference/r-python.html", "R → Python"], ["reference/stata-python.html", "Stata → Python"], ["topics/arguments-scope.html", "Why does my function not see that variable? · Arguments and scope"], ["topics/comprehensions-strings.html", "Build lists and text in one line · Comprehensions and f-strings"], ["topics/data-checks.html", "Stop the run when data break a rule · Validation checks"], ["topics/duplicate-keys.html", "Why did my merge add rows? · Duplicate keys"], ["topics/exceptions.html", "Handle an error without hiding it · try and except"], ["topics/index.html", "Topics"], ["topics/loops-while.html", "Repeat until a condition changes · while loops"], ["topics/missing-values.html", "Why did the average become negative? · Missing-value codes"], ["topics/modules.html", "Reuse your own code from a file · Modules"], ["topics/own-data.html", "Try it on a table you have not seen"]]},
    edition = "python";
  const source = document.currentScript?.src;
  function mount() {
    if (
      document.querySelector("econ-reader") ||
      (edition !== "hub" && document.querySelector("script[data-textbook]"))
    )
      return;
    const all = (s, r = document) => Array.from(r.querySelectorAll(s)),
      first = (s, r = document) => r.querySelector(s);
    const clean = (s) => s.replace(/\s+/g, " ").replace(/[¶#]$/, "").trim();
    const esc = (s) =>
      String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    const integrated = edition === "hub";
    const names = {
      hub: "Research tools",
      ai: "AI for research",
      github: "GitHub",
      markdown: "Markdown",
      python: "Python",
      latex: "LaTeX",
    };
    const key = integrated ? document.body.dataset.course || "hub" : edition;
    const group = catalog[key];
    if (!group) return;
    const base = integrated
      ? new URL(key === "hub" ? "/" : "/" + key + "/", location.href)
      : source
        ? new URL(
            { ai: "../", markdown: "../../", latex: "../", python: "./" }[
              key
            ] || "./",
            source,
          )
        : new URL("./", location.href);
    const relative = decodeURI(location.pathname.slice(base.pathname.length));
    const path =
      relative.endsWith("/") || !relative
        ? relative + "index.html"
        : relative.endsWith(".html")
          ? relative
          : relative + ".html";
    const home = path === "index.html",
      sim = key === "github" && path === "course.html",
      story = key === "github" && home;
    const loc = (p) =>
      new URL(
        location.protocol === "file:"
          ? p
          : p.replace(/index\.html$/, "") || "./",
        base,
      ).href;
    const site = (p) => (integrated ? "/" + p : loc(p || "index.html"));
    if (document.querySelector('meta[http-equiv="refresh"]')) return;
    const host = document.createElement("econ-reader");
    const root = host.attachShadow({ mode: "open" }),
      $ = (s) => first(s, root),
      $$ = (s) => all(s, root);
    root.innerHTML =
      "<style>" +
      "\n/* =====================================================================\n   Econ 101 lesson template\n   ---------------------------------------------------------------------\n   LAYOUT\n     .content           the text column (--measure wide)\n     .row               one paragraph group + its margin items.\n                        Put <div class=\"margin\"> FIRST inside the row: it floats into\n                        the right column, aligned with the top of the row, and a tall\n                        one simply overflows downward without pushing the text.\n     .span              full width of text + margin (header, wide figure, pinned rows)\n     .split             text-width block + margin-width block side by side\n     .pin-row           a row whose margin item (.m-pin) stays pinned while it scrolls\n     figure.wide        figure across text + margin\n\n   MARGIN COMPONENTS\n     .note              numbered aside          .note.term     key term\n     .m-branch          side path (can nest .m-deeper)\n     .m-views           two views, tabs         .m-pin         pinned formula\n     .m-slider          slider driving [data-out] numbers + small chart\n     .m-question        think-first question    .m-myth        common misconception\n     .m-figure          small figure            .m-number      one key figure\n     .m-link            see also / practice     .m-connect     builds on / used again in\n     .recap             one-line section recap (in the text column, end of section)\n\n   IN THE TEXT\n     [data-link=\"x\"]    hover a phrase and its margin item together (same x)\n     .gloss             term with a hover card: <span class=\"gloss\" tabindex=\"0\" data-def=\"\u2026\">\n\n   WIDTHS\n     \u2265 1300px  outline | text | margin\n     1100\u20131299 outline collapses to a rail (button opens it as a drawer)\n     < 1100    margin items drop below their paragraph\n     < 860     phone: outline button floats at bottom right\n   ===================================================================== */\n  :host {\n    --accent: #1F5C99;\n    --accent-soft: #EEF3F8;\n    --panel: #F4F5F6;\n    --bg: #FBFBFA;\n    --ink: #14171A;\n    --text: #24292F;\n    --muted: #4B535C;\n    --faint: #5B6169;\n    --line: #E3E5E8;\n    --serif: 'Source Serif 4', Georgia, serif;\n    --sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;\n    --mono: 'JetBrains Mono', ui-monospace, Menlo, monospace;\n    --measure: 660px;   /* text column */\n    --note: 250px;      /* margin column */\n    --gap: 48px;        /* between text and margin */\n    --outline: 230px;   /* left outline */\n  }\n  * { box-sizing: border-box; }\n  html { scroll-behavior: smooth; }\n  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { transition: none !important; } }\n  :host { margin: 0; background: var(--bg); color: var(--text); font-family: var(--serif); font-optical-sizing: auto; -webkit-font-smoothing: antialiased; }\n  a { color: var(--accent); text-decoration: none; }\n  a:hover { text-decoration: underline; }\n  button { font: inherit; color: inherit; }\n  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }\n\n  /* ---------- Top bar ---------- */\n  .progress { position: fixed; top: 0; left: 0; height: 3px; width: 0; background: var(--accent); z-index: 30; }\n  .topbar { border-bottom: 1px solid var(--line); font-family: var(--sans); }\n  .topbar .in { max-width: 1360px; margin: 0 auto; padding: 0 24px; height: 60px; display: flex; align-items: center; gap: 28px; }\n  .brand { font-weight: 600; font-size: 17px; color: var(--ink); letter-spacing: -.01em; }\n  .brand span { color: var(--accent); }\n  .topnav { display: flex; gap: 22px; font-size: 14px; }\n  .topnav a { color: var(--muted); }\n  .topnav a[aria-current] { color: var(--ink); font-weight: 500; }\n  .tools { margin-left: auto; display: flex; gap: 8px; align-items: center; }\n  .search { width: 200px; height: 36px; border: 1px solid var(--line); border-radius: 8px; padding: 0 12px; font: 14px var(--sans); background: transparent; }\n  .tbtn { height: 36px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: transparent; font-size: 13.5px; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }\n  .tbtn:hover { color: var(--ink); border-color: var(--faint); }\n  .tbtn[aria-pressed=\"true\"] { color: var(--accent); border-color: var(--accent); }\n  .tbtn svg { width: 15px; height: 15px; }\n\n  /* ---------- Page grid ---------- */\n  .wrap { max-width: 1360px; margin: 0 auto; padding: 0 24px 96px; display: grid; grid-template-columns: var(--outline) minmax(0, 1fr); gap: 40px; }\n  main { min-width: 0; }\n  .content { max-width: var(--measure); margin-right: calc(var(--note) + var(--gap)); }\n  .span { margin-right: calc(-1 * (var(--note) + var(--gap))); clear: both; }\n  .split { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); align-items: start; }\n\n  /* ---------- Left outline ---------- */\n  .rail { display: none; }\n  .outline { position: sticky; top: 0; align-self: start; max-height: 100vh; overflow-y: auto; padding: 32px 0 40px; font-family: var(--sans); }\n  .outline-head { display: none; }\n  .outline summary { list-style: none; cursor: pointer; }\n  .outline summary::-webkit-details-marker { display: none; }\n  .prog { font-size: 12px; color: var(--faint); margin-bottom: 16px; }\n  .prog .bar { height: 4px; border-radius: 2px; background: var(--line); margin-top: 7px; overflow: hidden; }\n  .prog .bar i { display: block; height: 100%; background: var(--accent); }\n  .unit { margin-bottom: 6px; }\n  .unit > summary { display: flex; gap: 8px; align-items: baseline; padding: 6px 0; font-size: 13px; font-weight: 600; color: var(--ink); }\n  .unit > summary .n { font: 500 11px var(--mono); color: var(--faint); min-width: 20px; }\n  .unit > summary::after { content: '+'; margin-left: auto; color: var(--faint); font-weight: 400; }\n  .unit[open] > summary::after { content: '\u2013'; }\n  .lessons { list-style: none; margin: 2px 0 10px 9px; padding: 0; border-left: 1px solid var(--line); }\n  .lessons a { display: flex; gap: 8px; align-items: baseline; margin-left: -1px; padding: 5px 0 5px 14px; font-size: 13.5px; line-height: 1.45; color: var(--muted); border-left: 2px solid transparent; }\n  .lessons a:hover { color: var(--ink); text-decoration: none; }\n  .lessons > li > a.done::before { content: '\u2713'; color: var(--faint); font-size: 11px; }\n  .lessons a[aria-current=\"page\"] { color: var(--ink); font-weight: 600; border-left-color: var(--accent); }\n  .onpage { list-style: none; margin: 4px 0 6px; padding: 0 0 0 14px; }\n  .onpage a { display: block; padding: 3px 0 3px 12px; font-size: 13px; color: var(--faint); border-left: 1px solid var(--line); }\n  .onpage a.active { color: var(--accent); border-left-color: var(--accent); }\n  .outline-btn { display: none; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); color: var(--muted); cursor: pointer; }\n  .outline-btn:hover { color: var(--ink); border-color: var(--faint); }\n  .outline-btn svg { width: 18px; height: 18px; }\n  .backdrop { display: none; }\n\n  /* ---------- Lesson header (spans text + margin) ---------- */\n  .crumbs { font: 13px var(--sans); color: var(--faint); padding-top: 36px; display: flex; flex-wrap: wrap; gap: 6px; }\n  .crumbs a { color: var(--faint); }\n  .kicker { font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--faint); margin-top: 32px; }\n  h1 { margin: 10px 0 0; font-size: 52px; line-height: 1.1; font-weight: 700; color: var(--ink); letter-spacing: -.02em; text-wrap: balance; max-width: 880px; }\n  .lede { margin: 18px 0 0; font-size: 22px; line-height: 1.5; font-style: italic; color: var(--muted); max-width: 760px; }\n  .facts { margin: 22px 0 0; display: flex; flex-wrap: wrap; gap: 8px 22px; font: 13.5px var(--sans); color: var(--faint); }\n  .facts b { color: var(--ink); font-weight: 500; }\n  .head-split { margin-top: 32px; }\n  .head-split .box { margin: 0; }\n\n  /* ---------- Text ---------- */\n  h2 { clear: both; font-size: 30px; line-height: 1.25; letter-spacing: -.01em; color: var(--ink); margin: 52px 0 16px; scroll-margin-top: 24px; }\n  h2 .num { font: 500 14px var(--mono); color: var(--faint); display: block; margin-bottom: 6px; letter-spacing: .04em; }\n  p { margin: 0 0 20px; font-size: 19px; line-height: 1.65; }\n  sup.ref { font: 500 11px var(--sans); color: var(--accent); margin-left: 1px; }\n  dfn { font-style: normal; font-weight: 600; color: var(--ink); }\n  [data-link] { transition: background-color .15s, box-shadow .15s; border-radius: 3px; }\n  .anchor { border-bottom: 1px dotted var(--faint); }\n  .anchor.hl { background: var(--accent-soft); border-bottom-color: var(--accent); }\n  .margin .hl { background: var(--accent-soft); box-shadow: 0 0 0 6px var(--accent-soft); }\n  .gloss { border-bottom: 1px dashed var(--accent); cursor: help; position: relative; outline: none; }\n  .gloss::after { content: attr(data-def); position: absolute; left: 0; bottom: calc(100% + 8px); width: 260px; padding: 10px 12px; background: var(--ink); color: #F1F2F3; font: 13px/1.5 var(--sans); border-radius: 8px; opacity: 0; visibility: hidden; transform: translateY(4px); transition: opacity .15s, transform .15s; z-index: 5; pointer-events: none; }\n  .gloss:hover::after, .gloss:focus::after { opacity: 1; visibility: visible; transform: none; }\n  .recap { clear: both; margin: 4px 0 0; padding: 12px 0 0; border-top: 1px solid var(--line); font: italic 17px/1.55 var(--serif); color: var(--ink); }\n  .recap b { display: block; font: 600 11px var(--sans); font-style: normal; letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 4px; }\n\n  /* ---------- Margin: floats into the right column ---------- */\n  .margin { float: right; clear: right; width: var(--note); margin-right: calc(-1 * (var(--note) + var(--gap))); padding-top: 4px; }\n  .note, .m { font: 13.5px/1.6 var(--sans); color: var(--muted); margin-bottom: 18px; }\n  .note { border-top: 1px solid var(--line); padding-top: 10px; }\n  .note .mk { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; border-radius: 9px; background: var(--accent-soft); color: var(--accent); font: 500 11px var(--sans); margin-right: 6px; }\n  .m-lbl, .note .lbl { display: block; font: 600 11px var(--sans); letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; }\n  .m summary { list-style: none; cursor: pointer; }\n  .m summary::-webkit-details-marker { display: none; }\n  .card { border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; }\n  .m .act { display: inline-block; margin-top: 6px; color: var(--accent); font-size: 12.5px; }\n\n  .m-branch { position: relative; }\n  .m-branch::before { content: ''; position: absolute; left: calc(-1 * var(--gap)); top: 21px; width: calc(var(--gap) - 1px); border-top: 1px dashed var(--accent); }\n  .m-branch::after { content: ''; position: absolute; left: calc(-1 * var(--gap) - 4px); top: 18px; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }\n  .m-branch .t { display: block; font-weight: 600; color: var(--ink); }\n  .m-branch > summary .act::after, .m-deeper > summary .act::after { content: 'Open \u2193'; }\n  .m-branch[open] > summary .act::after, .m-deeper[open] > summary .act::after { content: 'Close \u2191'; }\n  .m-branch .:host { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--line); }\n  .m-deeper { margin-top: 10px; padding-left: 12px; border-left: 1px dashed var(--accent); }\n  .m-deeper .:host { border-top: 0; padding-top: 0; margin-top: 6px; }\n  .level { font: 500 10.5px var(--mono); color: var(--faint); margin-left: 6px; letter-spacing: 0; text-transform: none; }\n  .m-deeper .level { display: block; margin: 0 0 2px; }\n\n  .pin-row { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); }\n  .pin-row > .side { align-self: stretch; }\n  .m-pin { position: sticky; top: 24px; }\n  .m-pin .eq { font-size: 16px; color: var(--ink); text-align: center; padding: 6px 0; overflow-x: auto; }\n  .m-pin dl { margin: 8px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 3px 10px; font-size: 12.5px; }\n  .m-pin dt { font-family: var(--mono); color: var(--ink); }\n  .m-pin dd { margin: 0; }\n\n  .m-slider label { display: flex; justify-content: space-between; font-size: 13px; color: var(--ink); font-weight: 500; }\n  .m-slider output { font: 500 13px var(--mono); color: var(--accent); }\n  .m-slider input[type=range] { width: 100%; accent-color: var(--accent); margin: 8px 0 6px; }\n  .m-slider svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 4px auto 0; }\n  .m-slider .read { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; font-size: 12.5px; margin-top: 6px; }\n  .m-slider .read b { font: 500 12.5px var(--mono); color: var(--ink); text-align: right; }\n  .m-slider .demo { display: block; margin-top: 8px; font-size: 11.5px; color: var(--faint); }\n  .live { font-family: var(--mono); font-size: .9em; color: var(--accent); background: var(--accent-soft); padding: 0 4px; border-radius: 4px; }\n\n  .m-views .tabs { display: flex; gap: 4px; margin-bottom: 8px; }\n  .m-views [role=tab] { flex: 1; padding: 6px 8px; border: 1px solid var(--line); border-radius: 6px; background: transparent; font-size: 12.5px; color: var(--muted); cursor: pointer; }\n  .m-views [role=tab][aria-selected=true] { color: var(--accent); border-color: var(--accent); background: var(--accent-soft); }\n\n  .m-question, .m-number { border-top: 1px solid var(--line); padding-top: 10px; }\n  .m-question p { font: 500 14.5px/1.55 var(--sans); color: var(--ink); margin: 0 0 4px; }\n  .m-myth .claim { color: var(--ink); font-weight: 500; }\n  .m-myth .:host { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--line); }\n  .m-figure { margin: 0 0 18px; }\n  .m-figure .slot { aspect-ratio: 4 / 3; border: 1px dashed #C4C8CD; border-radius: 8px; display: grid; place-items: center; padding: 10px; text-align: center; font-size: 12.5px; color: var(--faint); }\n  .m-figure figcaption { margin-top: 8px; font-size: 12.5px; }\n  .m-number .big { display: block; font: 700 34px/1.1 var(--serif); color: var(--ink); margin: 2px 0 6px; }\n  .m-number .src { display: block; margin-top: 6px; font-size: 12px; color: var(--faint); }\n  .m-link { display: block; color: var(--ink); }\n  .m-link:hover { border-color: var(--accent); text-decoration: none; }\n  .m-link small, .m-connect small { display: block; font-size: 11.5px; color: var(--faint); }\n  .m-link b::after { content: ' \u2192'; color: var(--accent); }\n  .m-link b, .m-connect b { font-weight: 500; }\n  .m-connect { margin: 0; }\n  .m-connect a { display: block; padding: 6px 0; color: var(--ink); }\n  .m-connect a + a { border-top: 1px solid var(--line); }\n  .m-connect a:hover { color: var(--accent); text-decoration: none; }\n\n  /* ---------- Text-column blocks ---------- */\n  .box { border-radius: 10px; padding: 20px 24px; margin: 8px 0 24px; font-family: var(--sans); background: var(--panel); }\n  .box > .lbl { font: 600 12px var(--sans); letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }\n  .box p, .box li { font: 15.5px/1.65 var(--sans); }\n  .box p:last-child { margin-bottom: 0; }\n  .outlined { background: transparent; border: 1px solid var(--line); }\n  .box ol, .box ul { margin: 0; padding-left: 20px; }\n  .box li { margin: 4px 0; }\n  .definition { background: transparent; border-radius: 0; border-left: 2px solid var(--accent); padding: 4px 0 4px 22px; }\n  .definition .term-name { font: 700 20px var(--serif); color: var(--ink); margin-bottom: 6px; }\n  .steps { counter-reset: s; list-style: none; padding: 0 !important; }\n  .steps li { counter-increment: s; position: relative; padding-left: 38px; margin: 12px 0; }\n  .steps li::before { content: counter(s); position: absolute; left: 0; top: 0; width: 24px; height: 24px; border-radius: 12px; background: #fff; border: 1px solid var(--line); color: var(--ink); font: 500 12px/22px var(--sans); text-align: center; }\n  .answer { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line); font-weight: 600; color: var(--ink); }\n  .equation { margin: 8px 0 24px; padding: 14px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 16px; font-size: 20px; }\n  .equation .eqn { flex: 1; text-align: center; min-width: 0; overflow-x: auto; }\n  .equation .tag { font: 13px var(--sans); color: var(--faint); }\n  figure.wide { margin-top: 8px; margin-bottom: 28px; margin-left: 0; }\n  .chart-slot { aspect-ratio: 21 / 9; border: 1px dashed #C4C8CD; border-radius: 10px; display: grid; place-items: center; font: 14px var(--sans); color: var(--faint); }\n  .wide figcaption { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); }\n  figcaption { font: 13.5px/1.6 var(--sans); color: var(--muted); margin-top: 10px; }\n  figcaption b { color: var(--ink); font-weight: 600; }\n  .check fieldset { border: 0; padding: 0; margin: 0 0 14px; }\n  .check legend { font: 500 16px/1.6 var(--sans); color: var(--ink); margin-bottom: 10px; padding: 0; }\n  .check label { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; margin: 6px 0; background: #fff; border: 1px solid var(--line); border-radius: 8px; font-size: 15px; cursor: pointer; }\n  .check label:hover { border-color: var(--accent); }\n  .check details summary { cursor: pointer; font: 600 14px var(--sans); color: var(--accent); }\n  .check details p { margin-top: 10px; }\n\n  .pager { clear: both; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-family: var(--sans); }\n  .pager a { display: block; padding: 16px 18px; border: 1px solid var(--line); border-radius: 10px; color: var(--ink); }\n  .pager a:hover { border-color: var(--accent); text-decoration: none; }\n  .pager small { display: block; font-size: 12px; color: var(--faint); margin-bottom: 4px; }\n  .pager .next { text-align: right; }\n\n  /* ---------- Focus mode: text only ---------- */\n  .focus .wrap { grid-template-columns: minmax(0, 1fr); }\n  .focus .outline, .focus .rail, .focus .margin, .focus .side, .focus .split > :last-child, .focus .topnav, .focus .search, .focus .outline-btn { display: none !important; }\n  .focus .content { margin: 0 auto; }\n  .focus .span { margin-right: 0; }\n  .focus .split, .focus .pin-row, .focus .wide figcaption { grid-template-columns: minmax(0, 1fr); }\n\n  /* ---------- Drawer (used below 1300px) ---------- */\n  @media (max-width: 1299px) {\n    .wrap { grid-template-columns: 44px minmax(0, 1fr); gap: 32px; }\n    .rail { display: block; }\n    .rail .outline-btn { display: inline-flex; position: sticky; top: 24px; margin-top: 36px; }\n    .outline { position: fixed; z-index: 40; left: 0; top: 0; height: 100vh; height: 100dvh; width: 300px; max-height: none; padding: 20px 24px 40px; background: var(--bg); border-right: 1px solid var(--line); box-shadow: 0 10px 40px rgba(20,23,26,.12); transform: translateX(-105%); transition: transform .25s ease; visibility: hidden; }\n    .outline.open { transform: none; visibility: visible; }\n    .outline-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; font-weight: 600; font-size: 14px; color: var(--ink); }\n    .outline-head .outline-btn { display: inline-flex; width: 36px; height: 36px; }\n    .backdrop.show { display: block; position: fixed; inset: 0; z-index: 35; background: rgba(20,23,26,.25); }\n  }\n  /* Margin items drop below their paragraph */\n  @media (max-width: 1099px) {\n    .content { margin-right: 0; }\n    .span { margin-right: 0; }\n    .row { display: flex; flex-direction: column; }\n    .row > .margin { order: 2; float: none; width: auto; margin: 0 0 8px; }\n    .split, .pin-row, .wide figcaption { grid-template-columns: minmax(0, 1fr); }\n    .split > :last-child { margin-top: 16px; }\n    .m-branch::before, .m-branch::after { display: none; }\n    .m-pin { position: static; }\n    .gloss::after { width: 220px; }\n    .chart-slot { aspect-ratio: 16 / 10; }\n  }\n  /* Phone */\n  @media (max-width: 859px) {\n    .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; }\n    .topnav, .search { display: none; }\n    .tbtn .tl { display: none; }\n    .rail .outline-btn { position: fixed; top: auto; bottom: 20px; right: 20px; margin: 0; z-index: 20; width: 52px; height: 52px; border-radius: 26px; box-shadow: 0 4px 16px rgba(20,23,26,.15); color: var(--ink); }\n    .outline { width: min(320px, 86vw); }\n    h1 { font-size: 36px; }\n    .lede { font-size: 19px; }\n    .pager { grid-template-columns: 1fr; }\n  }\n\n  /* ---------- Print: clean handout ---------- */\n  @media print {\n    @page { margin: 18mm 16mm; }\n    :host { background: #fff; }\n    .progress, .topbar, .outline, .rail, .backdrop, .crumbs, .pager, .m-slider input, .tabs, .m .act { display: none !important; }\n    .wrap { display: block; padding: 0; max-width: none; }\n    .content { max-width: none; margin: 0; }\n    .span { margin: 0; }\n    .row { display: flex; flex-direction: column; }\n    .row > .margin, .side { order: 2; float: none; width: auto; margin: -6pt 0 14pt; padding: 6pt 0 0 12pt; border-left: 1.5pt solid #C4C8CD; }\n    .split, .pin-row, .wide figcaption { display: block; }\n    .note, .m { font-size: 9pt; margin-bottom: 6pt; border: 0 !important; padding: 0 !important; }\n    .m-branch::before, .m-branch::after, .gloss::after { display: none; }\n    .m-pin { position: static; }\n    .m-views [role=tabpanel] { display: block !important; }\n    .m-views [role=tabpanel]::before { content: attr(data-name) ': '; font-weight: 600; color: var(--ink); }\n    p { font-size: 11pt; line-height: 1.55; orphans: 3; widows: 3; }\n    h1 { font-size: 24pt; } h2 { font-size: 16pt; margin-top: 18pt; break-after: avoid; }\n    .box, figure, .equation { break-inside: avoid; }\n    .chart-slot { aspect-ratio: 16 / 7; }\n    a { color: var(--ink); }\n  }\n:host {\n  display: block;\n  width: 100%;\n  font-size: 16px;\n  text-align: left;\n  line-height: 1.5;\n  color-scheme: light;\n  --serif: \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif;\n  --sans: Inter, \"Source Sans 3 Variable\", system-ui, sans-serif;\n  --mono: \"JetBrains Mono\", \"JetBrains Mono Variable\", monospace;\n}\n.reader,\n.workspace,\n.text,\n.tools {\n  min-width: 0;\n}\n.tools {\n  position: relative;\n}\n.results {\n  position: absolute;\n  top: 42px;\n  right: 0;\n  padding: 12px;\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  z-index: 60;\n  width: min(360px, 86vw);\n  font: 14px/1.45 var(--sans);\n  max-height: 60vh;\n  overflow: auto;\n}\n.results a {\n  display: block;\n  padding: 7px 4px;\n}\n.workspace {\n  display: grid;\n  grid-template-columns: minmax(0, var(--measure)) var(--note);\n  gap: var(--gap);\n  max-width: 958px;\n  align-items: start;\n}\n#notes {\n  padding-top: 14px;\n}\n#notes code {\n  font: 13px var(--mono);\n  overflow-wrap: anywhere;\n}\n#notes .m-pin {\n  position: static;\n}\n#notes:has(.m-pin) {\n  position: sticky;\n  top: 8px;\n}\n#notes .m-views [role=\"tabpanel\"] {\n  overflow-wrap: anywhere;\n}\n.facts {\n  padding-bottom: 16px;\n}\n.head-split {\n  margin-top: 6px;\n}\n.pager {\n  max-width: 958px;\n}\n.pager small,\n.pager b {\n  display: block;\n}\n.pager small {\n  font: 13px var(--sans);\n  margin-bottom: 5px;\n}\n.pager b {\n  font: 600 17px var(--serif);\n}\n.focus .workspace {\n  display: block;\n  max-width: 660px;\n  margin: auto;\n}\n.focus #notes,\n.focus .pager {\n  display: none;\n}\n.workspace.wide {\n  display: block;\n}\n.wide #notes {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(215px, 100%), 1fr));\n  gap: 16px;\n  align-items: start;\n}\n.wide .m-branch:before,\n.wide .m-branch:after {\n  display: none;\n}\n#library {\n  overflow-wrap: anywhere;\n}\n:host(.ec-story) .onpage {\n  display: none;\n}\n@media (max-width: 1099px) {\n  .workspace {\n    display: block;\n  }\n  .reader {\n    max-width: 100%;\n  }\n  #notes {\n    position: static !important;\n  }\n  .wide #notes {\n    display: block;\n  }\n}\n@media (max-width: 859px) {\n  .topbar .in {\n    padding: 0 16px;\n    gap: 8px;\n  }\n  .wrap {\n    padding: 0 18px 84px;\n  }\n  .tools {\n    gap: 5px;\n  }\n  .tbtn {\n    padding: 0 9px;\n  }\n  .facts {\n    flex-wrap: wrap;\n  }\n  .kicker {\n    margin-top: 20px;\n  }\n  .crumbs {\n    padding-top: 20px;\n  }\n  .head-split {\n    margin: 14px 0;\n  }\n  .split .box {\n    margin: 0;\n  }\n  .head-split .m-connect {\n    margin-bottom: 4px;\n  }\n  .search {\n    display: block;\n    width: 120px;\n  }\n  .book:not(.focus) .tools input {\n    max-width: 36vw;\n  }\n  h1 {\n    overflow-wrap: anywhere;\n    font-size: clamp(30px, 7vw, 36px);\n  }\n}\n@media (max-width: 430px) {\n  .topbar .in {\n    padding: 0 12px;\n  }\n  .tools input.search {\n    width: 100px;\n  }\n  .outline-btn {\n    min-width: 36px;\n  }\n}\n@media print {\n  .workspace,\n  .wide #notes {\n    display: block;\n  }\n  .wrap {\n    display: block;\n  }\n  #notes {\n    position: static !important;\n  }\n  .outline,\n  .rail,\n  .progress,\n  .topbar,\n  .pager {\n    display: none !important;\n  }\n}\n@media (max-width: 859px) {\n  :host(.ec-landing) .head-split {\n    display: none;\n  }\n  :host(.ec-landing) .facts {\n    margin-top: 10px;\n  }\n}\n:host(.ec-simulator) .onpage {\n  display: none;\n}\n@media (max-width: 859px) {\n  .topbar .in {\n    gap: 4px;\n  }\n  .search {\n    font-size: 13px;\n  }\n  .tools {\n    gap: 6px;\n  }\n}\n@media screen {\n  :host-context([data-md-color-scheme=\"slate\"]) {\n    --accent: #8adbc6;\n    --accent-soft: #1b2b29;\n    --ink: #f1f6f4;\n    --text: #f1f6f4;\n    --faint: #b2c5be;\n    --muted: #bdd0ca;\n    --line: #405451;\n    --bg: #12201f;\n    --panel: #1b2b29;\n    color-scheme: dark;\n  }\n  :host-context([data-md-color-scheme=\"slate\"]) .results {\n    background: #12201f;\n  }\n}\n" +
      '</style><div class="book"><div class="progress"></div>' +
      "<header class=\"topbar\">\n  <div class=\"in\">\n    <a class=\"brand\" href=\"./\">econ<span>101</span></a>\n    <nav class=\"topnav\" aria-label=\"Site\"></nav>\n    <div class=\"tools\">\n      <label class=\"sr-only\" for=\"q\">Search</label>\n      <input class=\"search\" id=\"q\" type=\"search\" placeholder=\"Search\">\n      <button class=\"tbtn\" id=\"focusBtn\" aria-label=\"Focus mode\" type=\"button\" aria-pressed=\"false\" title=\"Focus mode: text only\">\n        <svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3\"/></svg><span class=\"tl\">Focus</span>\n      </button>\n      <button class=\"tbtn\" id=\"printBtn\" aria-label=\"Print\" type=\"button\" title=\"Print or save as PDF\">\n        <svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z\"/></svg><span class=\"tl\">Print</span>\n      </button>\n    </div>\n  </div>\n</header>\n\n<div class=\"wrap\">\n\n  <!-- Rail: shown below 1300px; holds the button that opens the outline -->\n  <div class=\"rail\">\n    <button class=\"outline-btn\" type=\"button\" data-open-outline aria-controls=\"outline\" aria-expanded=\"false\" aria-label=\"Open course outline\">\n      <svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><path d=\"M3 5h14M3 10h14M3 15h9\"/></svg>\n    </button>\n  </div>\n\n  <!-- ============ Left: course outline (a drawer below 1300px) ============ -->\n  <aside class=\"outline\" id=\"outline\" aria-label=\"Course outline\">\n    <div class=\"outline-head\">Course outline\n      <button class=\"outline-btn\" type=\"button\" data-close-outline aria-label=\"Close course outline\">\n        <svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><path d=\"M5 5l10 10M15 5L5 15\"/></svg>\n      </button>\n    </div>\n<div id=\"library\"></div></aside><div class=\"backdrop\" data-close-outline></div><div class=\"reader\"><div class=\"content\"><header class=\"span\" id=\"opening\"></header></div><div class=\"workspace\"><div class=\"text\"><slot></slot></div><aside id=\"notes\" aria-label=\"Reading notes\"></aside></div><div class=\"pager\" id=\"next\"></div></div></div>" +
      "</div>";
    const target = first(".ec-cover h1,main h1,article h1,h1");
    const landing = home && key !== "hub";
    const title = sim
      ? "GitHub practice simulator"
      : landing
        ? names[key]
        : clean(target?.innerText || document.title.split(" | ")[0]);
    const main = first("main") || document.body;
    const headings = sim
      ? []
      : all("main h2,main .step-head h3,article h2")
          .filter(
            (h) =>
              h.offsetHeight &&
              !h.closest(
                "section#you-will-learn,#preview,.md-sidebar,.sidebar,.modal,.ec-sheet,nav",
              ) &&
              clean(h.innerText),
          )
          .slice(0, 50);

    const item = (p, t) => '<a href ="' + esc(loc(p)) + '">' + esc(t) + "</a>";
    const summary = {
      hub: [
        "Follow one question from your first AI conversation to a finished paper. No programming experience required.",
        "Draft a research plan and check what AI suggests.",
        "Read a note, a code change and a figure.",
      ],
      ai: [
        "What can an assistant do for your project, and what do you need to verify?",
        "Ask for a plan before sharing data.",
        "Separate a suggestion from a result.",
      ],
      github: [
        "Your coauthor sees a different draft. How do you find out which changes were saved and shared?",
        "Compare a local file with a saved version.",
        "Check which edits reached GitHub.",
      ],
      markdown: [
        "How do a few plain-text marks turn a research question into a structured note?",
        "Read a heading and a list in plain text.",
        "Preview your note and save a copy.",
      ],
      python: [
        "Which countries are behind the dots in a scatterplot? Read the code and check the sample.",
        "Identify the year selected by a filter.",
        "Compare the output with the original research question.",
      ],
      latex: [
        "How does a plain-text source file become a typeset paper?",
        "Recognize the title and author commands.",
        "Compile a document and compare it with the source.",
      ],
    }[key];
    const ordered = {
      hub: [
        "index.html",
        "start/",
        "conversation/",
        "read/",
        "guides/",
        "workflows/",
        "reference/",
        "glossary/",
        "search/",
        "about/",
      ],
      ai: [
        "index.html",
        "00_Start_Here/index",
        "00_Start_Here/First_Conversation",
        "00_Start_Here/What_",
        "00_Start_Here/Ground",
        "00_Start_Here/Check",
        "00_Start_Here/First_Task",
      ],
      markdown: [
        "index.html",
        "start-here/first-note",
        "start-here/practice",
        "start-here/save",
        "start-here/organize",
        "start-here/instructions",
        "start-here/troubleshooting",
        "start-here/exercises",
        "handbooks/",
        "deep/",
      ],
      latex: [
        "index.html",
        "first-document/",
        "write-a-paragraph/",
        "read-an-equation/",
        "read-a-table/",
        "insert-a-figure/",
        "cite-a-paper/",
        "review-your-paper/",
        "go-deeper/",
        "cheatsheet/",
        "templates/",
        "resources/",
      ],
      python: [
        "index.html",
        "lessons/index",
        "lessons/",
        "projects/index",
        "projects/",
        "reference/index",
        "reference/",
      ],
      github: ["index.html", "course.html", "help.html"],
    }[key];
    const rank = (p) => {
      const i = ordered.findIndex((x) => p.startsWith(x));
      return i < 0 ? 100 : i;
    };
    const pages = group.slice().sort((a, b) => rank(a[0]) - rank(b[0]));
    const pos = pages.findIndex(([p]) => p === path);
    const buckets = new Map();
    for (const [p, t] of pages) {
      let label =
        key === "hub"
          ? "Explore Econ101"
          : key === "github"
            ? "GitHub for research"
            : p === "index.html"
              ? "Getting started"
              : p.split("/")[0].replace(/^\d+_/, "").replace(/[-_]/g, " ");
      if (key === "latex")
        label =
          rank(p) < 8
            ? "Getting started"
            : p.startsWith("about/")
              ? "About"
              : "Go deeper";
      if (
        (key === "markdown" && p.startsWith("start-here")) ||
        label === "Start Here"
      )
        label = "Getting started";
      if (key === "python" && p.startsWith("lessons/"))
        label =
          p.split("/").length > 2
            ? p
                .split("/")[1]
                .replace(/^\d+-/, "")
                .replace("viz", "Visualization")
            : "Getting started";
      if (label.endsWith(".html")) label = "About";
      label = label[0].toUpperCase() + label.slice(1);
      if (!buckets.has(label)) buckets.set(label, []);
      buckets
        .get(label)
        .push([
          p,
          p === "index.html"
            ? "Overview"
            : p === "course.html"
              ? "Practice simulator"
              : t,
        ]);
    }
    const menu = integrated
      ? [
          ["/guides/", "Guides"],
          ["/glossary/", "Glossary"],
          ["/workflows/", "Workflows"],
          ["/about/", "About"],
        ]
      : pages
          .slice(0, 3)
          .map(([p, t], i) => [
            loc(p),
            i === 0
              ? "Overview"
              : i === 1
                ? "Start here"
                : key === "github"
                  ? "Help"
                  : "Next lesson",
          ]);
    $(".brand").href = site("");
    $(".topnav").innerHTML = menu
      .map(([url, name]) => '<a href ="' + esc(url) + '">' + name + "</a>")
      .join("");
    if (!sim)
      headings.forEach((h, i) => {
        if (h.tagName === "H2" && !story) {
          h.classList.add("ec-numbered");
          h.dataset.section = String(i + 1).padStart(2, "0");
        }
      });
    const sections = headings.map((h, i) => {
      const dest = h.closest(".step[id]") || h;
      if (!dest.id) dest.id = "econ-section-" + i;
      return [dest, clean(h.innerText).slice(0, 90)];
    });
    const onpage =
      '<ul class="onpage">' +
      sections
        .map(
          ([el, label], i) =>
            '<li><a data-idx="' +
            i +
            '" href ="#' +
            esc(encodeURIComponent(el.id)) +
            '">' +
            esc(label) +
            "</a></li>",
        )
        .join("") +
      "</ul>";
    const units = [...buckets]
      .map(
        ([unit, entries], i) =>
          '<details class="unit" ' +
          (entries.some(([p]) => p === path) ? "open" : "") +
          '><summary><span class="n">' +
          String(i + 1).padStart(2, "0") +
          "</span>" +
          esc(unit) +
          '</summary><ul class="lessons">' +
          entries
            .map(
              ([p, t]) =>
                "<li>" +
                (p === path
                  ? '<a aria-current="page" href ="' +
                    esc(loc(p)) +
                    '">' +
                    esc(t) +
                    "</a>" +
                    onpage
                  : item(p, t)) +
                "</li>",
            )
            .join("") +
          "</ul></details>",
      )
      .join("");
    const switcher = integrated
      ? '<details class="unit" ' +
        (key === "hub" ? "open" : "") +
        '><summary>All five guides</summary><ul class="lessons">' +
        Object.keys(names)
          .slice(1)
          .map((k) => '<li><a href ="/' + k + '/">' + names[k] + "</a></li>")
          .join("") +
        "</ul></details>"
      : "";
    $("#library").innerHTML =
      '<div class="prog">' +
      esc(names[key]) +
      " · " +
      pages.length +
      ' pages<div class="bar"><i></i></div></div>' +
      switcher +
      units;
    const prev = pages[pos - 1],
      next = pages[pos + 1];
    function connections() {
      return [prev, next]
        .map((entry, i) =>
          entry
            ? '<a href ="' +
              esc(loc(entry[0])) +
              '"><small>' +
              (i ? "Continue →" : "Previous ←") +
              "</small><b>" +
              esc(key === "github" && entry[0] === "course.html" ? "Practice simulator" : entry[1]) +
              "</b></a>"
            : "",
        )
        .join("");
    }
    const firstP = target?.nextElementSibling;
    const leads = {
      "read/index.html":
        "What changes when you replace 2007 with 2002 in a Python filter?",
      "conversation/index.html":
        "How do you ask for a useful analysis plan before you have any data?",
      "start/index.html":
        "Follow one question from your first prompt to a figure in your paper.",
      "workflows/index.html":
        "Choose a task and follow it across two research tools.",
      "guides/index.html":
        "Start with a tool you need today, or follow one project through all five guides.",
      "reference/index.html":
        "Find a command, work out what a file contains or look up a common error.",
      "glossary/index.html":
        "Look up the technical words you encounter in a research project.",
      "about/index.html":
        "A guide for researchers starting with AI, code and academic writing.",
      "search/index.html":
        "Find a topic across the five guides and their worked examples.",
      "start-here/practice/index.html":
        "Which marks create headings, lists and emphasis? Try changing one line of a reading note.",
      "insert-a-figure/index.html":
        "How do you get a figure from your analysis into a paper with the right caption?",
      "lessons/02-data/02-selecting.html":
        "Two samples can have the same number of rows. How do you check which year you selected?",
      "help.html":
        "Look up a GitHub Desktop task or find your way back after a mistake.",
    };
    const goalList = first("section#you-will-learn ul");
    const canLift =
      firstP?.matches("p") &&
      !firstP.children.length &&
      firstP.innerText.length > 38 &&
      firstP.innerText.length < 220 &&
      !firstP.className;
    const intro = home
      ? summary[0]
      : sim
        ? "Try a change in a fictional project without touching your own files."
        : leads[path] ||
          (key === "ai" ? first("meta[name=description]")?.content : null) ||
          (canLift ? clean(firstP.innerText) : null) ||
          (goalList
            ? "Learn to " +
              clean(goalList.innerText.split("\n")[0]).replace(/^./, (c) =>
                c.toLowerCase(),
              )
            : null);
    const goals = first("section#you-will-learn");
    const objectives = goals
      ? all("li", goals)
          .slice(0, 4)
          .map((li) => clean(li.innerText))
      : [];
    const overview = home
      ? summary.slice(1)
      : objectives.length
        ? objectives
        : sections
            .map((s) => s[1])
            .filter((s) => !/^Contents|^On this page|^You will learn/i.test(s))
            .slice(0, 3);
    const minutes = Math.max(
      1,
      Math.round(main.innerText.trim().split(/\s+/).length / 200),
    );
    const hasGoals = home || objectives.length;
    $("#opening").innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb"><a href ="' +
      esc(site("")) +
      '">Econ101</a> / ' +
      item("index.html", names[key]) +
      '</nav><div class="kicker">' +
      esc(names[key]) +
      " · " +
      (home
        ? "Overview"
        : pos >= 0
          ? "Page " + (pos + 1) + " of " + pages.length
          : "Guide") +
      "</div><h1>" +
      esc(title) +
      "</h1>" +
      (intro ? '<p class="lede">' + esc(intro) + "</p>" : "") +
      '<div class="facts"><span><b>' +
      (sim ? "15–20</b> min practice" : minutes + "</b> min read") +
      "</span><span>" +
      esc(
        home
          ? "Getting started"
          : [...buckets].find(([, list]) =>
              list.some(([p]) => p === path),
            )?.[0] || names[key],
      ) +
      "</span></div>" +
      (overview.length
        ? '<div class="split head-split"><div class="box outlined"><div class="lbl">' +
          (hasGoals ? "By the end you can" : "In this guide") +
          "</div><ol>" +
          overview.map((x) => "<li>" + esc(x) + "</li>").join("") +
          '</ol></div><nav class="m m-connect card"><span class="m-lbl">Connections</span>' +
          connections() +
          "</nav></div>"
        : "");
    $("#next").innerHTML = connections();
    const tip = {
      ai: [
        "Prompt",
        "The question or instructions you give an AI assistant.",
        "Ask for a plan.",
        "Tell the assistant what evidence it can use and which information is missing.",
        "A polished answer is verified.",
        "Open the source and check each claim.",
      ],
      github: [
        "Commit",
        "A named checkpoint of selected changes.",
        "Saved locally",
        "A commit records a version on your computer.",
        "Shared online",
        "Push publishes local commits to the remote repository.",
      ],
      markdown: [
        "Heading",
        "A line starting with a hash and a space introduces a section.",
        "Source",
        "# Research notes",
        "Preview",
        "Research notes",
      ],
      python: [
        "Filter",
        "A condition that selects the observations you want to keep.",
        "Code",
        'data[data["year"] == 2007]',
        "Meaning",
        "Keep only observations from 2007.",
      ],
      latex: [
        "Compile",
        "Turn a .tex source file into a typeset document.",
        "Source",
        "\\section{Results}",
        "PDF",
        "1  Results",
      ],
      hub: [
        "Replication",
        "Repeating an analysis to check whether you obtain the reported results.",
        "Research question",
        "Do people live longer in richer countries?",
        "Evidence",
        "Compare countries in one year. Describe the pattern without claiming causality.",
      ],
    }[key];
    const views =
      '<div class="m card m-views"><span class="m-lbl">Two views</span><div class="tabs" role="tablist">' +
      [2, 4]
        .map(
          (n, i) =>
            '<button role="tab" aria-selected="' +
            !i +
            '">' +
            esc(tip[n]) +
            "</button>",
        )
        .join("") +
      "</div>" +
      [3, 5]
        .map(
          (n, i) =>
            '<div role="tabpanel" data-name="' +
            esc(tip[n - 1]) +
            '" ' +
            (i ? "hidden" : "") +
            ">" +
            esc(tip[n]) +
            "</div>",
        )
        .join("") +
      "</div>";
    const special = [
      [
        /citation|cite-a-paper|literature.review/i,
        "Citation",
        "A reference to the source behind a specific claim. Check the author, title and original passage.",
      ],
      [
        /equation|regression|ols|fixed.effects/i,
        "Coefficient",
        "The number attached to a variable in a model. Check its units and which comparison it describes.",
      ],
      [
        /privacy|ground.rules|disclosure/i,
        "Permission",
        "Access to material does not automatically include permission to share it with an AI service.",
      ],
      [
        /missing/i,
        "Missing value",
        "An absent measurement. Treating it as zero can change your results.",
      ],
      [
        /figure|chart|plot|viz/i,
        "Caption",
        "A short description of a figure. Include the sample, time period, units and source.",
      ],
      [
        /merg|combin|join/i,
        "Key",
        "A column or group of columns that identifies records in a table. Check for duplicates before joining.",
      ],
      [
        /table/i,
        "Unit of observation",
        "What a single row represents, such as a country in one year.",
      ],
      [
        /folder|path|organize/i,
        "Relative path",
        "A file location described from a starting folder.",
      ],
      [
        /error|troubleshoot/i,
        "Minimal example",
        "The smallest piece of your work that still reproduces a problem.",
      ],
      [
        /notebook/i,
        "Cell",
        "One editable block in a notebook. A code cell can be run on its own.",
      ],
    ].find(([pattern]) => pattern.test(path));
    if (special) {
      tip[0] = special[1];
      tip[1] = special[2];
    }
    const note =
      '<div class="note term"><span class="lbl">Key term</span><b>' +
      tip[0] +
      "</b> · " +
      tip[1] +
      "</div>";
    const slider =
      '<div class="m card m-slider"><label>Sample year <output>2007</output></label><input type="range" min="2002" max="2007" step="5" value="2007" aria-label="Sample year"><code>year == <b>2007</b></code><span class="demo">Both years have 142 countries. Check the year as well as the count.</span></div>';
    const branch =
      '<details class="m m-branch card"><summary><span class="m-lbl">Go deeper</span><span class="t">What should I check?</span><span class="act"></span></summary><div class="body">' +
      {
        ai: "Compare each number and citation to the actual paper. Record the page or table.",
        github:
          "Compare the changed lines before you commit. Check the branch before sharing.",
        markdown:
          "Preview the saved .md file. Check headings, links and list indentation.",
        python:
          "Check units, missing values and the number of rows before and after a filter.",
        latex:
          "Compile after each small change and read the first error before fixing later ones.",
        hub: "Before using an AI edit, compare it to a saved version of your work.",
      }[key] +
      "</div></details>";
    $("#notes").innerHTML =
      note +
      (key === "ai"
        ? '<details class="m m-myth card"><summary><span class="m-lbl">Common misconception</span><b>' +
          tip[4] +
          '</b></summary><div class="body">' +
          tip[5] +
          "</div></details>"
        : views) +
      (key === "python" || key === "hub" ? slider : "") +
      branch;
    if (special) $(".m-views")?.remove();
    if (key === "latex" && path.includes("equation"))
      $("#notes").insertAdjacentHTML(
        "beforeend",
        '<div class="m card m-pin"><span class="m-lbl">Reading an equation</span><div class="eq">yᵢ = α + βxᵢ + εᵢ</div><dl><dt>α</dt><dd>Intercept</dd><dt>β</dt><dd>Slope</dd><dt>εᵢ</dt><dd>Error term</dd></dl></div>',
      );
    const lookup = $("#q");
    const results = document.createElement("div");
    results.className = "results";
    results.hidden = true;
    lookup.after(results);
    function find() {
      const q = lookup.value.trim().toLowerCase();
      results.hidden = !q;
      const library = Object.entries(catalog).flatMap(([k, arr]) =>
        arr.map(([p, t]) => [
          integrated
            ? "/" + (k === "hub" ? "" : k + "/") + p.replace(/index\.html$/, "")
            : loc(p),
          names[k] + " · " + t,
        ]),
      );
      const matches = library
        .concat(sections.map(([e, t]) => ["#" + encodeURIComponent(e.id), t]))
        .filter(([, t]) => t.toLowerCase().includes(q))
        .slice(0, 9);
      results.innerHTML =
        matches
          .map(([u, t]) => '<a href ="' + esc(u) + '">' + esc(t) + "</a>")
          .join("") || "No matching titles";
    }
    lookup.addEventListener("input", find);
    lookup.onkeydown = (e) => {
      if (e.key === "Enter") first("a", results)?.click();
      if (e.key === "Escape") results.hidden = true;
    };
    root.addEventListener("click", (e) => {
      if (e.target !== lookup) results.hidden = true;
    });
    document.addEventListener("click", (e) => {
      if (e.target !== host) results.hidden = true;
    });
    const outline = $(".outline"),
      opener = $("[data-open-outline]");
    function drawer(open) {
      outline.classList.toggle("open", open);
      $(".backdrop").classList.toggle("show", open);
      opener.setAttribute("aria-expanded", open);
      (open ? $(".outline-head button") : opener).focus({
        preventScroll: true,
      });
    }
    opener.onclick = () => drawer(true);
    $$("[data-close-outline]").forEach(
      (b) => (b.onclick = () => drawer(false)),
    );
    outline.onkeydown = (e) => {
      if (e.key === "Escape") drawer(false);
    };
    outline.onclick = (e) => {
      if (e.target.closest("a") && outline.classList.contains("open"))
        drawer(false);
    };
    $("#focusBtn").onclick = () => {
      const on = $(".book").classList.toggle("focus");
      $("#focusBtn").setAttribute("aria-pressed", on);
      host.toggleAttribute("focused", on);
    };
    $("#printBtn").onclick = () => window.print();
    let opened = [];
    addEventListener("beforeprint", () => {
      opened = [
        ...all("details:not([open])", host),
        ...$$("#notes details:not([open])"),
      ];
      opened.forEach((d) => (d.open = true));
    });
    addEventListener("afterprint", () =>
      opened.forEach((d) => (d.open = false)),
    );
    const tabs = $$("[role=tab]");
    tabs.forEach((t, i) => {
      t.onclick = () => {
        tabs.forEach((b, j) => b.setAttribute("aria-selected", i === j));
        $$("[role=tabpanel]").forEach((p, j) => (p.hidden = i !== j));
      };
      t.onkeydown = (e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          tabs[1 - i].focus();
          tabs[1 - i].click();
        }
      };
    });
    const range = $(".m-slider input");
    if (range)
      range.oninput = () => {
        for (const e of $$(".m-slider output,.m-slider b"))
          e.textContent = range.value;
        const chart = first(".chart select");
        if (chart) {
          chart.value = range.value;
          chart.dispatchEvent(new Event("change"));
        }
      };
    const chart = first(".chart select");
    if (chart && range)
      chart.addEventListener("change", () => {
        range.value = chart.value;
        for (const e of $$(".m-slider output,.m-slider b"))
          e.textContent = chart.value;
      });
    if (
      (key === "python" &&
        !home &&
        !/selecting|loading-data|viz|summaries/.test(path)) ||
      (key === "hub" && !home && !chart)
    )
      $(".m-slider")?.remove();
    function progress() {
      let cur = -1;
      sections.forEach(([el], i) => {
        if (el.getBoundingClientRect().top < 165) cur = i;
      });
      $$(".onpage a").forEach((a, i) =>
        a.classList.toggle("active", i === cur),
      );
      const max = document.documentElement.scrollHeight - innerHeight;
      $(".progress").style.width = $(".prog i").style.width =
        (max > 0 ? Math.min(100, (scrollY * 100) / max) : 0) + "%";
    }
    const style = document.createElement("style");
    style.textContent = "body.reading-edition {\n  margin: 0 !important;\n  padding: 0 !important;\n  background: #fbfbfa !important;\n  color: #24292f !important;\n  display: block !important;\n  --accent: #1f5c99;\n  --teal: #1f5c99;\n  --ec-link: #1f5c99;\n  --ec-ink: #14171a;\n  --ec-paper: #fbfbfa;\n  --paper: #fbfbfa;\n  --panel: #fff;\n  --ink: #14171a;\n  --text: #24292f;\n  --muted: #4b535c;\n  --line: #e3e5e8;\n  --md-default-bg-color: #fbfbfa;\n  --md-default-fg-color: #24292f;\n  --md-typeset-a-color: #1f5c99;\n  --md-code-bg-color: #f4f5f6;\n  --md-code-fg-color: #14171a;\n  --md-default-fg-color--light: #4b535c;\n  color-scheme: light;\n}\necon-reader {\n  display: block;\n  min-width: 0;\n}\necon-reader .original-pages {\n  min-width: 0;\n  max-width: 100%;\n  font:\n    19px/1.65 \"Source Serif 4\",\n    \"Source Serif 4 Variable\",\n    Georgia,\n    serif;\n  overflow-wrap: anywhere;\n}\necon-reader\n  .original-pages\n  :is(\n    .econ-nav,\n    .md-header,\n    .md-tabs,\n    .md-sidebar,\n    .md-top,\n    .md-source,\n    .layout > .sidebar,\n    #quarto-header,\n    #quarto-sidebar,\n    #quarto-margin-sidebar,\n    #quarto-back-to-top,\n    .quarto-title-breadcrumbs,\n    .crumb,\n    .crumbs,\n    .page-head .kicker,\n    .course-kicker,\n    .ec-label:first-child,\n    .hero .eyebrow,\n    .intro > .series,\n    .md-path,\n    .md-footer-meta,\n    .original-intro\n  ) {\n  display: none !important;\n}\necon-reader .original-pages > .top,\necon-reader .original-pages > header[data-pagefind-ignore],\necon-reader .original-pages > .skip {\n  display: none !important;\n}\necon-reader .original-title {\n  position: absolute !important;\n  margin: 0 !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  height: 1px !important;\n  width: 1px !important;\n  white-space: nowrap !important;\n  padding: 0 !important;\n}\necon-reader\n  .original-pages\n  :is(\n    .layout,\n    .frame,\n    .wrap,\n    .md-grid,\n    .md-container,\n    .md-content,\n    .md-content__inner,\n    .md-main,\n    .md-main__inner,\n    .quarto-container,\n    main,\n    main > article,\n    .ec-cover,\n    .ec-opening,\n    .lesson\n  ) {\n  display: block !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  grid-template-columns: none !important;\n  min-height: 0 !important;\n}\necon-reader .original-pages .md-content__inner:before,\necon-reader .original-pages .lesson > aside,\necon-reader .original-pages .intro > .label,\necon-reader .original-pages .hero > div:first-child > .label,\necon-reader .original-pages .ec-deck,\necon-reader .original-pages .hero .lead,\necon-reader .original-pages .quarto-title-meta:empty {\n  display: none !important;\n}\necon-reader .original-pages .ec-opening > div:first-child {\n  min-height: 0 !important;\n}\necon-reader .original-pages .ec-cover {\n  border: 0 !important;\n  background: transparent !important;\n}\necon-reader .original-pages .ec-sheet {\n  margin: 22px 0;\n  padding: 20px 24px;\n  background: #fff;\n  border: 1px solid #e3e5e8;\n  box-shadow: none;\n}\necon-reader .original-pages .hero {\n  padding: 0 0 24px;\n  gap: 20px;\n  margin-top: 0;\n}\necon-reader[data-book=\"hub\"] .original-pages .hero {\n  display: block;\n}\necon-reader[data-book=\"hub\"] .original-pages .folder {\n  margin-top: 22px;\n}\necon-reader .original-pages .intro {\n  padding: 0 0 12px;\n  margin: 0;\n}\necon-reader[data-book=\"hub\"] .original-pages > .wrap > .intro {\n  display: none !important;\n}\necon-reader\n  .original-pages\n  :is(.md-typeset, main, main article, main p, main li, .content) {\n  font-family: \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif;\n  font-size: 19px;\n  line-height: 1.65;\n}\necon-reader .original-pages main :is(p, li) {\n  max-width: 100%;\n}\necon-reader .original-pages main :is(h2, h3, h4) {\n  font-family:\n    \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif !important;\n  font-weight: 700 !important;\n  line-height: 1.25 !important;\n  letter-spacing: -0.01em !important;\n  color: #14171a;\n  scroll-margin-top: 45px;\n}\necon-reader .original-pages main h2 {\n  font-size: 30px !important;\n  margin: 40px 0 16px !important;\n}\necon-reader .original-pages main h3 {\n  font-size: 23px !important;\n}\necon-reader .original-pages main :is(code, pre) {\n  font:\n    14px/1.6 \"JetBrains Mono\",\n    \"JetBrains Mono Variable\",\n    monospace;\n}\necon-reader\n  .original-pages\n  :is(\n    pre,\n    table,\n    figure,\n    .cell,\n    .cell-output,\n    .sourceCode,\n    .quarto-layout-panel,\n    .table-responsive\n  ) {\n  min-width: 0;\n  max-width: 100%;\n  overflow-x: auto;\n}\necon-reader .original-pages table {\n  display: block;\n  font:\n    15px/1.6 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader\n  .original-pages\n  main\n  :is(.admonition, .callout, blockquote, .box, .recap) {\n  border-radius: 8px;\n  border: 1px solid #e3e5e8;\n  border-left: 3px solid #1f5c99;\n  padding: 14px 18px;\n  background: #f4f5f6;\n  color: #24292f;\n  margin: 20px 0;\n}\necon-reader\n  .original-pages\n  main\n  :is(.admonition, .callout, blockquote, .box)\n  :is(p, li),\necon-reader\n  .original-pages\n  :is(\n    .board,\n    .step-head,\n    .pane,\n    .sample,\n    .cast,\n    .places,\n    .tips,\n    .hero .muted,\n    .note,\n    .sheet,\n    .btn,\n    .pager,\n    footer\n  ) {\n  font:\n    15px/1.55 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader\n  .original-pages\n  :is(\n    a.primary,\n    a.ec-start,\n    a.md-button--primary,\n    a.btn-primary,\n    a.button:not(.continue)\n  ) {\n  background: #1f5c99 !important;\n  color: #fff !important;\n  border: 0 !important;\n  font:\n    600 16px/1.45 Inter,\n    system-ui,\n    sans-serif !important;\n  padding: 10px 16px !important;\n  border-radius: 8px !important;\n}\necon-reader .original-pages main a:not([class]),\necon-reader .original-pages .ec-actions a:not(.ec-start) {\n  color: #1f5c99;\n  text-underline-offset: 4px;\n}\necon-reader .original-pages :is(img, video, svg, textarea, select, input) {\n  max-width: 100%;\n}\necon-reader\n  .original-pages\n  :is(\n    .spread,\n    .sheet,\n    .course-pair,\n    .reading-grid,\n    .folder,\n    .hero > div,\n    .board > div,\n    .card\n  ) {\n  min-width: 0;\n}\necon-reader .original-pages .page-columns {\n  display: block !important;\n}\necon-reader .original-pages .page-columns > * {\n  max-width: 100%;\n  margin-left: 0;\n  margin-right: 0;\n}\necon-reader .original-pages .ec-actions {\n  margin-top: 8px;\n}\necon-reader .original-pages .ec-note {\n  margin-bottom: 10px;\n}\necon-reader .original-pages .ec-sheet img {\n  height: auto;\n}\necon-reader .original-pages .bar {\n  top: 0;\n  background: #fbfbfa !important;\n  max-width: 100%;\n  z-index: 9;\n}\necon-reader.ec-story .side {\n  height: auto;\n  position: static;\n  padding: 0;\n  max-width: 100%;\n  font:\n    14px/1.5 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader.ec-simulator .shell {\n  display: block;\n  max-width: 100%;\n}\necon-reader.ec-simulator .sidebar {\n  position: static;\n  width: auto;\n  height: auto;\n  background: #f4f5f6;\n  color: #14171a;\n  padding: 14px;\n  border-radius: 10px;\n}\necon-reader.ec-simulator\n  .sidebar\n  :is(.brand, .side-label, .side-bottom, .nav-btn) {\n  color: #24292f;\n}\necon-reader.ec-simulator .nav-btn.active {\n  background: #1f5c99;\n  color: white;\n}\necon-reader.ec-simulator .lesson-nav {\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n}\necon-reader.ec-simulator .original-pages .lesson[hidden],\necon-reader.ec-simulator .original-pages .lesson:not(.active) {\n  display: none !important;\n}\necon-reader .original-pages .foot {\n  margin-top: 28px;\n}\necon-reader[focused]\n  .original-pages\n  :is(.cards, .hero, .reading-grid, .course-pair, .spread, .opening, .board) {\n  display: block !important;\n}\necon-reader[focused] .original-pages .bar {\n  display: none;\n}\necon-reader .original-pages .md-typeset .md-button {\n  white-space: normal;\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages main :is(p, li) {\n    font-size: 18px;\n  }\n  econ-reader\n    .original-pages\n    :is(\n      .spread,\n      .course-pair,\n      .reading-grid,\n      .opening,\n      .cards,\n      .board,\n      .hero,\n      .ec-opening\n    ) {\n    display: block !important;\n  }\n  econ-reader .original-pages main h2 {\n    font-size: 26px !important;\n  }\n  econ-reader .original-pages .bar {\n    padding: 0 3px;\n  }\n  econ-reader .original-pages main .step-head h3 {\n    font-size: 22px !important;\n  }\n  econ-reader .original-pages .sheet {\n    margin-bottom: 14px;\n  }\n}\n@media print {\n  econ-reader .original-pages :is(footer, .bar, .sidebar, .md-footer, .pager) {\n    display: none !important;\n  }\n  econ-reader .original-pages main p {\n    font-size: 11pt !important;\n  }\n}\necon-reader .original-pages main .ec-numbered::before {\n  content: attr(data-section);\n  display: block;\n  font:\n    500 14px/1.35 \"JetBrains Mono\",\n    monospace;\n  color: #1f5c99;\n  letter-spacing: 0.04em;\n  margin: 0 0 6px;\n}\necon-reader\n  .original-pages\n  :is(\n    .ec-goals,\n    .md-typeset > .eyebrow,\n    .ec-opening .ec-label,\n    .hero .eyebrow,\n    .course-home > .eyebrow,\n    .reading-grid .intro > p:first-child\n  ) {\n  display: none !important;\n}\necon-reader.ec-story {\n  max-width: none !important;\n  margin: 0 !important;\n}\necon-reader.ec-story .side {\n  display: block !important;\n}\necon-reader .original-pages main .step .board {\n  font:\n    14px/1.4 system-ui,\n    sans-serif;\n}\necon-reader .original-pages .bar .top-links a {\n  font:\n    600 13px/1.4 system-ui,\n    sans-serif;\n}\necon-reader .original-pages .layout .content {\n  max-width: none;\n  margin: 0;\n}\necon-reader .original-pages .md-typeset .course-sheet img {\n  max-height: 215px;\n  object-fit: contain;\n}\necon-reader .original-pages .reading-grid .paper img {\n  height: auto;\n}\necon-reader .original-pages .md-main__inner {\n  overflow: visible;\n}\necon-reader .original-pages .original-title,\n.reading-edition econ-reader .original-intro {\n  pointer-events: none;\n}\necon-reader .original-pages .page-head {\n  padding: 0;\n  margin: 0;\n}\necon-reader.ec-landing .original-pages .hero > div > p:first-of-type {\n  margin: 0;\n}\n@media (max-width: 859px) {\n  econ-reader.ec-story .original-pages .intro .opening h2 {\n    display: none;\n  }\n  econ-reader.ec-landing .original-pages .hero > div:first-child > .actions {\n    margin: 0 0 6px;\n  }\n}\necon-reader.ec-story .original-pages .intro .opening > div:first-child {\n  display: flex;\n  flex-direction: column;\n}\necon-reader.ec-story .original-pages .intro .opening .start {\n  order: -1;\n  margin: 4px 0 16px;\n}\necon-reader.ec-story .original-pages .intro .opening h2 {\n  font-size: 24px !important;\n  margin: 10px 0 !important;\n}\necon-reader .original-pages main .intro .sample pre {\n  white-space: pre-wrap;\n}\necon-reader .original-pages .sample .ln {\n  white-space: pre-wrap;\n}\necon-reader .original-pages .course-kicker,\necon-reader .original-pages .original-intro {\n  display: none !important;\n}\necon-reader .original-pages .bar .brand {\n  font-family: Inter, system-ui, sans-serif;\n  font-size: 14px;\n}\necon-reader[data-book=\"latex\"] .md-typeset > p:has(+ h1):has(a) {\n  display: none;\n}\necon-reader .original-pages :is(.md-typeset, .content) .headerlink {\n  font-size: 18px;\n  color: #1f5c99;\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages .bar {\n    padding: 6px 0;\n    gap: 4px;\n  }\n  econ-reader.ec-story .original-pages .intro .opening .start {\n    margin-top: 0;\n  }\n}\necon-reader .original-pages .md-typeset .tabbed-set .tabbed-labels {\n  max-width: 100%;\n  margin-inline: 0;\n  padding-inline: 0;\n  overflow-x: auto;\n}\necon-reader .original-pages .md-typeset .tabbed-set {\n  min-width: 0;\n}\necon-reader .original-pages .md-typeset .tabbed-set label {\n  white-space: nowrap;\n}\necon-reader .original-pages .md-typeset .tabbed-content {\n  min-width: 0;\n}\necon-reader .original-pages :is(.admonition-title, .admonition > summary) {\n  padding-left: 40px;\n}\necon-reader .original-pages .original-title {\n  clip: rect(0, 0, 0, 0);\n}\n/* Let Material preserve its high-contrast palette on dark devices. */\nbody.reading-edition[data-md-color-scheme=\"default\"] {\n  --action: #1f5c99;\n  --course-action: #1f5c99;\n}\n@media screen {\n  body.reading-edition[data-md-color-scheme=\"slate\"] {\n    color-scheme: dark;\n    background: #12201f !important;\n    color: #f1f6f4 !important;\n    --paper: #12201f;\n    --sheet: #1b2b29;\n    --panel: #1b2b29;\n    --ink: #f1f6f4;\n    --soft: #bdd0ca;\n    --action: #8adbc6;\n    --line: #405451;\n    --md-default-bg-color: #12201f;\n    --md-typeset-color: #f1f6f4;\n    --md-typeset-a-color: #8adbc6;\n    --md-code-bg-color: #1b2b29;\n    --md-code-fg-color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    :is(h2, h3, h4) {\n    color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    a:not([class]) {\n    color: #8adbc6;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    :is(.admonition, blockquote, .box, .recap) {\n    color: #f1f6f4;\n    background: #1b2b29;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"] .ec-cover {\n    background: #12201f;\n    color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    .ec-cover\n    .ec-actions\n    a:not(.ec-start),\n  body.reading-edition[data-md-color-scheme=\"slate\"] .ec-cover .ec-note {\n    color: #8adbc6;\n  }\n}\n";
    document.head.append(style);
    host.dataset.book = key;
    if (home) host.classList.add("ec-landing");
    if (sim) host.classList.add("ec-simulator");
    if (story) host.classList.add("ec-story");
    if (target && !sim) target.classList.add("original-title");
    if (!home && !sim && canLift && intro === clean(firstP.innerText))
      firstP.classList.add("original-intro");
    if (key === "ai" && intro)
      for (const el of all("article p"))
        if (!el.children.length && clean(el.innerText) === intro)
          el.classList.add("original-intro");
    if (
      objectives.length &&
      goalList &&
      goalList.children.length === objectives.length &&
      !goalList.querySelector("a,code")
    )
      goalList.closest("section").classList.add("ec-goals");
    if (story && first(".frame .side")) {
      const side = first(".frame .side");
      side.slot = "story";
      host.append(side);
      $("#library").insertAdjacentHTML(
        "beforeend",
        '<slot name="story"></slot>',
      );
    }
    // Keep native editors, tables, math and event listeners in light DOM.
    const native = document.createElement("div");
    native.className = "original-pages";
    for (const child of Array.from(document.body.children))
      if (!["SCRIPT", "LINK", "STYLE", "NOSCRIPT"].includes(child.tagName))
        native.append(child);
    host.append(native);
    document.body.prepend(host);
    document.body.classList.add("reading-edition");
    if (home || sim || document.querySelector("#source"))
      $(".workspace").classList.add("wide");
    addEventListener("scroll", progress, { passive: true });
    addEventListener("resize", progress);
    requestAnimationFrame(() => {
      progress();
      const id = location.hash.slice(1);
      if (id && !sim) {
        const destination = document.getElementById(decodeURIComponent(id));
        if (destination && !destination.classList.contains("original-title"))
          destination.scrollIntoView();
      }
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
