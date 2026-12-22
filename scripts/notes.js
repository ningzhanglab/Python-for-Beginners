// Page-specific margin notes and three small hands-on widgets.
// The reader ships the same side notes on every page; this replaces them with
// notes written for the page (scripts/notes.json). Widgets run in the browser
// only, use fictional numbers and send nothing anywhere.
(() => {
  const missing = (wages, decode) => {
    const used = wages.filter((v) => !(decode && v === -99));
    return { count: used.length, mean: used.length ? used.reduce((a, b) => a + b, 0) / used.length : null };
  };
  const rows = [["A", 2002, 64], ["A", 2007, 68], ["B", 2002, 71], ["B", 2007, 73], ["C", 2002, 78], ["C", 2007, 80]];
  const select = (year, least) => rows.filter((r) => r[1] === year && r[2] >= least);
  const merge = (repeated, how) => {
    const workers = [[1, "N"], [2, "S"], [3, "W"]];
    const rates = [["N", 10], ["S", 12]].concat(repeated ? [["S", 13]] : []);
    const out = [];
    for (const [id, region] of workers) {
      const found = rates.filter((r) => r[0] === region);
      for (const r of found) out.push([id, region, r[1]]);
      if (!found.length && how === "left") out.push([id, region, "NaN"]);
    }
    return out;
  };
  if (typeof module !== "undefined") {
    module.exports = { missing, select, merge };
    return;
  }

  const el = (tag, attrs, ...children) => {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs || {})) node.setAttribute(name, value);
    node.append(...children);
    return node;
  };
  const table = (head, body, kept) =>
    el("table", { class: "table table-sm" },
      el("thead", {}, el("tr", {}, ...head.map((h) => el("th", { scope: "col" }, h)))),
      el("tbody", {}, ...body.map((r, i) => el("tr", kept && !kept(i) ? { class: "widget-out" } : {},
        ...r.map((v) => el("td", {}, String(v)))))));
  const choice = (label, options) => {
    const node = el("select", {}, ...options.map(([value, text]) => el("option", { value }, text)));
    return [el("label", {}, label + " ", node), node];
  };
  const tick = (label, on) => {
    const node = el("input", { type: "checkbox" });
    node.checked = on;
    return [el("label", {}, node, " " + label), node];
  };

  const widgets = {
    missing(body, output) {
      const inputs = [18, -99, 24].map((v, i) =>
        el("input", { type: "number", value: v, "aria-label": "Wage of person " + (i + 1) }));
      const [label, decode] = tick("Treat -99 as “not reported”", false);
      const draw = () => {
        const wages = inputs.map((n) => n.value).filter((v) => v !== "").map(Number);
        const r = missing(wages, decode.checked);
        output.replaceChildren(
          el("code", {}, decode.checked ? 'people.loc[people["wage"] != -99, "wage"].mean()' : 'people["wage"].mean()'),
          el("p", {}, r.count ? `${r.count} of ${wages.length} values used · mean ${+r.mean.toFixed(2)}` : "No values left to average."));
      };
      body.append(el("div", { class: "widget-controls" }, "Wages ", ...inputs, label));
      body.addEventListener("input", draw);
      draw();
    },
    filter(body, output) {
      const [yearLabel, year] = choice("Year", [["2007", "2007"], ["2002", "2002"]]);
      const [leastLabel, least] = choice("Life expectancy at least", [["0", "any"], ["70", "70"], ["75", "75"]]);
      const draw = () => {
        const kept = select(Number(year.value), Number(least.value));
        const condition = `d["year"] == ${year.value}`;
        output.replaceChildren(
          el("code", {}, least.value === "0" ? `d[${condition}]` : `d[(${condition}) & (d["life"] >= ${least.value})]`),
          el("p", {}, `${kept.length} of ${rows.length} rows kept`),
          table(["country", "year", "life"], rows, (i) => kept.includes(rows[i])));
      };
      body.append(el("div", { class: "widget-controls" }, yearLabel, leastLabel));
      body.addEventListener("input", draw);
      draw();
    },
    merge(body, output) {
      const [repeatLabel, repeated] = tick("Region S appears twice in the rate table", true);
      const [howLabel, how] = choice("how=", [["left", "left"], ["inner", "inner"]]);
      const draw = () => {
        const out = merge(repeated.checked, how.value);
        const ids = new Set(out.map((r) => r[0])).size;
        output.replaceChildren(
          el("code", {}, `workers.merge(rates, on="region", how="${how.value}")`),
          el("p", {}, `3 workers before · ${out.length} rows after · ${ids} different workers`),
          table(["id", "region", "rate"], out));
      };
      body.append(el("div", { class: "widget-controls" }, repeatLabel, howLabel));
      body.addEventListener("input", draw);
      draw();
    },
  };
  const titles = {
    missing: "Try it: what does one code do to a mean?",
    filter: "Try it: predict which rows stay",
    merge: "Try it: predict the row count",
  };

  function addWidget([kind, anchor]) {
    const heading = document.getElementById(anchor)?.querySelector("h2, h3");
    if (!heading) return;
    const body = el("div", {});
    const output = el("div", { "aria-live": "polite" });
    heading.after(el("div", { class: "try-widget", "data-widget": kind },
      el("p", { class: "widget-title" }, titles[kind]),
      el("p", { class: "widget-note" }, "Made-up numbers. Guess the result before you change a setting."),
      body, output));
    widgets[kind](body, output);
  }

  const labels = { term: "Key term", think: "Think first", myth: "Common misconception" };
  function note(item, root) {
    if (item.type === "term")
      return el("div", { class: "note term" }, el("span", { class: "lbl" }, labels.term), el("b", {}, item.title), " · " + item.text);
    if (item.type === "link")
      return el("a", { class: "m m-link card", href: root + item.href }, el("small", {}, item.text), el("b", {}, item.title));
    const summary = el("summary", {}, el("span", { class: "m-lbl" }, labels[item.type]),
      el("b", {}, item.title), el("span", { class: "act" }, item.type === "myth" ? "Why not?" : "Show answer"));
    return el("details", { class: "m card m-" + (item.type === "myth" ? "myth" : "question") },
      summary, el("div", { class: "body" }, item.text));
  }

  function mount() {
    const data = JSON.parse(document.getElementById("page-notes")?.textContent || "{}");
    const notes = document.querySelector("econ-reader")?.shadowRoot?.getElementById("notes");
    if (notes) notes.replaceChildren(...(data.notes || []).map((item) => note(item, data.root)));
    (data.widgets || []).forEach(addWidget);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
