// Respect users who prefer less motion
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;

// Path back to the main folder ("" on the home page, "../" inside the html folder)
const root = document.body.dataset.root || "";

// Turn a file path from the main folder into a link that works on the current page
const url = path => /^(https?:|mailto:|\/)/.test(path) ? path : root + path;

// Pages shown in the header and footer
const pages = [
  { href: url("index.html"), label: "Home", id: "home" },
  { href: url("html/about.html"), label: "About", id: "about" },
  { href: url("html/experience.html"), label: "Experience", id: "experience" },
  { href: url("html/projects.html"), label: "Projects", id: "projects" },
  { href: url("html/resume.html"), label: "Resume", id: "resume" }
];

// Simple line icons used across the site
const iconPaths = {
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  spark: '<path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  grad: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.2L7 22l5-3 5 3-1.2-8.8"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M7 17L17 7M8 7h9v9"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  print: '<path d="M6 9V2h12v7"/><rect x="6" y="14" width="12" height="8"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/>'
};
const brandPaths = {
  github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
  linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>'
};

// Return an icon as SVG markup
function icon(name) {
  if (brandPaths[name]) return `<svg class="i fill" viewBox="0 0 24 24" aria-hidden="true">${brandPaths[name]}</svg>`;
  return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || ""}</svg>`;
}

// Pick an icon for each project category
const categoryIcon = { Web: "code", IT: "server", AI: "spark" };

// Gradient backgrounds for project thumbnails
const gradients = [
  "linear-gradient(135deg,#134e4a,#5eead4)",
  "linear-gradient(135deg,#1e1b4b,#818cf8)",
  "linear-gradient(135deg,#3b0764,#c084fc)",
  "linear-gradient(135deg,#0c4a6e,#38bdf8)",
  "linear-gradient(135deg,#312e81,#5eead4)"
];

// Lines shown in the home page terminal
const termLines = [
  '<span class="p">$</span> whoami',
  `<span class="s">${profile.name}</span> <span class="c">// ${profile.title}</span>`,
  '<span class="p">$</span> cat skills.json',
  '{ <span class="k">"core"</span>: [<span class="s">"IT Support"</span>, <span class="s">"Web Dev"</span>, <span class="s">"Networking"</span>],',
  '  <span class="k">"ai"</span>: [<span class="s">"Claude"</span>, <span class="s">"Claude Code"</span>, <span class="s">"Prompting"</span>] }',
  '<span class="p">$</span> status --hire',
  '<span class="p">✔</span> Available now. Let\'s talk!'
];

