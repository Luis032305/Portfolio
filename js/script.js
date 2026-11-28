// Respect users who prefer less motion
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Play an animation unless the visitor prefers less motion
const easeOut = "cubic-bezier(.2, .7, .1, 1)";
const play = (el, frames, opts) => reduceMotion || !el ? null : el.animate(frames, { easing: easeOut, ...opts });

// Broken pictures: try the backup file in data-fail once, otherwise remove them so the placeholder shows
document.addEventListener("error", e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.fail) return;
  if (img.dataset.fail === "remove") img.remove();
  else { img.src = img.dataset.fail; img.dataset.fail = "remove"; }
}, true);

// Path back to the main folder ("" on the home page, "../" inside the html folder)
const root = document.body.dataset.root || "";

// Turn a file path from the main folder into a link that works on the current page
const url = path => /^(https?:|mailto:|\/)/.test(path) ? path : root + path;

// Folders where photos are dropped
const folders = {
  profile: "assets/images/profile/",
  projects: "assets/images/projects/",
  certificates: "assets/images/certificates/"
};

// Turn a file name into a full image path (full paths and links are left as they are)
const imagePath = (name, folder) => url(name.includes("/") ? name : folder + encodeURI(name));

// Preview images made from each certificate (size is "thumb" or "full")
const certPreview = (c, size) => url(folders.certificates + "previews/" + encodeURI(c.file.replace(/\.(pdf|jpe?g|png)$/i, `.${size}.jpg`)));

// Make text safe to put inside an HTML attribute
const attr = text => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

// Pages shown in the header and footer
const pages = [
  { href: url("index.html"), label: "Home", id: "home" },
  { href: url("html/about.html"), label: "About", id: "about" },
  { href: url("html/experience.html"), label: "Experience", id: "experience" },
  { href: url("html/projects.html"), label: "Projects", id: "projects" },
  { href: url("html/certifications.html"), label: "Certifications", id: "certifications" },
  { href: url("html/resume.html"), label: "Resume", id: "resume" }
];

// Simple line icons
const iconPaths = {
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.9L7 22l5-3 5 3-1.5-8.1"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  out: '<path d="M7 17L17 7M8 7h9v9"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  grad: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>'
};
const brandPaths = {
  github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
  linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>'
};

// Return an icon as SVG markup
function icon(name, extra = "") {
  if (brandPaths[name]) return `<svg class="i fill ${extra}" viewBox="0 0 24 24" aria-hidden="true">${brandPaths[name]}</svg>`;
  return `<svg class="i ${extra}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || ""}</svg>`;
}

// Pick an icon for each project category; a project can have one category or a list, like ["Web", "Mobile"]
const categoryIcon = { Software: "code", Web: "globe", Mobile: "phone", IT: "server" };
const cats = p => [].concat(p.category);

// Current time in your timezone, like 14:05
const localTime = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });

// Phone number in the format phones dial, like +639614359960
const telLink = (profile.phone || "").replace(/[^\d+]/g, "");
// Opens a new Gmail message to you in the browser
const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

