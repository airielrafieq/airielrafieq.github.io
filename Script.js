"use strict";

/* =====================================================================
   1. EDIT YOUR CONTENT HERE
   Leave a link as "" until you have it; the button shows "not added yet".
   ===================================================================== */
const GITHUB_PROFILE = "https://github.com/airielrafieq";

const PROJECTS_DATA = {
  iosafe: {
    title: "IoSafe — Student Safety IoT System",
    meta: "Course CT115/CT125 · ESP32 & Firebase · Team Leader",
    problem: "A hostel student who is injured or in danger may not be able to call for help, and wardens may not know where the student is.",
    solution: "A device with a manual SOS trigger and automatic fall/impact detection that sends alerts through Firebase and shows the student's location to wardens in real time.",
    contributions: [
      "Led the project team",
      "ESP32-based alerting with manual SOS and automatic fall/impact triggers",
      "Firebase integration for real-time alerts and location tracking"
    ],
    poster: "images/posteriosafe.png",
    photos: [
      { src: "images/setup.JPG", caption: "IoSafe hardware setup" },
      { src: "images/wiring.JPG", caption: "IoSafe wiring" },
      { src: "images/meeting%20session.JPG", caption: "IoSafe team meeting session" }
    ],
    links: [
      { label: "Figma prototype", url: "" },
      { label: "PDF report", url: "artifacts/CT125_16_P72.pdf" }
    ],
    page: "Iosafe.html"
  },
  innomath: {
    title: "IoT Smart Math Challenge",
    meta: "InnoMath 2025 · ESP32, Firebase & Web · Developer",
    problem: "Paper quizzes give slow feedback and make it hard for participants to see how they compare.",
    solution: "A hardware quiz station with an I2C LCD, 4×4 keypad and buzzer that syncs results through Firebase/REST to a live web leaderboard.",
    contributions: [
      "ESP32 quiz logic with I2C LCD, 4×4 keypad and buzzer feedback",
      "Score synchronisation through Firebase and REST",
      "Live web leaderboard"
    ],
    poster: "images/IoT%20Smart%20Math%20Challenge%20Poster.png",
    photos: [],
    links: [
      { label: "Live web app", url: "https://iotmathspeedchallenge.web.app" },
      { label: "E-Poster (PDF)", url: "images/Shin-chan%20group%20e-poster.pdf" },
      { label: "Video demo", url: "" }
    ],
    page: "innomath.html"
  }
};

/* To add an activity, copy one object, change its id and details.
   category: "Industrial Talk" | "Workshop" | "Competition"
   Set sample:false once an entry describes a real event.             */
