// Local topic search. The query stays in the browser: no URL, storage or request carries it.
(function (root) {
  const words = (s) => s.toLowerCase().split(/[^\p{L}\p{N}_.\-=]+/u).filter((w) => w.length > 1 || w === "r");

  // Priority: literal command or error, then title or alias, then topic or summary.
  function score(query, item) {
    const q = query.trim().toLowerCase().replace(/\s+/g, " ");
    if (!q) return 0;
    const literals = item.literals.map((s) => s.toLowerCase());
    const names = item.names.map((s) => s.toLowerCase());
    if (names.includes(q)) return 110;
    if (literals.includes(q)) return 100;
    if (names.some((n) => n.includes(q))) return 80 + (names.some((n) => n.startsWith(q)) ? 5 : 0);
    // A pasted line such as "KeyError: 'wage'" contains the literal.
    const contained = literals.filter((l) => l.length > 3 && q.includes(l));
    if (contained.length) return 75 + Math.min(20, Math.max(...contained.map((l) => l.length)));
    const tokens = words(q);
    if (!tokens.length) return literals.some((l) => l.includes(q)) ? 50 : 0;
    const named = names.join(" ") + " " + literals.join(" ");
    if (tokens.every((t) => named.includes(t))) return 60;
    const all = named + " " + item.text.toLowerCase();
    if (tokens.every((t) => all.includes(t))) return 40;
    return 0;
  }

  function rank(query, items) {
    return items
      .map((item, order) => ({ item, order, value: score(query, item) }))
      .filter((r) => r.value > 0)
      .sort((a, b) => b.value - a.value || a.order - b.order)
      .map((r) => r.item);
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { rank, score };
    return;
  }

  function mount() {
    const form = root.document.getElementById("python-search");
    if (!form) return;
    const input = form.querySelector("input");
    const status = form.querySelector("[role=status]");
    const list = form.querySelector("ol");
    const items = Array.from(root.document.querySelectorAll("li[data-names]"), (li) => ({
      names: JSON.parse(li.dataset.names),
      literals: JSON.parse(li.dataset.literals),
      text: li.dataset.text,
      link: li.querySelector("a"),
      summary: li.querySelector(".topic-summary").textContent,
    }));
    let pages;
    let turn = 0;
    const show = (rows) => {
      list.replaceChildren(
        ...rows.map((row) => {
          const li = root.document.createElement("li");
          const a = root.document.createElement("a");
          a.href = row.href;
          a.textContent = row.title;
          li.append(a);
          if (row.summary) {
            const span = root.document.createElement("span");
            span.className = "topic-summary";
            span.textContent = row.summary;
            li.append(span);
          }
          return li;
        }),
      );
    };
    // Lowest priority: words anywhere in page text, from the site's own search index.
    async function fullText(query) {
      if (!pages) {
        try {
          const response = await root.fetch("../search.json");
          pages = response.ok ? await response.json() : [];
        } catch (error) {
          pages = [];
        }
      }
      const tokens = words(query);
      const found = new Map();
      for (const page of pages) {
        const text = [page.title, page.section, page.text].join(" ").toLowerCase();
        const path = page.href.split("#")[0];
        if (tokens.length && !found.has(path) && tokens.every((t) => text.includes(t)))
          found.set(path, { href: "../" + page.href, title: page.title, summary: page.section });
      }
      return [...found.values()].slice(0, 5);
    }
    async function search() {
      const query = input.value;
      const current = ++turn;
      if (!query.trim()) {
        status.textContent = "";
        show([]);
        return;
      }
      const rows = rank(query, items)
        .slice(0, 8)
        .map((item) => ({ href: item.link.getAttribute("href"), title: item.link.textContent, summary: item.summary }));
      if (rows.length) {
        status.textContent = rows.length + (rows.length === 1 ? " match" : " matches");
        show(rows);
        return;
      }
      const text = await fullText(query);
      if (current !== turn) return;
      if (text.length) {
        status.textContent = "No topic title matches. Pages that mention these words:";
        show(text);
        return;
      }
      status.textContent =
        "No matches. Try the error name alone (such as KeyError), a method (such as merge) or one of these:";
      show([
        { href: "../reference/common-problems.html", title: "What does this message mean?" },
        { href: "../reference/cheat-sheet.html", title: "Python cheat sheet" },
        { href: "../lessons/index.html", title: "Learn" },
      ]);
    }
    form.hidden = false;
    input.addEventListener("input", search);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") list.querySelector("a")?.click();
      if (event.key === "Escape") {
        input.value = "";
        search();
      }
    });
  }
  if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", mount);
  else mount();
})(typeof window === "object" ? window : globalThis);
