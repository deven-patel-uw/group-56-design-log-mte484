(function () {
  "use strict";

  var DATA = window.DESIGN_LOG;
  var state = { category: "All", query: "" };

  // ---- helpers ----------------------------------------------------------
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function catClass(cat) {
    return "cat cat-" + cat.toLowerCase().replace(/[^a-z]/g, "");
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function highlight(text) {
    var safe = escapeHtml(text);
    var q = state.query.trim();
    if (!q) return safe;
    var re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function entryText(e) {
    var parts = [e.title, e.category, e.date];
    e.sections.forEach(function (s) {
      if (s.heading) parts.push(s.heading);
      parts = parts.concat(s.items);
    });
    return parts.join(" ").toLowerCase();
  }

  function matches(e) {
    if (state.category !== "All" && e.category !== state.category) return false;
    var q = state.query.trim().toLowerCase();
    if (q && entryText(e).indexOf(q) === -1) return false;
    return true;
  }

  // ---- render header ----------------------------------------------------
  function renderHeader() {
    var p = DATA.project;
    document.title = p.title + " – " + p.group;
    var h = document.querySelector("header.site .wrap");
    h.appendChild(el("h1", {}, [p.title + " – "]));
    h.querySelector("h1").appendChild(el("span", { class: "group" }, [p.group]));
    h.appendChild(el("p", { class: "members" }, [p.members.join(", ")]));

    var metaParts = [];
    if (p.source) metaParts.push(p.source);
    if (p.rangeStart && p.rangeEnd) metaParts.push(fmtRange(p.rangeStart, p.rangeEnd));
    if (metaParts.length) {
      h.appendChild(el("p", { class: "meta" }, [metaParts.join("  ·  ")]));
    }
  }

  function fmtRange(a, b) {
    var opts = { year: "numeric", month: "long", day: "numeric" };
    try {
      return (
        new Date(a + "T00:00:00Z").toLocaleDateString("en-US", Object.assign({ timeZone: "UTC" }, opts)) +
        " – " +
        new Date(b + "T00:00:00Z").toLocaleDateString("en-US", Object.assign({ timeZone: "UTC" }, opts))
      );
    } catch (err) {
      return a + " – " + b;
    }
  }

  // ---- render controls --------------------------------------------------
  function renderControls() {
    var cats = ["All"].concat(
      DATA.entries
        .map(function (e) { return e.category; })
        .filter(function (v, i, arr) { return arr.indexOf(v) === i; })
    );
    var filters = document.querySelector(".filters");
    cats.forEach(function (c) {
      var chip = el("button", { class: "chip" + (c === "All" ? " active" : ""), type: "button" }, [c]);
      chip.addEventListener("click", function () {
        state.category = c;
        document.querySelectorAll(".chip").forEach(function (n) { n.classList.remove("active"); });
        chip.classList.add("active");
        renderList();
      });
      filters.appendChild(chip);
    });

    var search = document.getElementById("search");
    search.addEventListener("input", function () {
      state.query = search.value;
      renderList();
    });
  }

  // ---- render index table ----------------------------------------------
  function renderIndex() {
    var tbody = document.querySelector(".index-table tbody");
    tbody.innerHTML = "";
    DATA.entries.forEach(function (e) {
      var tr = el("tr", { "data-id": String(e.id) }, [
        el("td", { class: "id" }, [String(e.id)]),
        el("td", { class: "date" }, [e.date]),
        el("td", { class: "ttl" }, [e.title]),
        el("td", {}, [el("span", { class: catClass(e.category) }, [e.category])]),
        el("td", { class: "created" }, [e.createdAt])
      ]);
      tr.addEventListener("click", function () {
        openEntry(e.id, true);
      });
      tbody.appendChild(tr);
    });
  }

  // ---- render timeline entries -----------------------------------------
  function renderList() {
    var container = document.getElementById("entries");
    container.innerHTML = "";
    var shown = 0;

    DATA.entries.forEach(function (e) {
      if (!matches(e)) return;
      shown++;
      var autoOpen = !!state.query.trim();

      var head = el("button", { class: "entry-head", type: "button" }, [
        el("span", { class: "num" }, [String(e.id)]),
        el("span", { class: "info" }, [
          el("span", { class: "t" }, [e.title]),
          el("span", { class: "d" }, [e.date + "  ·  " + e.category])
        ]),
        el("span", { class: catClass(e.category) }, [e.category]),
        el("span", { class: "arrow", html: "&#9656;" })
      ]);

      var body = el("div", { class: "entry-body" }, [
        el("div", { class: "logged" }, ["Logged: " + e.createdAt])
      ]);
      e.sections.forEach(function (s) {
        if (s.heading) body.appendChild(el("h4", {}, [s.heading]));
        var ul = el("ul");
        s.items.forEach(function (it) {
          ul.appendChild(el("li", { html: highlight(it) }));
        });
        body.appendChild(ul);
      });

      var entry = el("article", { class: "entry" + (autoOpen ? " open" : ""), id: "entry-" + e.id }, [head, body]);
      head.addEventListener("click", function () {
        entry.classList.toggle("open");
      });
      container.appendChild(entry);
    });

    document.querySelector(".empty").style.display = shown === 0 ? "block" : "none";
  }

  function openEntry(id, scroll) {
    // clear filters so the entry is guaranteed visible
    state.category = "All";
    state.query = "";
    document.getElementById("search").value = "";
    document.querySelectorAll(".chip").forEach(function (n) {
      n.classList.toggle("active", n.textContent === "All");
    });
    renderList();
    var entry = document.getElementById("entry-" + id);
    if (entry) {
      entry.classList.add("open");
      if (scroll) entry.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ---- expand / collapse all -------------------------------------------
  function wireToolbar() {
    document.getElementById("expandAll").addEventListener("click", function () {
      document.querySelectorAll(".entry").forEach(function (n) { n.classList.add("open"); });
    });
    document.getElementById("collapseAll").addEventListener("click", function () {
      document.querySelectorAll(".entry").forEach(function (n) { n.classList.remove("open"); });
    });
  }

  // ---- init -------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {
    if (!DATA) { return; }
    renderHeader();
    renderControls();
    renderIndex();
    renderList();
    wireToolbar();
  });
})();
