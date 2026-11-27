// Respect users who prefer less motion
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover)").matches;

// Path back to the main folder ("" on the home page, "../" inside the html folder)
const root = document.body.dataset.root || "";

// Turn a file path from the main folder into a link that works on the current page
const url = path => /^(https?:|mailto:|\/)/.test(path) ? path : root + path;

// Folders where photos are dropped
const profileFolder = "assets/images/profile/";
const projectFolder = "assets/images/projects/";

// Turn a file name into a full image path (full paths and links are left as they are)
const imagePath = (name, folder) => url(name.includes("/") ? name : folder + name);

// Two-digit numbers like 01, 02
const pad = n => String(n).padStart(2, "0");

// Pages shown in the header and footer
const pages = [
  { href: url("index.html"), label: "Index", id: "home" },
  { href: url("html/about.html"), label: "About", id: "about" },
  { href: url("html/experience.html"), label: "Experience", id: "experience" },
  { href: url("html/projects.html"), label: "Work", id: "projects" },
  { href: url("html/resume.html"), label: "Resume", id: "resume" }
];

// Simple line icons
const iconPaths = {
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  out: '<path d="M7 17L17 7M8 7h9v9"/>',
  up: '<path d="M12 20V4M6 10l6-6 6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
  print: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M6 14h12v7H6z"/>'
};
const brandPaths = {
  github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>'
};

// Return an icon as SVG markup
function icon(name) {
  if (brandPaths[name]) return `<svg class="i fill" viewBox="0 0 24 24" aria-hidden="true">${brandPaths[name]}</svg>`;
  return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || ""}</svg>`;
}

// Add the header and footer to every page
function renderChrome() {
  const current = document.body.dataset.page;
  const navLinks = pages.map((p, i) => `<a href="${p.href}" class="${p.id === current ? "active" : ""}"><sup>${pad(i + 1)}</sup>${p.label}</a>`).join("");
  const [first, ...rest] = profile.name.split(" ");

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="site-header">
      <div class="wrap header-inner">
        <a href="${url("index.html")}" class="brand"><span class="brand-mark">${profile.initials}</span><span class="brand-name">${profile.name}</span></a>
        <nav class="nav" id="nav">${navLinks}</nav>
        <div class="tools">
          <span class="clock mono" id="clock"></span>
          <button class="theme-btn" id="themeBtn" aria-label="Switch light or dark mode">${icon("moon").replace('class="i"', 'class="i moon"')}${icon("sun").replace('class="i"', 'class="i sun"')}<span id="themeLabel"></span></button>
          <button class="menu-btn" id="menuBtn" aria-expanded="false">Menu</button>
        </div>
      </div>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="wrap">
        <div class="grid footer-cta" id="contact">
          <p class="label mono">§ Contact</p>
          <h2 class="display">Have a role in mind?<br>Let's talk.</h2>
          <a class="mail" href="mailto:${profile.email}">${profile.email} ${icon("out")}</a>
        </div>
        <div class="grid footer-cols">
          <div><h4>Sitemap</h4><ul>${pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul></div>
          <div><h4>Elsewhere</h4><ul>
            <li><a href="${profile.github}" target="_blank" rel="noopener">GitHub ↗</a></li>
            <li><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></li>
            <li><a href="mailto:${profile.email}">Email ↗</a></li>
          </ul></div>
          <div><h4>Status</h4><p>${profile.available ? "Open to full-time roles, internships and freelance work." : "Not looking for new roles right now."}<br>Based in ${profile.location}.</p></div>
          <div><h4>Colophon</h4><p>Set in Archivo and IBM Plex Mono. Hand-built with HTML, CSS and JavaScript.</p></div>
        </div>
      </div>
      <div class="wrap wordmark" aria-hidden="true"><span class="fit">${rest.join(" ") || first}<span>.</span></span></div>
      <div class="wrap footer-bottom mono">
        <span>© <span data-year></span> ${profile.name}</span>
        <button id="toTop">Back to top ↑</button>
      </div>
    </footer>`);

  document.getElementById("toTop").addEventListener("click", () => scrollTo({ top: 0 }));
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}

