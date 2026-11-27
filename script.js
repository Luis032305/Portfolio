// Add, edit or remove your projects here (image is optional, leave "" to use the emoji)
const projects = [
  {
    title: "Personal Portfolio",
    desc: "This website. A responsive, animated portfolio built with plain HTML, CSS and JavaScript, with Claude used as an AI pair programmer.",
    category: "Web",
    tags: ["HTML", "CSS", "JavaScript"],
    emoji: "🚀",
    image: "",
    github: "https://github.com/Luis032305/Portfolio",
    live: ""
  },
  {
    title: "Inventory Management System",
    desc: "Sample project: replace with your own. A web app that tracks stock, suppliers and sales with role-based logins.",
    category: "Web",
    tags: ["PHP", "MySQL", "Bootstrap"],
    emoji: "📦",
    image: "",
    github: "",
    live: ""
  },
  {
    title: "Office Network Setup",
    desc: "Sample project: replace with your own. Planned and configured a small office LAN with VLANs, DHCP and a shared printer.",
    category: "IT",
    tags: ["Cisco Packet Tracer", "Networking"],
    emoji: "🖧",
    image: "",
    github: "",
    live: ""
  },
  {
    title: "AI Helpdesk Assistant",
    desc: "Sample project: replace with your own. A chatbot that answers common IT support questions using the Claude API.",
    category: "AI",
    tags: ["Claude API", "Python", "Prompt Design"],
    emoji: "🤖",
    image: "",
    github: "",
    live: ""
  },
  {
    title: "System Maintenance Scripts",
    desc: "Sample project: replace with your own. Scripts that automate backups, disk cleanup and update checks on Windows PCs.",
    category: "IT",
    tags: ["PowerShell", "Automation"],
    emoji: "⚙️",
    image: "",
    github: "",
    live: ""
  }
];

// Roles shown in the typing animation
const roles = ["IT Professional", "Web Developer", "Systems Troubleshooter", "AI-Assisted Builder"];

// Lines shown in the hero terminal
const termLines = [
  '<span class="p">$</span> whoami',
  '<span class="s">Luis Madlangbayan</span> <span class="c">// IT &amp; Web Developer</span>',
  '<span class="p">$</span> cat skills.json',
  '{ <span class="k">"core"</span>: [<span class="s">"IT Support"</span>, <span class="s">"Web Dev"</span>, <span class="s">"Networking"</span>],',
  '  <span class="k">"ai"</span>: [<span class="s">"Claude"</span>, <span class="s">"Claude Code"</span>, <span class="s">"Prompting"</span>] }',
  '<span class="p">$</span> status --hire',
  '<span class="p">✔</span> Available now. Let\'s talk!'
];

// Respect users who prefer less motion
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Gradient backgrounds for project thumbnails
const gradients = [
  "linear-gradient(135deg,#1e2a5a,#7c8cff)",
  "linear-gradient(135deg,#0f3b33,#7cf5c4)",
  "linear-gradient(135deg,#3d1640,#ff7ce0)",
  "linear-gradient(135deg,#3a2a0f,#ffd479)",
  "linear-gradient(135deg,#132b3f,#5ec8ff)"
];

// Build the project cards
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = projects.map((p, i) => `
    <article class="project reveal tilt" data-cat="${p.category}">
      <div class="thumb" style="background:${gradients[i % gradients.length]}">
        ${p.image ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy">` : `<span class="glyph">${p.emoji}</span>`}
        <span class="cat">${p.category}</span>
      </div>
      <div class="p-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">Code ↗</a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
        </div>
      </div>
    </article>`).join("");
}

// Build the filter buttons from project categories
function renderFilters() {
  const cats = ["All", ...new Set(projects.map(p => p.category))];
  const wrap = document.getElementById("filters");
  wrap.innerHTML = cats.map((c, i) => `<button class="${i === 0 ? "active" : ""}" data-filter="${c}">${c}</button>`).join("");
  wrap.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    wrap.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".project").forEach(card => {
      card.classList.toggle("hide", btn.dataset.filter !== "All" && card.dataset.cat !== btn.dataset.filter);
    });
  });
}

// Typing animation for the role text
function typeRoles() {
  const el = document.getElementById("typed");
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
      el.querySelectorAll(".bar").forEach(bar => bar.querySelector("i").style.setProperty("--w", bar.dataset.level + "%"));
      el.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });
}

// Show the percentage label on each skill bar
function labelBars() {
  document.querySelectorAll(".bar").forEach(bar => bar.querySelector("span").dataset.pct = bar.dataset.level + "%");
}

// 3D tilt effect on cards
function setupTilt() {
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });
}

// Buttons that gently follow the cursor
function setupMagnetic() {
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".magnetic").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => btn.style.transform = "");
  });
}

// Cursor glow, scroll progress, nav shrink and active link highlight
function setupScrollAndCursor() {
  const glow = document.getElementById("cursorGlow");
  const progress = document.getElementById("progress");
  const nav = document.getElementById("nav");
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));

  if (!reduceMotion) {
    window.addEventListener("mousemove", e => {
      glow.style.opacity = 1;
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (scrollY / max) * 100 + "%";
    nav.classList.toggle("scrolled", scrollY > 40);
    const current = sections.findLast(s => s && s.offsetTop - 200 <= scrollY);
    links.forEach(a => a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
  }, { passive: true });
}

// Mobile menu toggle
function setupMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("navLinks");
  btn.addEventListener("click", () => { btn.classList.toggle("open"); menu.classList.toggle("open"); });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { btn.classList.remove("open"); menu.classList.remove("open"); }));
}

// Start everything once the page loads
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderProjects();
  renderFilters();
  labelBars();
  setupObserver();
  setupTilt();
  setupMagnetic();
  setupScrollAndCursor();
  setupMenu();
  typeRoles();
  runTerminal();
});