const ACTIVITIES_DATA = [
  {
    id: "creative-thinking-talk",
    sample: false,
    category: "Industrial Talk",
    title: "Industrial Talk: Creative Thinking",
    date: "3 NOV 2026",
    speaker: "Dr. Zahari Othman, Director of CenT-TI",
    venue: "BK1, Block N28, UTM",
    image: "https://drshahizan.github.io/scst1133/announcements/assets/images/industry-talk.webp",
    poster: "https://drshahizan.github.io/scst1133/announcements/assets/images/industry-talk.webp",
    summary: "A talk on higher-order thinking and structured problem solving, and why creativity matters in technical work.",
    learnings: [
      "Higher-Order Thinking Skills (HOTS) go beyond recall to analysis, evaluation and creation",
      "Pólya's strategy gives a repeatable structure for unfamiliar problems",
      "Metacognition means checking how I think, not only what I answer"
    ],
    report: {
      summary: "This talk looked at creative thinking as a skill that can be practised. It connected Higher-Order Thinking Skills (HOTS), Pólya's problem-solving strategy and metacognitive learning, which I relate here to cloud and data engineering.",
      takeaways: [
        "HOTS asks us to analyse, evaluate and create instead of only remembering",
        "A three-step approach: understand the problem, plan a strategy, then carry it out and check the result",
        "Metacognitive learning: plan, monitor and review your own thinking",
        "Creative thinking works best together with structure and evidence"
      ],
      insights: "In data engineering, understanding the problem means clarifying data sources, users and constraints. Planning means comparing designs such as batch or streaming, and SQL or NoSQL. Carrying out and checking means building the pipeline, validating the data and reviewing cost and reliability.",
      reflection: "I tend to jump straight to tools. I want to spend more time defining the problem, consider at least two designs before building, and write down what I would change afterwards."
    },
    github: {
      url: "",
      name: "scst1133-industrial-talk-creative-thinking",
      description: "Written report on the Creative Thinking industrial talk, applied to cloud and data engineering.",
      language: "Markdown",
      visibility: "Public",
      readme: "Overview of the talk, notes on HOTS, Pólya's strategy and metacognition, and how each applies to designing data pipelines.",
      deliverables: ["README.md: overview and key takeaways", "report/: full written report", "assets/: event poster and images"]
    }
  },
  {
    id: "sample-workshop",
    sample: true,
    category: "Workshop",
    title: "SCST1133 Workshop: Data Pipeline Basics",
    date: "Add date", speaker: "Add facilitator", venue: "Add venue",
    image: "images/activity-workshop.jpg",
    poster: "images/activity-workshop-poster.jpg",
    summary: "Template entry. Replace with a workshop you attended.",
    learnings: ["Example: extract, transform and load stages", "Example: validating data before loading"],
    report: {
      summary: "Describe the workshop's purpose and what you built.",
      takeaways: ["First takeaway", "Second takeaway"],
      insights: "Explain the steps, tools and anything that did not work.",
      reflection: "Say what you will do differently because of it."
    },
    github: {
      url: "", name: "workshop-repository-name", description: "Add a short description.",
      language: "Python", visibility: "Public", readme: "Summarise the README.",
      deliverables: ["README.md", "src/: pipeline scripts"]
    }
  },
  {
    id: "sample-competition",
    sample: true,
    category: "Competition",
    title: "SCST1133 Competition: Data Challenge",
    date: "Add date", speaker: "Add organiser", venue: "Add venue",
    image: "images/activity-competition.jpg",
    poster: "images/activity-competition-poster.jpg",
    summary: "Template entry. Replace with a competition you joined.",
    learnings: ["Example: scoping a solution under time limits", "Example: presenting results clearly"],
    report: {
      summary: "Describe the challenge, your team and your solution.",
      takeaways: ["First takeaway", "Second takeaway"],
      insights: "Explain your approach and why you chose it.",
      reflection: "Say what you learned and would improve."
    },
    github: {
      url: "", name: "competition-repository-name", description: "Add a short description.",
      language: "Python", visibility: "Public", readme: "Summarise the README.",
      deliverables: ["README.md", "slides/: pitch deck"]
    }
  }
];

/* =====================================================================
   2. HELPERS
   ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const list = items => `<ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
const zoomable = (src, caption, cls = "", ratio = "") =>
  `<button type="button" class="zoom ${cls}" data-caption="${esc(caption)}" aria-label="Zoom image: ${esc(caption)}"><img src="${esc(src)}" alt="${esc(caption)}" loading="lazy"${ratio ? ` data-ratio="${ratio}"` : ""}></button>`;
const linkButton = ({ label, url }) => url
  ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`
  : `<span class="btn" aria-disabled="true">${esc(label)}: not added yet</span>`;

/* =====================================================================
   3. IMAGE FALLBACK (theme-aware SVG placeholder)
   ===================================================================== */