// Add the header and footer to every page
function renderChrome() {
  const current = document.body.dataset.page;
  const navLinks = pages.map(p => `<a href="${p.href}"${p.id === current ? ' class="active" aria-current="page"' : ""}>${p.label}</a>`).join("");
  const brand = `<a href="${url("index.html")}" class="brand"><span class="brand-mark">${profile.initials}</span><span class="brand-text"><strong>${profile.name}</strong><span>${profile.title}</span></span></a>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="site-header">
      <div class="wrap header-inner">
        ${brand}
        <nav class="nav" id="nav" aria-label="Main">${navLinks}<a class="nav-cta" href="#contact">Contact me</a></nav>
        <div class="header-tools">
          <button class="icon-btn theme-btn" id="themeBtn" aria-label="Switch between light and dark mode">${icon("moon", "moon")}${icon("sun", "sun")}</button>
          <a class="btn btn-accent btn-small header-cta" href="#contact">Contact</a>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span></button>
        </div>
      </div>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer band-teal" id="contact">
      <div class="wrap">
        <div class="footer-cta">
          <div>
            <p class="eyebrow">Contact</p>
            <h2>Have a role in mind?<br>Let's talk.</h2>
            <p>I'm open to software engineering roles, internships and freelance work. Send me a message and I'll get back to you.</p>
          </div>
          <div class="mail-card">
            <span class="mono mail-label">Email</span>
            <div class="mail-row"><strong>${profile.email}</strong><button class="copy-btn" data-copy="${profile.email}" aria-label="Copy email address">Copy</button></div>
            ${profile.phone ? `<span class="mono mail-label">Phone</span>
            <div class="mail-row"><strong>${profile.phone}</strong><button class="copy-btn" data-copy="${profile.phone}" aria-label="Copy phone number">Copy</button></div>` : ""}
            <div class="actions">
              <a class="btn btn-accent" href="${gmailLink}" target="_blank" rel="noopener">Send via Gmail ${icon("arrow")}</a>
              ${profile.phone ? `<a class="btn btn-ghost" href="tel:${telLink}">${icon("phone")} Call</a>` : ""}
              <a class="btn btn-ghost" href="${profile.linkedin}" target="_blank" rel="noopener">${icon("linkedin")} LinkedIn</a>
            </div>
          </div>
        </div>
        <div class="footer-cols">
          <div class="footer-brand">${brand}<p>${profile.summary}</p></div>
          <div><h4>Pages</h4><ul>${pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul></div>
          <div><h4>Connect</h4><ul>
            <li><a href="${profile.github}" target="_blank" rel="noopener">GitHub</a></li>
            <li><a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href="mailto:${profile.email}">Email</a></li>
            ${profile.phone ? `<li><a href="tel:${telLink}">${profile.phone}</a></li>` : ""}
          </ul></div>
          <div><h4>Status</h4><ul>
            <li>${profile.available ? "Open to work" : "Not looking right now"}</li>
            <li>${profile.location}</li>
            <li>Local time <span data-clock></span></li>
          </ul></div>
        </div>
        <div class="footer-bottom">
          <span>© <span data-year></span> ${profile.name}. Built with HTML, CSS and JavaScript.</span>
          <button id="toTop">Back to top ${icon("up")}</button>
        </div>
      </div>
    </footer>`);

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  document.getElementById("toTop").addEventListener("click", () => scrollTo({ top: 0 }));
}

// Copy your email address with one click
function setupCopy() {
  document.querySelectorAll(".copy-btn").forEach(btn => btn.addEventListener("click", () => {
    // Pop the button and show a tick while "Copied" is visible
    const done = () => {
      btn.textContent = "Copied ✓";
      btn.classList.add("copied");
      play(btn, [{ transform: "scale(1)" }, { transform: "scale(1.16)" }, { transform: "scale(1)" }], { duration: 380 });
      setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1800);
    };
    // If copying is blocked, select the text so it can be copied by hand
    const fallback = () => getSelection().selectAllChildren(btn.previousElementSibling);
    if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).then(done, fallback);
    else fallback();
  }));
}

// Light and dark mode switch
function setupTheme() {
  const html = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const label = () => btn.setAttribute("aria-label", html.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  const apply = theme => {
    html.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) {}
    label();
  };
  label();
  btn.addEventListener("click", () => {
    const next = html.dataset.theme === "dark" ? "light" : "dark";
    if (!document.startViewTransition || reduceMotion) return apply(next);
    // Spread the new theme out in a circle from the button
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const change = document.startViewTransition(() => apply(next));
    change.ready.then(() => html.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 600, easing: easeOut, pseudoElement: "::view-transition-new(root)" }
    )).catch(() => {});
    play(btn, [{ transform: "rotate(0deg) scale(1)" }, { transform: "rotate(200deg) scale(1.15)" }, { transform: "rotate(360deg) scale(1)" }], { duration: 600 });
  });
}