// Add the background, header, call-to-action and footer to every page
function renderChrome() {
  const current = document.body.dataset.page;
  const navLinks = pages.map(p => `<a href="${p.href}" class="${p.id === current ? "active" : ""}">${p.label}</a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="progress" id="progress"></div>
    <div class="bg" aria-hidden="true"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div></div>
    <div class="texture" aria-hidden="true"></div>
    <div class="cursor-glow" id="cursorGlow" aria-hidden="true"></div>
    <header class="site-header" id="siteHeader">
      <a href="${url("index.html")}" class="logo"><span class="logo-mark">${profile.initials}</span><span>luis<b>.</b>dev</span></a>
      <nav class="nav-links" id="navLinks">${navLinks}</nav>
      <a href="#contact" class="btn btn-primary btn-small header-cta">Hire Me</a>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle menu"><span></span><span></span></button>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <section class="cta-band" id="contact">
      <div class="cta-card reveal">
        <span class="kicker">Let's connect</span>
        <h2>Looking for someone who <span class="gradient-text">gets IT done</span>?</h2>
        <p>I'm open to full-time roles, internships and freelance work. Send me a message and I'll reply within a day.</p>
        <div class="cta">
          <a href="mailto:${profile.email}" class="btn btn-primary magnetic">${icon("mail")} Email Me</a>
          <a href="${url("html/resume.html")}" class="btn btn-ghost magnetic">${icon("user")} View Resume</a>
        </div>
      </div>
    </section>
    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${url("index.html")}" class="logo"><span class="logo-mark">${profile.initials}</span><span>luis<b>.</b>dev</span></a>
          <p>${profile.title}. Building reliable systems and clean web apps, powered by curiosity and AI.</p>
          <div class="socials" style="margin-top:0">
            <a href="${profile.github}" target="_blank" rel="noopener" aria-label="GitHub">${icon("github")}</a>
            <a href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon("linkedin")}</a>
            <a href="mailto:${profile.email}" aria-label="Email">${icon("mail")}</a>
          </div>
        </div>
        <div>
          <h4>Pages</h4>
          <ul>${pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:${profile.email}">${icon("mail")} Email</a></li>
            <li><a href="${profile.linkedin}" target="_blank" rel="noopener">${icon("linkedin")} LinkedIn</a></li>
            <li><a href="${profile.github}" target="_blank" rel="noopener">${icon("github")} GitHub</a></li>
          </ul>
        </div>
        <div>
          <h4>Status</h4>
          <ul>
            <li>${icon("pin")} ${profile.location}</li>
            <li class="ok">${profile.available ? "● Open to work" : "● Not looking right now"}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year"></span> ${profile.name}. Built with HTML, CSS, JavaScript &amp; Claude.</span>
        <button class="to-top" id="toTop">${icon("up")} Back to top</button>
      </div>
    </footer>`);

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("toTop").addEventListener("click", () => window.scrollTo({ top: 0 }));
}

// Folders where photos are dropped
const profileFolder = "assets/images/profile/";
const projectFolder = "assets/images/projects/";

// Turn a file name into a full image path (full paths and links are left as they are)
const imagePath = (name, folder) => url(name.includes("/") ? name : folder + name);

// Build project cards into a container (the icon shows if the screenshot is missing)
function projectCard(p, i) {
  const glyph = `<span class="glyph">${icon(categoryIcon[p.category] || "tools")}</span>`;
  const shot = p.image
    ? `<img src="${imagePath(p.image, projectFolder)}" alt="${p.title} screenshot" loading="lazy" onerror="this.remove()">`
    : "";
  return `
    <article class="project card reveal tilt" data-cat="${p.category}" data-text="${(p.title + " " + p.desc + " " + p.tags.join(" ")).toLowerCase().replace(/"/g, "&quot;")}">
      <div class="thumb" style="background:${gradients[i % gradients.length]}">${glyph}${shot}<span class="cat">${p.category}</span></div>
      <div class="p-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">${icon("github")} Code</a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${icon("ext")} Live Demo</a>` : ""}
        </div>
      </div>
    </article>`;
}

// Show featured projects on the home page
function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (grid) grid.innerHTML = projects.filter(p => p.featured).map(projectCard).join("");
}

// Show all projects with filters and search on the projects page
function renderProjectsPage() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = projects.map(projectCard).join("") + `
    <a href="${profile.github}" target="_blank" rel="noopener" class="card more-card reveal">
      <div><div class="icon-box">${icon("github")}</div><h3>More on GitHub</h3><p>See all my repositories and code</p></div>
    </a>`;

  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  const empty = document.getElementById("empty");
  const cats = ["All", ...new Set(projects.map(p => p.category))];
  let active = "All";
  filters.innerHTML = cats.map(c => `<button class="${c === "All" ? "active" : ""}" data-filter="${c}">${c}</button>`).join("");

  // Hide cards that don't match the filter or search text
  function apply() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    grid.querySelectorAll(".project").forEach(card => {
      const match = (active === "All" || card.dataset.cat === active) && card.dataset.text.includes(q);
      card.classList.toggle("hide", !match);
      if (match) shown++;
    });
    empty.classList.toggle("show", shown === 0);
  }

  filters.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    active = btn.dataset.filter;
    filters.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
    apply();
  });
  search.addEventListener("input", apply);
}

// Build skill cards with progress bars
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = skillGroups.map(g => `
    <div class="skill-card card reveal tilt ${g.featured ? "featured" : ""}">
      <h3><span class="icon-box">${icon(g.icon)}</span>${g.name}</h3>
      ${g.items.map(([name, level]) => `
        <div class="bar" data-level="${level}">
          <div class="bar-label"><span>${name}</span><b>${level}%</b></div>
          <div class="bar-track"><div class="bar-fill"></div></div>
        </div>`).join("")}
    </div>`).join("");
}

// Build the scrolling tools strip
function renderMarquee() {
  const track = document.getElementById("marqueeTrack");
  if (!track) return;
  const items = tools.map(t => `<span>${t}</span>`).join("");
  track.innerHTML = items + items;
}

// Build the experience page timeline
function renderExperience() {
  const work = document.getElementById("workList");
  if (!work) return;
  const item = e => `
    <div class="t-item card reveal">
      <div class="t-top"><h3>${e.title}</h3><span class="t-date">${e.date}</span></div>
      <p class="t-org">${e.org}${e.place ? " · " + e.place : ""}</p>
      ${e.points.length ? `<ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
    </div>`;
  work.innerHTML = experience.filter(e => e.type === "work").map(item).join("");
  document.getElementById("eduList").innerHTML = experience.filter(e => e.type === "education").map(item).join("");
  document.getElementById("certList").innerHTML = experience.filter(e => e.type === "cert").map(e => `
    <div class="cert card reveal">
      <span class="icon-box">${icon("award")}</span>
      <div><h3>${e.title}</h3><p>${e.org} · ${e.date}</p></div>
    </div>`).join("");
}