function placeholder(img) {
  const css = getComputedStyle(document.documentElement);
  const v = n => css.getPropertyValue(n).trim();
  const [w, h] = img.dataset.ratio === "poster" ? [800, 1000] : [1200, 800];
  const name = esc(decodeURI(img.dataset.original.split("/").pop()));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="${v("--surface")}"/>
    <rect x="24" y="24" width="${w - 48}" height="${h - 48}" rx="24" fill="none" stroke="${v("--accent")}" stroke-width="4" stroke-dasharray="14 12"/>
    <g text-anchor="middle" font-family="monospace">
      <text x="${w / 2}" y="${h / 2 - 20}" font-size="46" fill="${v("--text")}">Image not found</text>
      <text x="${w / 2}" y="${h / 2 + 40}" font-size="30" fill="${v("--muted")}">${name}</text>
    </g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function useFallback(img) {
  if (img.dataset.original || !img.getAttribute("src") || img.classList.contains("lb-img")) return;
  img.dataset.original = img.getAttribute("src");
  img.src = placeholder(img);
}
document.addEventListener("error", e => { if (e.target.tagName === "IMG") useFallback(e.target); }, true);
// Catch images that failed before this script ran
$$("img").forEach(img => { if (img.complete && img.naturalWidth === 0) useFallback(img); });

/* =====================================================================
   4. THEME SWITCHER
   ===================================================================== */
const themeSelect = $("#theme-select");
themeSelect.value = document.documentElement.dataset.theme;
if (!themeSelect.value) themeSelect.value = document.documentElement.dataset.theme = "midnight";
themeSelect.addEventListener("change", () => {
  document.documentElement.dataset.theme = themeSelect.value;
  try { localStorage.setItem("theme", themeSelect.value); } catch (e) { /* storage blocked */ }
  $$("img[data-original]").forEach(img => { img.src = placeholder(img); });
});

/* =====================================================================
   5. LIGHTBOX (zoom, pan, pinch, gallery, keyboard)
   ===================================================================== */
const lb = $("#lightbox");
const stage = $(".lb-stage", lb);
const lbImg = $(".lb-img", lb);
const view = { items: [], index: 0, scale: 1, fit: 1, x: 0, y: 0 };
const MAX_SCALE = 8;

function render() {
  const maxX = Math.max(0, (lbImg.naturalWidth * view.scale - stage.clientWidth) / 2);
  const maxY = Math.max(0, (lbImg.naturalHeight * view.scale - stage.clientHeight) / 2);
  view.x = Math.min(maxX, Math.max(-maxX, view.x));
  view.y = Math.min(maxY, Math.max(-maxY, view.y));
  lbImg.style.transform = `translate(-50%, -50%) translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
  stage.classList.toggle("pannable", maxX > 0 || maxY > 0);
  $(".lb-level", lb).textContent = Math.round(view.scale * 100) + "%";
}
/* Zoom to a scale, keeping the point (cx, cy) under the cursor still */
function zoomTo(scale, cx, cy) {
  const next = Math.min(MAX_SCALE, Math.max(Math.min(view.fit, 1) * .5, scale));
  const r = stage.getBoundingClientRect();
  const px = cx === undefined ? 0 : cx - r.left - r.width / 2;
  const py = cy === undefined ? 0 : cy - r.top - r.height / 2;
  const k = next / view.scale;
  view.x = px - (px - view.x) * k;
  view.y = py - (py - view.y) * k;
  view.scale = next;
  render();
}
function fit() {
  if (!lbImg.naturalWidth) return;
  view.fit = Math.min(stage.clientWidth / lbImg.naturalWidth, stage.clientHeight / lbImg.naturalHeight);
  Object.assign(view, { scale: view.fit, x: 0, y: 0 });
  render();
}
function show(i) {
  view.index = (i + view.items.length) % view.items.length;
  const trigger = view.items[view.index];
  const img = $("img", trigger);
  img.loading = "eager";
  lbImg.style.visibility = "hidden";
  lbImg.onload = () => { fit(); lbImg.style.visibility = ""; };
  lbImg.onerror = () => { lbImg.onerror = null; useFallback(img); lbImg.src = img.src; };
  lbImg.removeAttribute("src");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  const original = img.dataset.original || img.getAttribute("src");
  $(".lb-open", lb).href = original;
  $(".lb-caption", lb).textContent = trigger.dataset.caption + (img.dataset.original ? " (file not found)" : "");
  $(".lb-counter", lb).textContent = `${view.index + 1} / ${view.items.length}`;
  $$(".lb-nav", lb).forEach(b => { b.hidden = view.items.length < 2; });
}
function openLightbox(trigger) {
  const scope = trigger.closest("dialog, main") || document;
  view.items = $$(".zoom", scope).filter(el => el.offsetParent !== null);
  lb.showModal();
  show(view.items.indexOf(trigger));
}

const actions = {
  in: () => zoomTo(view.scale * 1.3),
  out: () => zoomTo(view.scale / 1.3),
  actual: () => zoomTo(1),
  fit,
  prev: () => show(view.index - 1),
  next: () => show(view.index + 1),
  close: () => lb.close()
};
lb.addEventListener("click", e => {
  const b = e.target.closest("[data-lb]");
  if (b) actions[b.dataset.lb]();
});
lb.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const key = { "+": "in", "=": "in", "-": "out", "0": "fit", ArrowLeft: "prev", ArrowRight: "next", Escape: "close" }[e.key];
  if (key) { e.preventDefault(); actions[key](); }
});
stage.addEventListener("wheel", e => {
  e.preventDefault();
  zoomTo(view.scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY);
}, { passive: false });
stage.addEventListener("dblclick", e => {
  if (view.scale > view.fit * 1.05) fit();
  else zoomTo(Math.max(1, view.fit * 2.5), e.clientX, e.clientY);
});

const pointers = new Map();
stage.addEventListener("pointerdown", e => {
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, e);
  stage.classList.add("dragging");
});
stage.addEventListener("pointermove", e => {
  const prev = pointers.get(e.pointerId);
  if (!prev) return;
  if (pointers.size === 1) {
    view.x += e.clientX - prev.clientX;
    view.y += e.clientY - prev.clientY;
    render();
  } else if (pointers.size === 2) {
    const other = [...pointers.values()].find(p => p.pointerId !== e.pointerId);
    const before = Math.hypot(prev.clientX - other.clientX, prev.clientY - other.clientY);
    const after = Math.hypot(e.clientX - other.clientX, e.clientY - other.clientY);
    if (before) zoomTo(view.scale * after / before, (e.clientX + other.clientX) / 2, (e.clientY + other.clientY) / 2);
  }
  pointers.set(e.pointerId, e);
});
["pointerup", "pointercancel"].forEach(type => stage.addEventListener(type, e => {
  pointers.delete(e.pointerId);
  if (!pointers.size) stage.classList.remove("dragging");
}));
lb.addEventListener("close", () => { pointers.clear(); stage.classList.remove("dragging"); });
window.addEventListener("resize", () => { if (lb.open) fit(); });

/* =====================================================================
   6. PROJECT CASE STUDIES (modal and standalone pages)
   ===================================================================== */
function caseStudy(p, isPage) {
  const h = isPage ? "h1" : "h2";
  return `
    <p class="label">${esc(p.meta)}</p>
    <${h}>${esc(p.title)}</${h}>
    <div class="split">
      <div class="card"><h3>Problem</h3><p>${esc(p.problem)}</p></div>
      <div class="card"><h3>Solution</h3><p>${esc(p.solution)}</p></div>
    </div>
    <h4>Technical contributions</h4>${list(p.contributions)}
    <h4>Poster</h4>${zoomable(p.poster, p.title + " poster", "poster preview", "poster")}
    ${p.photos.length ? `<h4>Hardware and team gallery</h4><div class="gallery">${p.photos.map(x => zoomable(x.src, x.caption)).join("")}</div>` : ""}
    <h4>Links</h4>
    <div class="actions">${p.links.map(linkButton).join("")}${isPage ? "" : `<a class="btn" href="${p.page}">Open full page</a>`}</div>`;
}
const projectModal = $("#project-modal");
function openProject(key) {
  $("#project-modal-body").innerHTML = caseStudy(PROJECTS_DATA[key]);
  projectModal.showModal();
  projectModal.scrollTop = 0;
}
const pageKey = document.body.dataset.page;
if (pageKey) $("#project-page-body").innerHTML = caseStudy(PROJECTS_DATA[pageKey], true);

/* =====================================================================
   7. ACTIVITIES (cards, filters, tabbed modal)
   ===================================================================== */
const grid = $("#activity-grid");
const sampleBadge = a => a.sample ? `<span class="badge badge-sample">Sample entry</span>` : "";

function renderActivities(filter = "All") {
  const items = ACTIVITIES_DATA.filter(a => filter === "All" || a.category === filter);
  grid.innerHTML = items.map(a => `
    <article class="card activity-card" data-id="${esc(a.id)}">
      ${zoomable(a.image, a.title)}
      <div class="activity-content">
        <p><span class="badge">${esc(a.category)}</span>${sampleBadge(a)}</p>
        <h3>${esc(a.title)}</h3>
        <ul class="meta mono"><li>${esc(a.date)}</li><li>${esc(a.speaker)}</li><li>${esc(a.venue)}</li></ul>
        <p>${esc(a.summary)}</p>
        ${list(a.learnings)}
        <div class="actions">
          <button type="button" class="btn btn-sm btn-primary" data-view="report">View Report</button>
          <button type="button" class="btn btn-sm" data-view="poster">View Poster</button>
          <button type="button" class="btn btn-sm" data-view="github">GitHub Report</button>
        </div>
      </div>
    </article>`).join("") || `<p class="muted">No activities in this category yet.</p>`;
}

const activityModal = $("#activity-modal");
const tabs = $$('[role="tab"]', activityModal);
let current;

const panels = {
  report: a => `
    <h3>Executive summary</h3><p>${esc(a.report.summary)}</p>
    <h4>Key takeaways</h4>${list(a.report.takeaways)}
    <h4>Methodology and insights</h4><p>${esc(a.report.insights)}</p>
    <h4>Reflection</h4><p>${esc(a.report.reflection)}</p>`,
  poster: a => `
    ${zoomable(a.poster, a.title + " poster", "poster preview", "poster")}
    <div class="actions">
      <button type="button" class="btn btn-primary" data-inspect>Inspect in full screen</button>
      <a class="btn" href="${esc(a.poster)}" target="_blank" rel="noopener" download>Open / download file</a>
    </div>`,
  github: a => {
    const g = a.github;
    return `
    <div class="card repo">
      <h3 class="mono">airielrafieq / ${esc(g.name)}</h3>
      <p class="muted">${esc(g.description)}</p>
      <ul class="chips"><li>${esc(g.visibility)}</li><li>${esc(g.language)}</li><li>SCST1133</li></ul>
    </div>
    <h4>README summary</h4><p>${esc(g.readme)}</p>
    <h4>Architecture and deliverables</h4>${list(g.deliverables)}
    <div class="actions">${g.url
      ? `<a class="btn btn-primary" href="${esc(g.url)}" target="_blank" rel="noopener">Open GitHub repository ↗</a>`
      : `<a class="btn" href="${GITHUB_PROFILE}" target="_blank" rel="noopener">Repository link not added yet: view GitHub profile ↗</a>`}</div>`;
  }
};
function selectTab(name) {
  tabs.forEach(t => {
    const on = t.dataset.tab === name;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
  });
  const panel = $("#tab-panel");
  panel.setAttribute("aria-labelledby", "tab-" + name);
  panel.innerHTML = panels[name](current);
}
function openActivity(id, tab) {
  current = ACTIVITIES_DATA.find(a => a.id === id);
  $("#activity-modal-title").textContent = current.title;
  $("#activity-modal-label").innerHTML = `${esc(current.category)} · ${esc(current.date)}${sampleBadge(current)}`;
  selectTab(tab);
  activityModal.showModal();
  activityModal.scrollTop = 0;
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t.dataset.tab));
  t.addEventListener("keydown", e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next.focus();
    selectTab(next.dataset.tab);
  });
});
if (grid) {
  renderActivities();
  $$("[data-filter]").forEach(b => b.addEventListener("click", () => {
    $$("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderActivities(b.dataset.filter);
  }));
}

/* =====================================================================
   8. CLICK DELEGATION
   ===================================================================== */
document.addEventListener("click", e => {
  const t = e.target;
  const zoomBtn = t.closest(".zoom");
  if (zoomBtn) return openLightbox(zoomBtn);
  if (t.closest("[data-inspect]")) return openLightbox($(".zoom", $("#tab-panel")));
  if (t.closest("[data-close]")) return t.closest("dialog").close();
  if (t.matches("dialog.modal")) return t.close(); // backdrop click
  const viewBtn = t.closest("[data-view]");
  if (viewBtn) return openActivity(viewBtn.closest("[data-id]").dataset.id, viewBtn.dataset.view);
  const openBtn = t.closest("[data-open-project]");
  if (openBtn) return openProject(openBtn.dataset.openProject);
  const card = t.closest(".project-card");
  if (card && !t.closest("a")) openProject(card.dataset.project);
});

/* =====================================================================
   9. NAVIGATION, SCROLL-SPY, REVEAL
   ===================================================================== */
const burger = $(".hamburger");
const navLinks = $("#nav-links");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

if ("IntersectionObserver" in window) {
  const links = $$("a", navLinks);
  const activate = id => links.forEach(a => a.classList.toggle("active", a.hash === "#" + id));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) activate(en.target.id); });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("main section").forEach(s => spy.observe(s)); // hero has no id, so it clears the highlight
  // The last section can be too short to reach the middle of the screen
  const end = $(".footer");
  if (!pageKey) new IntersectionObserver(([en]) => { if (en.isIntersecting) activate("contact"); }, { threshold: 1 }).observe(end);

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js");
    const reveal = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -60px 0px" });
    $$(".reveal").forEach(el => reveal.observe(el));
  }
}