// Keep every clock on the page up to date
function startClocks() {
  const tick = () => document.querySelectorAll("[data-clock]").forEach(el => el.textContent = localTime());
  tick();
  setInterval(tick, 20000);
}

// Certificate counts under the photo on the home page
function renderCredStrip() {
  const strip = document.getElementById("credStrip");
  if (!strip) return;
  const count = g => certifications.filter(c => c.group === g).length;
  strip.innerHTML = [["Cisco", "Cisco courses"], ["Saylor Academy", "Saylor Academy courses"], ["Seminars", "IT seminars"]]
    .map(([g, label]) => `<li><strong>${count(g)}</strong><span>${label}</span></li>`).join("");
}

// Labelled rows of language and tool chips on a project card
const techRows = p => [["Languages", p.languages || [], "chip lang"], ["Tools", p.tags, "chip"]]
  .filter(([, list]) => list.length)
  .map(([label, list, cls]) => `<div class="tech-row"><span class="tech-label mono">${label}</span><div class="chips">${list.map(x => `<span class="${cls}">${x}</span>`).join("")}</div></div>`).join("");

// Project card
function projectCard(p, i) {
  const shot = p.image ? `<img src="${imagePath(p.image, folders.projects)}" alt="${attr(p.title)} screenshot" loading="lazy" tabindex="0" role="button" aria-label="View ${attr(p.title)} screenshot full size" data-fail="remove">` : "";
  const text = attr([p.title, p.desc, ...cats(p), ...(p.languages || []), ...p.tags].join(" ").toLowerCase());
  return `
    <article class="pcard reveal" id="project-${i + 1}" data-cat="${attr(cats(p).join("|"))}" data-text="${text}">
      <div class="pcard-media">
        <div class="ph"><span class="ph-icon">${icon(categoryIcon[cats(p)[0]] || "tools")}</span><span class="mono">${cats(p).join(" & ")} project</span></div>
        ${shot}
      </div>
      <div class="pcard-body">
        <div class="pcard-meta"><span class="pills">${cats(p).map(c => `<span class="pill">${c}</span>`).join("")}</span><span class="mono muted">${p.year || ""}</span></div>
        <h3>${p.title}</h3>
        <div class="pcard-more"><p>${p.desc}</p>${techRows(p)}</div>
        <button class="link-arrow more-btn" aria-expanded="false" hidden><span>Read more</span> ${icon("down")}</button>
        ${p.github || p.live ? `<div class="links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">${icon("github")} Source code</a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${icon("out")} Live site</a>` : ""}
        </div>` : ""}
      </div>
    </article>`;
}

// Certification card showing a preview of the real certificate
function certCard(c) {
  const original = imagePath(c.file, folders.certificates);
  const kind = /\.pdf$/i.test(c.file) ? "PDF" : "image";
  // If a preview is missing, image certificates show the original and PDFs show the badge
  const fallback = kind === "image" ? original : "remove";
  return `
    <article class="ccard reveal" data-group="${attr(c.group)}">
      <div class="ccard-media">
        <span class="seal">${icon("award")}</span>
        <img src="${certPreview(c, "thumb")}" data-full="${certPreview(c, "full")}" data-file="${original}" alt="${attr(c.title)} certificate" loading="lazy" tabindex="0" role="button" aria-label="View ${attr(c.title)} certificate full size" data-fail="${attr(fallback)}">
      </div>
      <div class="ccard-body">
        <div class="pcard-meta"><span class="pill ${c.status === "Attended" ? "pending" : ""}">${c.status}</span><span class="mono muted">${c.date}</span></div>
        <h3>${c.title}</h3>
        <dl>
          <dt>Issuer</dt><dd>${c.issuer}</dd>
          ${c.credentialId ? `<dt>Certificate ID</dt><dd class="mono">${c.credentialId}</dd>` : ""}
        </dl>
        ${c.skills.length ? `<div class="chips">${c.skills.map(s => `<span class="chip">${s}</span>`).join("")}</div>` : ""}
        <div class="links"><a class="link-arrow" href="${original}" target="_blank" rel="noopener">View ${kind} ${icon("out")}</a></div>
      </div>
    </article>`;
}

// Home page: featured projects and latest certifications
function renderHome() {
  const featured = document.getElementById("featured");
  if (featured) featured.innerHTML = projects.map((p, i) => p.featured ? projectCard(p, i) : "").join("");
  const certs = document.getElementById("certPreview");
  if (certs) certs.innerHTML = certifications.filter(c => c.featured).slice(0, 3).map(certCard).join("");
}

// Skill cards
function renderCaps() {
  const box = document.getElementById("caps");
  if (!box) return;
  box.innerHTML = skillGroups.map(g => `
    <div class="cap reveal ${g.featured ? "featured" : ""}">
      <span class="icon-box">${icon(g.icon)}</span>
      <h3>${g.name}</h3>
      <div class="chips">${g.items.map(s => `<span class="chip">${s}</span>`).join("")}</div>
    </div>`).join("");
}

// Filter buttons with counts, used on the projects and certifications pages
function setupFilters(bar, items, key, values, onChange) {
  const count = v => v === "All" ? items.length : items.filter(x => [].concat(x[key]).includes(v)).length;
  bar.innerHTML = ["All", ...values].map(v => `<button class="${v === "All" ? "active" : ""}" data-value="${attr(v)}" aria-pressed="${v === "All"}">${v}<span class="count">${count(v)}</span></button>`).join("");
  bar.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    bar.querySelectorAll("button").forEach(b => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", b === btn); });
    onChange(btn.dataset.value);
  });
}

// Projects page with filters and search
// Fade out cards that no longer match, then slide the matching ones in one after another
let swapToken = 0;
async function swapCards(cards, isMatch, animateAll) {
  const token = ++swapToken;
  const wasShown = new Set(cards.filter(c => !c.classList.contains("hide")));
  const leaving = cards.filter(c => wasShown.has(c) && !isMatch(c));
  const outs = reduceMotion ? [] : leaving.map(c => c.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.95)" }], { duration: 160, easing: "ease-in", fill: "forwards" }));
  await Promise.all(outs.map(a => a.finished.catch(() => {})));
  if (token !== swapToken) { outs.forEach(a => a.cancel()); return null; }
  const showing = cards.filter(isMatch);
  cards.forEach(c => c.classList.toggle("hide", !isMatch(c)));
  outs.forEach(a => a.cancel());
  showing.forEach(c => c.classList.add("in"));
  showing.filter(c => animateAll || !wasShown.has(c)).slice(0, 12).forEach((c, n) =>
    play(c, [{ opacity: 0, transform: "translateY(22px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 460, delay: n * 55, fill: "backwards" }));
  return showing.length;
}

function renderProjectsPage() {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;
  grid.innerHTML = projects.map(projectCard).join("");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  let active = "All";
  // Filter buttons replay the whole list; typing only animates cards that come back
  const apply = async all => {
    const q = search.value.trim().toLowerCase();
    const shown = await swapCards([...grid.querySelectorAll(".pcard")], card => (active === "All" || card.dataset.cat.split("|").includes(active)) && card.dataset.text.includes(q), all);
    if (shown === null) return;
    fitCards(grid);
    const wasEmpty = empty.classList.contains("show");
    empty.classList.toggle("show", shown === 0);
    if (shown === 0 && !wasEmpty) play(empty, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 360 });
  };
  setupFilters(document.getElementById("filters"), projects, "category", [...new Set(projects.flatMap(cats))], v => { active = v; apply(true); });
  search.addEventListener("input", () => apply(false));
  setupReadMore(grid);
}

// In each row, cut the tallest card down to its neighbours' height so no card has empty space
function fitCards(grid) {
  const cards = [...grid.querySelectorAll(".pcard")];
  cards.forEach(c => {
    c.classList.remove("clip", "open");
    c.style.height = c.style.alignSelf = "";
    c.querySelector(".pcard-more").style.maxHeight = "";
    const btn = c.querySelector(".more-btn");
    btn.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.firstElementChild.textContent = "Read more";
  });
  // Measure each card's natural height, then group the cards by row
  grid.style.alignItems = "start";
  const rows = new Map();
  cards.filter(c => !c.classList.contains("hide")).forEach(c => {
    const top = Math.round(c.offsetTop);
    rows.set(top, [...(rows.get(top) || []), { c, h: c.offsetHeight }]);
  });
  grid.style.alignItems = "";
  rows.forEach(row => {
    if (row.length < 2) return;
    row.sort((a, b) => b.h - a.h);
    const extra = row[0].h - row[1].h;
    if (extra < 60) return;
    const card = row[0].c, more = card.querySelector(".pcard-more"), btn = card.querySelector(".more-btn");
    btn.hidden = false;
    const max = more.offsetHeight - extra - btn.offsetHeight - 10;
    if (max < 120) { btn.hidden = true; return; }
    more.style.maxHeight = max + "px";
    card.classList.add("clip");
  });
}

// Read more drops the cut card down to its full height; the rest of its row keeps its size
function setupReadMore(grid) {
  fitCards(grid);
  document.fonts?.ready.then(() => fitCards(grid));
  let width = innerWidth, timer;
  addEventListener("resize", () => {
    if (innerWidth === width) return;
    width = innerWidth; clearTimeout(timer); timer = setTimeout(() => fitCards(grid), 150);
  });
  grid.addEventListener("click", e => {
    const btn = e.target.closest(".more-btn");
    if (!btn) return;
    const card = btn.closest(".pcard"), more = card.querySelector(".pcard-more");
    const opening = !card.classList.contains("open");
    const row = [...grid.querySelectorAll(".pcard:not(.hide)")].filter(c => c !== card && Math.round(c.offsetTop) === Math.round(card.offsetTop));
    const from = more.offsetHeight;
    if (opening) row.forEach(c => { c.style.height = c.offsetHeight + "px"; c.style.alignSelf = "start"; });
    if (opening) more.dataset.max = more.style.maxHeight;
    card.classList.toggle("open", opening);
    more.style.maxHeight = opening ? "none" : more.dataset.max;
    const to = more.offsetHeight;
    btn.setAttribute("aria-expanded", opening);
    btn.firstElementChild.textContent = opening ? "Show less" : "Read more";
    const done = () => { if (!opening) row.forEach(c => c.style.height = c.style.alignSelf = ""); };
    const anim = play(more, [{ height: from + "px" }, { height: to + "px" }], { duration: 420 });
    anim ? anim.finished.then(done, done) : done();
  });
}

// Certifications page with filters by issuer
function renderCertsPage() {
  const grid = document.getElementById("certGrid");
  if (!grid) return;
  grid.innerHTML = certifications.map(certCard).join("");
  setupFilters(document.getElementById("certFilters"), certifications, "group", [...new Set(certifications.map(c => c.group))], v => {
    swapCards([...grid.querySelectorAll(".ccard")], card => v === "All" || card.dataset.group === v, true);
  });
}

// Experience page: work (only once there is some), education and hands-on projects
function renderExperience() {
  const edu = document.getElementById("eduList");
  if (!edu) return;
  const item = e => `
    <div class="tl-item reveal">
      <div class="tl-head"><h3>${e.title}</h3><span class="pill">${e.date}</span></div>
      <p class="tl-org">${e.org}${e.place ? " · " + e.place : ""}</p>
      ${e.points.length ? `<ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
    </div>`;
  const work = experience.filter(e => e.type === "work");
  document.getElementById("workSection").hidden = work.length === 0;
  document.getElementById("workList").innerHTML = work.map(item).join("");
  edu.innerHTML = experience.filter(e => e.type === "education").map(item).join("");
  document.getElementById("projectList").innerHTML = projects.map((p, i) => `
    <div class="tl-item reveal">
      <div class="tl-head"><h3>${p.title}</h3><span class="pills">${cats(p).map(c => `<span class="pill">${c}</span>`).join("")}</span></div>
      <p class="tl-org"><strong>Languages:</strong> ${(p.languages || []).join(", ")}${p.tags.length ? ` · <strong>Tools:</strong> ${p.tags.join(", ")}` : ""}</p>
      <ul><li>${p.desc}</li></ul>
      <a class="link-arrow tl-link" href="projects.html#project-${i + 1}">See project ${icon("arrow")}</a>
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
      <div><h1>${profile.fullName || profile.name}</h1><p class="r-title">${profile.title}</p></div>
      <div class="r-contact">${profile.email}<br>${profile.phone ? profile.phone + "<br>" : ""}${profile.location}<br>${profile.github.replace("https://", "")}<br>${profile.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</div>
    </header>
    <section><h2>Summary</h2><p>${resume.summary}</p></section>
    <section><h2>Expertise</h2><ul class="r-list">${resume.expertise.map(x => `<li>${x}</li>`).join("")}</ul></section>
    ${experience.some(e => e.type === "work") ? `<section><h2>Experience</h2><div>${experience.filter(e => e.type === "work").map(entry).join("")}</div></section>` : ""}
    <section><h2>Projects</h2><div>${resume.projects.map(p => `<div class="r-item"><strong>${p.title}</strong><ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div></section>
    <section><h2>Education</h2><div>${experience.filter(e => e.type === "education").map(entry).join("")}</div></section>
    <section><h2>Skills</h2><div class="r-skills">
      <div><strong>Hard skills</strong><ul class="r-list r-list-2">${resume.hardSkills.map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div><strong>Soft skills</strong><ul class="r-list r-list-1">${resume.softSkills.map(x => `<li>${x}</li>`).join("")}</ul></div>
    </div></section>`;

  document.getElementById("printBtn").addEventListener("click", () => print());
  // Hide the download button on the live site until resume.pdf is uploaded
  const dl = document.querySelector("a[href*='resume.pdf']");
  if (dl && location.protocol.startsWith("http")) fetch(dl.href, { method: "HEAD" }).then(r => { if (!r.ok) dl.remove(); }).catch(() => {});
}

// Put your photo in the portrait frames (your initials stay if the photo is missing)
function renderPortraits() {
  if (!profile.photo) return;
  document.querySelectorAll(".portrait").forEach(box => {
    box.insertAdjacentHTML("beforeend", `<img src="${imagePath(profile.photo, folders.profile)}" alt="${attr(profile.name)}" data-fail="remove">`);
  });
}

// Full-screen picture viewer with arrows, thumbnails, keyboard and swipe support
function setupViewer() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="viewer" id="viewer" role="dialog" aria-modal="true" aria-label="Picture viewer">
      <p class="viewer-count mono"></p>
      <div class="viewer-stage">
        <button class="viewer-nav prev" aria-label="Previous picture"><svg class="i" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>
        <div class="viewer-frame">
          <img class="viewer-img" alt="" draggable="false">
          <button class="viewer-close" aria-label="Close viewer"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>
        <button class="viewer-nav next" aria-label="Next picture"><svg class="i" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></button>
      </div>
      <div class="viewer-caption">
        <strong class="viewer-title"></strong>
        <a class="btn btn-accent btn-small viewer-open" target="_blank" rel="noopener">Open original ${icon("out")}</a>
      </div>
      <div class="viewer-strip" aria-label="All pictures"></div>
    </div>`);

  const v = document.getElementById("viewer");
  const frame = v.querySelector(".viewer-frame");
  const img = v.querySelector(".viewer-img");
  const title = v.querySelector(".viewer-title");
  const openBtn = v.querySelector(".viewer-open");
  const count = v.querySelector(".viewer-count");
  const strip = v.querySelector(".viewer-strip");
  const ease = "cubic-bezier(.2, .7, .1, 1)";
  let items = [], index = 0, busy = false;

  // Run an animation and wait for it (skipped when motion is reduced)
  const animate = (el, frames, ms) => reduceMotion ? Promise.resolve() : el.animate(frames, { duration: ms, easing: ease }).finished.catch(() => {});

  // Size the picture to fit the screen while keeping its shape
  const fit = () => {
    if (!img.naturalWidth) return;
    const small = innerWidth < 700;
    const maxW = small ? innerWidth - 32 : Math.min(1100, innerWidth - 220);
    const maxH = Math.max(180, innerHeight - (small ? 250 : 270));
    img.style.width = Math.min(maxW, maxH * img.naturalWidth / img.naturalHeight) + "px";
  };

  // Show one picture: small version first, then swap in the large one when it loads
  const show = async i => {
    const it = items[i];
    img.src = it.thumb;
    img.alt = it.alt;
    await img.decode().catch(() => {});
    fit();
    if (it.full !== it.thumb) {
      const big = new Image();
      big.onload = () => { if (items[index] === it) img.src = it.full; };
      big.src = it.full;
    }
    title.textContent = it.title;
    openBtn.hidden = !it.file;
    if (it.file) openBtn.href = it.file;
    count.textContent = `${i + 1} / ${items.length}`;
    [...strip.children].forEach((b, n) => { b.classList.toggle("active", n === i); b.setAttribute("aria-current", n === i); });
    strip.children[i]?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  };

  // Gather every visible picture in the same grid as the one clicked
  const collect = shot => {
    const grid = shot.closest(".bento, .project-grid, .cert-grid") || document;
    return [...grid.querySelectorAll(".pcard-media img, .ccard-media img")]
      .filter(el => !el.closest(".hide"))
      .map(el => ({ el, thumb: el.currentSrc || el.src, full: el.dataset.full || el.currentSrc || el.src, file: el.dataset.file || "", alt: el.alt, title: el.closest("article").querySelector("h3").textContent }));
  };

  // Grow the picture out of its card
  const open = async shot => {
    items = collect(shot);
    index = Math.max(0, items.findIndex(it => it.el === shot));
    strip.innerHTML = items.map((it, n) => `<button aria-label="Show ${attr(it.title)}"><img src="${it.thumb}" alt="" loading="lazy"></button>`).join("");
    v.classList.toggle("single", items.length < 2);
    frame.style.opacity = "0";
    v.classList.add("open");
    document.body.style.overflow = "hidden";
    await show(index);
    const from = shot.getBoundingClientRect(), to = frame.getBoundingClientRect();
    animate(frame, [
      { transform: `translate(${from.left + from.width / 2 - (to.left + to.width / 2)}px, ${from.top + from.height / 2 - (to.top + to.height / 2)}px) scale(${from.width / to.width})`, opacity: .4 },
      { transform: "none", opacity: 1 }
    ], 460);
    frame.style.opacity = "";
    v.querySelector(".viewer-close").focus({ preventScroll: true });
  };

  // Shrink back into the card if it's on screen, otherwise fade out
  const close = async () => {
    if (!v.classList.contains("open") || busy) return;
    busy = true;
    v.classList.add("closing");
    const el = items[index]?.el, to = el?.getBoundingClientRect(), from = frame.getBoundingClientRect();
    const onScreen = to && to.width && to.bottom > 0 && to.top < innerHeight;
    // Keep the last frame until the viewer is hidden so nothing flashes
    const out = reduceMotion ? null : frame.animate(onScreen
      ? [{ transform: "none", opacity: 1 }, { transform: `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(${to.width / from.width})`, opacity: .3 }]
      : [{ transform: "none", opacity: 1 }, { transform: "scale(.92)", opacity: 0 }], { duration: 340, easing: ease, fill: "forwards" });
    if (out) await out.finished.catch(() => {});
    v.classList.remove("open", "closing");
    document.body.style.overflow = "";
    out?.cancel();
    busy = false;
    // Put keyboard focus back on the picture that is now showing in the viewer
    el?.focus({ preventScroll: true });
  };

  // Slide to the next or previous picture
  const go = async (dir, target) => {
    if (busy || items.length < 2) return;
    busy = true;
    const next = target ?? (index + dir + items.length) % items.length;
    // Slide the old picture out and hold it hidden until the new one is ready
    const out = reduceMotion ? null : frame.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-dir * 70}px)`, opacity: 0 }], { duration: 170, easing: ease, fill: "forwards" });
    if (out) await out.finished.catch(() => {});
    index = next;
    await show(index);
    const into = animate(frame, [{ transform: `translateX(${dir * 70}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], 300);
    out?.cancel();
    animate(v.querySelector(".viewer-caption"), [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], 300);
    await into;
    busy = false;
  };

  document.addEventListener("click", e => {
    const shot = e.target.closest(".pcard-media img, .ccard-media img");
    if (shot && !v.classList.contains("open")) return open(shot);
    if (!v.classList.contains("open")) return;
    const thumb = e.target.closest(".viewer-strip button");
    if (thumb) { const n = [...strip.children].indexOf(thumb); if (n !== index) go(n > index ? 1 : -1, n); return; }
    if (e.target.closest(".prev")) return go(-1);
    if (e.target.closest(".next")) return go(1);
    if (e.target.closest(".viewer-close") || !e.target.closest(".viewer-img, .viewer-caption a")) close();
  });

  addEventListener("keydown", e => {
    // Enter or Space on a focused card picture opens it
    if (!v.classList.contains("open")) {
      const shot = e.target.closest?.(".pcard-media img, .ccard-media img");
      if (shot && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(shot); }
      return;
    }
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "Tab") {
      // Keep Tab inside the viewer while it is open
      const stops = [...v.querySelectorAll("button, a[href]")].filter(el => !el.hidden && el.offsetParent !== null);
      const first = stops[0], last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!v.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe left or right on phones
  let startX = null;
  v.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  v.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50 && !e.target.closest(".viewer-strip")) go(dx < 0 ? 1 : -1);
  });

  addEventListener("resize", () => { if (v.classList.contains("open")) fit(); });
}