// Build the printable resume from the same data
function renderResume() {
  const paper = document.getElementById("paper");
  if (!paper) return;
  const entry = e => `
    <div class="r-item">
      <div class="r-head"><strong>${e.title}</strong><span>${e.date}</span></div>
      <div class="r-org">${e.org}${e.place ? ", " + e.place : ""}</div>
      ${e.points.length ? `<ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}
    </div>`;
  const contact = [
    [icon("mail"), profile.email],
    profile.phone && [icon("phone"), profile.phone],
    [icon("pin"), profile.location],
    [icon("github"), profile.github.replace("https://", "")],
    [icon("linkedin"), "LinkedIn"]
  ].filter(Boolean);

  paper.innerHTML = `
    <header>
      <h1>${profile.name}</h1>
      <div class="r-title">${profile.title}</div>
      <div class="r-contact">${contact.map(([ic, text]) => `<span>${ic} ${text}</span>`).join("")}</div>
    </header>
    <h2>Summary</h2>
    <p>${profile.summary}</p>
    <h2>Experience</h2>
    ${experience.filter(e => e.type === "work").map(entry).join("")}
    <h2>Education</h2>
    ${experience.filter(e => e.type === "education").map(entry).join("")}
    <h2>Skills</h2>
    <div class="r-skills">${skillGroups.map(g => `<div><b>${g.name}</b><p>${g.items.map(i => i[0]).join(", ")}</p></div>`).join("")}</div>
    <h2>Selected Projects</h2>
    ${projects.filter(p => p.featured).map(p => `<div class="r-item"><div class="r-head"><strong>${p.title}</strong><span>${p.tags.join(" · ")}</span></div><p>${p.desc}</p></div>`).join("")}
    <h2>Certifications</h2>
    <ul>${experience.filter(e => e.type === "cert").map(e => `<li><b>${e.title}</b>, ${e.org} (${e.date})</li>`).join("")}</ul>`;

  document.getElementById("printBtn").addEventListener("click", () => window.print());
  // Hide the download button on the live site until resume.pdf is uploaded
  const dl = document.querySelector("a[href$='resume.pdf']");
  if (dl && location.protocol.startsWith("http")) fetch(dl.href, { method: "HEAD" }).then(r => { if (!r.ok) dl.remove(); }).catch(() => {});
}

// Put your profile photo on top of the initials (initials stay if the photo is missing)
function renderAvatar() {
  if (!profile.photo) return;
  document.querySelectorAll(".avatar").forEach(box => {
    box.insertAdjacentHTML("beforeend", `<img src="${imagePath(profile.photo, profileFolder)}" alt="${profile.name}" onerror="this.remove()">`);
  });
}

// Open project screenshots full size when clicked
function setupLightbox() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="lightbox" id="lightbox" aria-hidden="true">
      <figure><img alt=""><figcaption></figcaption></figure>
      <button class="lb-close" aria-label="Close">&times;</button>
    </div>`);
  const box = document.getElementById("lightbox");
  const img = box.querySelector("img");
  const caption = box.querySelector("figcaption");
  const close = () => { box.classList.remove("open"); document.body.style.overflow = ""; };
  document.addEventListener("click", e => {
    const shot = e.target.closest(".thumb img");
    if (shot) {
      img.src = shot.src;
      img.alt = shot.alt;
      caption.textContent = shot.closest(".project").querySelector("h3").textContent;
      box.classList.add("open");
      document.body.style.overflow = "hidden";
    } else if (box.classList.contains("open") && !e.target.closest("figure img")) close();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

// Typing animation for the role text
function typeRoles() {
  const el = document.getElementById("typed");
  if (!el) return;
  if (reduceMotion) { el.textContent = roles[0]; return; }
  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!deleting && c === word.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
    c += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 45 : 90);
  })();
}