// Make the big footer name fill the full width
function fitWordmark() {
  const box = document.querySelector(".wordmark");
  const text = box && box.querySelector(".fit");
  if (!text) return;
  const fit = () => {
    box.style.fontSize = "100px";
    box.style.fontSize = (100 * box.clientWidth / text.offsetWidth) + "px";
  };
  fit();
  document.fonts.ready.then(fit);
  addEventListener("resize", fit);
}

// Light and dark mode switch
function setupTheme() {
  const btn = document.getElementById("themeBtn");
  const label = document.getElementById("themeLabel");
  const html = document.documentElement;
  const sync = () => label.textContent = html.dataset.theme === "dark" ? "Light" : "Dark";
  const apply = theme => { html.dataset.theme = theme; localStorage.setItem("theme", theme); sync(); };
  btn.addEventListener("click", () => {
    const next = html.dataset.theme === "dark" ? "light" : "dark";
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(() => apply(next));
    else apply(next);
  });
  sync();
}

// Live local time in the header
function startClock() {
  const el = document.getElementById("clock");
  const city = profile.timezone.split("/").pop().replace("_", " ");
  const tick = () => {
    const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });
    el.textContent = `${city} ${time}`;
  };
  tick();
  setInterval(tick, 15000);
}

// Selected work list on the home page
function renderIndexList() {
  const list = document.getElementById("indexList");
  if (!list) return;
  list.innerHTML = projects.map((p, i) => ({ p, i })).filter(({ p }) => p.featured).map(({ p, i }) => `
    <a class="index-row reveal" href="${url("html/projects.html")}#work-${i + 1}" ${p.image ? `data-img="${imagePath(p.image, projectFolder)}"` : ""}>
      <span class="mono muted">${pad(i + 1)}</span>
      <h3>${p.title}</h3>
      <span class="mono muted cat-col">${p.category}</span>
      <span class="mono muted tags-col">${p.tags.slice(0, 3).join(" / ")}</span>
      <span class="mono muted year-col">${p.year || ""}</span>
      <span class="arrow">${icon("arrow")}</span>
    </a>`).join("");
  setupPreview(list);
}

// Screenshot that follows the cursor over the work list
function setupPreview(list) {
  if (!canHover || reduceMotion) return;
  const box = document.createElement("div");
  box.className = "preview";
  box.innerHTML = "<img alt=''>";
  document.body.appendChild(box);
  const img = box.querySelector("img");
  let x = 0, y = 0, cx = 0, cy = 0, running = false, shown = "";
  const loop = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    box.style.transform = `translate(${cx + 24}px, ${cy - box.offsetHeight / 2}px)`;
    if (running) requestAnimationFrame(loop);
  };
  list.addEventListener("mousemove", e => {
    x = e.clientX; y = e.clientY;
    const row = e.target.closest(".index-row");
    const src = row && row.dataset.img;
    if (src) {
      if (shown !== src) { img.src = src; shown = src; }
      if (!running) { cx = x; cy = y; running = true; loop(); }
      box.classList.add("show");
    } else box.classList.remove("show");
  });
  list.addEventListener("mouseleave", () => { box.classList.remove("show"); running = false; });
}

// Skill columns
function renderCaps() {
  const wrap = document.getElementById("caps");
  if (!wrap) return;
  wrap.innerHTML = skillGroups.map((g, i) => `
    <div class="cap reveal ${/claude|ai/i.test(g.name) ? "highlight" : ""}">
      <span class="mono muted num">${pad(i + 1)}</span>
      <h3>${g.name}</h3>
      <ul>${g.items.map(s => `<li>${s}</li>`).join("")}</ul>
    </div>`).join("");
}