// Slide sections up as they scroll into view
function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

// Start the hero animation once fonts are ready
function playIntro() {
  const done = () => document.documentElement.classList.add("loaded");
  document.fonts.ready.then(done);
  setTimeout(done, 900);
}

// Pulse a teal ring around something so the eye finds it
const spotlight = el => play(el, [
  { boxShadow: "0 0 0 0 rgba(82, 171, 152, .7)", transform: "scale(1)" },
  { boxShadow: "0 0 0 12px rgba(82, 171, 152, .25)", transform: "scale(1.025)", offset: .4 },
  { boxShadow: "0 0 0 0 rgba(82, 171, 152, 0)", transform: "scale(1)" }
], { duration: 1100 });

// Highlight what a button jumps to: the contact card, or a project opened from another page
function setupJumpHighlights() {
  document.addEventListener("click", e => {
    if (!e.target.closest('a[href="#contact"]')) return;
    // Wait for the smooth scroll to reach the footer first
    setTimeout(() => spotlight(document.querySelector(".mail-card")), reduceMotion ? 0 : 700);
  });
  const target = location.hash.startsWith("#project-") && document.getElementById(location.hash.slice(1));
  if (target) {
    setTimeout(() => {
      target.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(() => spotlight(target), reduceMotion ? 0 : 600);
    }, 250);
  }
}

// Mobile menu
function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  // Each link's place in the list staggers the menu animation
  nav.querySelectorAll("a").forEach((a, i) => a.style.setProperty("--i", i));
  const set = open => {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  matchMedia("(min-width: 921px)").addEventListener("change", e => { if (e.matches) set(false); });
}

// Fade out before moving to another page
function setupPageTransitions() {
  if (reduceMotion) return;
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!/\.html(#.*)?$/.test(a.getAttribute("href")) || (a.pathname === location.pathname && a.hash)) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => location.href = a.href, 180);
  });
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));
}

// Start everything once the page loads
document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  renderCredStrip();
  renderHome();
  renderCaps();
  renderProjectsPage();
  renderCertsPage();
  renderExperience();
  renderResume();
  renderPortraits();
  setupViewer();
  setupTheme();
  setupCopy();
  startClocks();
  setupMenu();
  setupJumpHighlights();
  setupReveal();
  setupPageTransitions();
  playIntro();
});