// Print the terminal lines one by one
function runTerminal() {
  const body = document.getElementById("termBody");
  if (!body) return;
  if (reduceMotion) { body.innerHTML = termLines.join("\n"); return; }
  let i = 0;
  (function next() {
    if (i >= termLines.length) return;
    body.innerHTML += (i ? "\n" : "") + termLines[i++];
    setTimeout(next, termLines[i - 1].includes("$") ? 700 : 350);
  })();
}

// Count numbers up from zero
function countUp(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  (function step(now) {
    const t = Math.min((now - start) / 1500, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

// Reveal elements, fill skill bars and run counters when they scroll into view
function setupObserver() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("visible");
      setTimeout(() => el.style.transitionDelay = "", 1200);
      el.querySelectorAll(".bar").forEach(bar => bar.querySelector(".bar-fill").style.width = bar.dataset.level + "%");
      el.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });
}

// 3D tilt effect on cards
function setupTilt() {
  if (reduceMotion || !canHover) return;
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });
}

// Buttons that gently follow the cursor
function setupMagnetic() {
  if (reduceMotion || !canHover) return;
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => btn.style.transform = "");
  });
}

// Cursor glow, scroll progress bar and header shadow
function setupScrollAndCursor() {
  const glow = document.getElementById("cursorGlow");
  const progress = document.getElementById("progress");
  const header = document.getElementById("siteHeader");
  if (!reduceMotion && canHover) {
    window.addEventListener("mousemove", e => {
      glow.style.opacity = 1;
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    header.classList.toggle("scrolled", scrollY > 30);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Mobile menu toggle
function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("navLinks");
  btn.addEventListener("click", () => { btn.classList.toggle("open"); menu.classList.toggle("open"); });
}

// Fade out before moving to another page
function setupPageTransitions() {
  if (reduceMotion) return;
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href$='.html']");
    if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => location.href = a.href, 220);
  });
  window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));
}

// Start everything once the page loads
document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  renderFeatured();
  renderProjectsPage();
  renderSkills();
  renderMarquee();
  renderExperience();
  renderResume();
  renderAvatar();
  setupLightbox();
  setupObserver();
  setupTilt();
  setupMagnetic();
  setupScrollAndCursor();
  setupMenu();
  setupPageTransitions();
  typeRoles();
  runTerminal();
});