// Project card for the work page (the title placeholder shows if the screenshot is missing)
function workCard(p, i) {
  const shot = p.image ? `<img src="${imagePath(p.image, projectFolder)}" alt="${p.title} screenshot" loading="lazy" onerror="this.remove()">` : "";
  const text = (p.title + " " + p.desc + " " + p.tags.join(" ") + " " + p.category).toLowerCase().replace(/"/g, "&quot;");
  return `
    <article class="work reveal" id="work-${i + 1}" data-cat="${p.category}" data-text="${text}">
      <figure class="shot"><div class="ph"><span class="mono muted">${p.category} / ${p.year || ""}</span><strong>${p.title}</strong></div>${shot}</figure>
      <div class="work-meta mono"><span>No. ${pad(i + 1)}</span><span>${p.category} — ${p.year || ""}</span></div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <p class="tags mono">${p.tags.join(" / ")}</p>
      <div class="links">
        ${p.github ? `<a class="text-link" href="${p.github}" target="_blank" rel="noopener">Source code ${icon("out")}</a>` : ""}
        ${p.live ? `<a class="text-link" href="${p.live}" target="_blank" rel="noopener">Live site ${icon("out")}</a>` : ""}
      </div>
    </article>`;
}

// Work page with tabs and search
function renderWorkPage() {
  const grid = document.getElementById("workGrid");
  if (!grid) return;
  grid.innerHTML = projects.map(workCard).join("");
  document.getElementById("workCount").textContent = pad(projects.length);

  const tabs = document.getElementById("tabs");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  const cats = ["All", ...new Set(projects.map(p => p.category))];
  const count = c => c === "All" ? projects.length : projects.filter(p => p.category === c).length;
  let active = "All";
  tabs.innerHTML = cats.map(c => `<button class="${c === "All" ? "active" : ""}" data-cat="${c}">${c}<sup>${pad(count(c))}</sup></button>`).join("");

  // Hide cards that don't match the tab or search text
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    grid.querySelectorAll(".work").forEach(card => {
      const match = (active === "All" || card.dataset.cat === active) && card.dataset.text.includes(q);
      card.classList.toggle("hide", !match);
      if (match) { shown++; card.classList.add("in"); }
    });
    empty.classList.toggle("show", shown === 0);
  };
  tabs.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    active = btn.dataset.cat;
    tabs.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
    apply();
  });
  search.addEventListener("input", apply);
}

// Experience page rows
function renderExperience() {
  const work = document.getElementById("workList");
  if (!work) return;
  const row = e => `
    <div class="grid xp-row reveal">
      <span class="xp-date mono">${e.date}</span>
      <div class="xp-role"><h3>${e.title}</h3><p>${e.org}${e.place ? ", " + e.place : ""}</p></div>
      ${e.points.length ? `<ul class="xp-points">${e.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
    </div>`;
  work.innerHTML = experience.filter(e => e.type === "work").map(row).join("");
  document.getElementById("eduList").innerHTML = experience.filter(e => e.type === "education").map(row).join("");
  document.getElementById("certList").innerHTML = experience.filter(e => e.type === "cert").map(e => `
    <div class="grid xp-row reveal">
      <span class="xp-date mono">${e.date}</span>
      <div class="xp-role"><h3>${e.title}</h3></div>
      <p class="xp-points muted">${e.org}</p>
    </div>`).join("");
}

// Resume built from the same data
function renderResume() {
  const paper = document.getElementById("paper");
  if (!paper) return;
  const entry = e => `
    <div class="r-item">
      <div class="r-head"><strong>${e.title}</strong><span class="mono">${e.date}</span></div>
      <div class="r-org">${e.org}${e.place ? ", " + e.place : ""}</div>
      ${e.points.length ? `<ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
    </div>`;
  paper.innerHTML = `
    <header>
      <div><h1>${profile.name}</h1><p class="r-title">${profile.title}</p></div>
      <div class="r-contact mono">
        <a href="mailto:${profile.email}">${profile.email}</a><br>
        ${profile.phone ? profile.phone + "<br>" : ""}
        ${profile.location}<br>
        <a href="${profile.github}">${profile.github.replace("https://", "")}</a>
      </div>
    </header>
    <section><h2>Profile</h2><p>${profile.summary}</p></section>
    <section><h2>Experience</h2><div>${experience.filter(e => e.type === "work").map(entry).join("")}</div></section>
    <section><h2>Education</h2><div>${experience.filter(e => e.type === "education").map(entry).join("")}</div></section>
    <section><h2>Skills</h2><div class="r-skills">${skillGroups.map(g => `<div><strong>${g.name}</strong><p>${g.items.join(", ")}</p></div>`).join("")}</div></section>
    <section><h2>Projects</h2><div>${projects.filter(p => p.featured).map(p => `<div class="r-item"><div class="r-head"><strong>${p.title}</strong><span class="mono">${p.tags.join(" / ")}</span></div><p>${p.desc}</p></div>`).join("")}</div></section>
    <section><h2>Certifications</h2><ul>${experience.filter(e => e.type === "cert").map(e => `<li><strong>${e.title}</strong>, ${e.org} (${e.date})</li>`).join("")}</ul></section>`;

  document.getElementById("printBtn").addEventListener("click", () => print());
  // Hide the download button on the live site until resume.pdf is uploaded
  const dl = document.querySelector("a[href$='resume.pdf']");
  if (dl && location.protocol.startsWith("http")) fetch(dl.href, { method: "HEAD" }).then(r => { if (!r.ok) dl.remove(); }).catch(() => {});
}

// Put your profile photo in the portrait frames (the placeholder stays if the photo is missing)
function renderPortraits() {
  if (!profile.photo) return;
  document.querySelectorAll(".portrait").forEach(box => {
    box.insertAdjacentHTML("beforeend", `<img src="${imagePath(profile.photo, profileFolder)}" alt="${profile.name}" onerror="this.remove()">`);
  });
}

// Open project screenshots full size when clicked
function setupLightbox() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="lightbox" id="lightbox">
      <figure><img alt=""><figcaption class="mono muted"></figcaption></figure>
      <button class="lb-close">Close ✕</button>
    </div>`);
  const box = document.getElementById("lightbox");
  const img = box.querySelector("img");
  const caption = box.querySelector("figcaption");
  const close = () => { box.classList.remove("open"); document.body.style.overflow = ""; };
  document.addEventListener("click", e => {
    const shot = e.target.closest(".shot img");
    if (shot) {
      img.src = shot.src;
      img.alt = shot.alt;
      caption.textContent = shot.closest(".work").querySelector("h3").textContent;
      box.classList.add("open");
      document.body.style.overflow = "hidden";
    } else if (box.classList.contains("open") && !e.target.closest("figure img")) close();
  });
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

// Fade things in and draw section lines as they scroll into view
function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal, .section-head").forEach(el => io.observe(el));
}

// Slide in the big headline once fonts are ready
function playIntro() {
  const done = () => document.documentElement.classList.add("loaded");
  document.fonts.ready.then(done);
  setTimeout(done, 800);
}

// Mobile menu
function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.textContent = open ? "Close" : "Menu";
    btn.setAttribute("aria-expanded", open);
  });
}

// Fade out before moving to another page
function setupPageTransitions() {
  if (reduceMotion) return;
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const href = a.getAttribute("href");
    if (!/\.html(#.*)?$/.test(href) || (a.pathname === location.pathname && a.hash)) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => location.href = a.href, 200);
  });
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));
}

// Start everything once the page loads
document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  renderIndexList();
  renderCaps();
  renderWorkPage();
  renderExperience();
  renderResume();
  renderPortraits();
  setupLightbox();
  setupTheme();
  startClock();
  fitWordmark();
  setupReveal();
  setupMenu();
  setupPageTransitions();
  playIntro();
});
