---
name: portfolio-design
description: Design system and rules for Luis Madlangbayan's portfolio site. Use before adding or changing any page, section, component, colour or animation in this repo, so new work matches the existing teal design in both light and dark mode and works on phones.
---

# Portfolio design system

Read this before changing anything visual. New work should look like it was always part of the site.

## Files

- `js/data.js`: all content (profile, skills, experience, certifications, projects). Add content here, not in HTML.
- `js/script.js`: builds the header, footer, cards and timelines from `data.js`. Shared header and footer live in `renderChrome()`.
- `css/style.css`: every style. Colour tokens are at the top.
- `index.html` is the home page. All other pages live in `html/` and set `data-root="../"` on `<body>`.
- Images go in `assets/images/profile`, `assets/images/projects` and `assets/images/certificates`.
- `assets/resume.pdf` is generated from the Resume page's print layout. After changing anything the resume shows, run `node tools/resume-pdf.mjs` so Download PDF matches Print.

## Colour

The palette is fixed. Never add a new hue.

| Token | Light | Role |
|---|---|---|
| `--teal` / `--band` | #2b6777 | Header, footer, featured skill card, callouts |
| `--soft` | #c8d8e4 | Alternate section band |
| `--surface` | #ffffff | Cards, page title sections, white section band |
| `--bg` | #f2f2f2 | Page background, home hero |
| `--sea` / `--accent` | #52ab98 | Buttons on teal, pills, highlights, status dots |

The header and footer are teal. Everything between them is light (in dark mode, dark). The home hero and the page title sections are light (`.mesh`); never make them teal.

Background texture: the user's interlocking line pattern, tiled at 520px. `--texture` points to `assets/images/texture-light.png` (faint teal lines) or `texture-dark.png` (faint mist lines) per theme. It sits on the page background, `.band-surface`, `.band-soft`, `.mesh` sections and the footer. Never swap it for dots, grids or network patterns.

The home hero's right side is the user's photo card (`.hero-photo`) with real certificate counts from `data.js`. Don't put a status panel or any fake dashboard there.

Rules:
- Use tokens only (`var(--ink)`, `var(--surface)` and so on). Never write a hex colour inside a component rule.
- Every token is defined three times: bare `:root` (light), the `prefers-color-scheme: dark` block and `:root[data-theme="dark"]`. When you add a token, add it to all three.
- Text on `--sea` buttons is dark (`#0f2a30`), never white, because white fails contrast.
- Highlight a word with the sea underline (`.mark`), not sea-coloured text, which fails contrast.
- No gradients for decoration. No glow, no blurred blobs, no glass effects.

## Type

- Headings: `--display` (Funnel Display), weight 600, `text-wrap: balance`.
- Body: `--sans` (Funnel Sans).
- Small labels, dates, IDs: `--mono` (IBM Plex Mono), used sparingly.
- Section openers use `.eyebrow` (small mono caps label) above an `h2`.

## Layout

- Pages are stacks of full-width bands: `.band` (page grey), `.band-soft` (mist), `.band-surface` (white). Alternate them so neighbouring sections differ. `.band-teal` is only for the footer.
- Content sits in `.wrap` (max 1200px).
- Cards are white with a 1px `--line` border and 18px radius. They lift 4px on hover. Use `.pcard` for projects and `.ccard` for certifications.
- Use flex or grid with `gap` for spacing, not margins between siblings.
- Only use numbered markers (01, 02) when the order really matters.

## Motion

- One signature moment per page at most: the sea underline drawing under "reliable" on the home page.
- Picture viewer (`setupViewer()` in `script.js`, `.viewer` in CSS): blurred page behind, picture grows out of the clicked card, red round close button on the picture's top-right corner, name and "Open original" below, arrow buttons, a thumbnail strip, Left/Right/Escape keys and swipe on phones. Card pictures grow slightly with a teal ring and a "View" tag on hover. Keep all of this when changing cards.
- Every button animates the content it reveals: filters and search (`swapCards()`: old cards fade out, matches cascade in), the mobile menu (links cascade in), the theme switch (circle spreads from the button), Copy buttons (pop and "Copied ✓"), `#contact` links and `#project-N` links (`spotlight()` ring on the target), and page title areas rise in on load. New buttons should follow the same pattern using `play()`.
- `.reveal` slides content up 18px as it scrolls in. Content stays readable before it moves (opacity never starts at 0).
- Everything must respect `prefers-reduced-motion`.

## Mobile

- Test every change at 390px wide. Nothing may scroll sideways.
- Under 920px the nav becomes a full-screen menu (`.menu-btn`). Under 600px every grid becomes one column.
- Tap targets are at least 40px tall.
- Give grid and flex children that hold text `min-width: 0`.

## Content

- Luis is an aspiring software engineer and BS Information Technology student. Lead with software engineering, and present IT coursework and certifications as support for it.
- Only state what is true. He has no formal work experience yet, so never invent jobs, skills, numbers or claims like "supported real users". Projects are mostly group school projects, and he was the main developer on every one of them; say both. When a fact is unknown (like a project year), leave it blank instead of guessing.
- His phone number is shown in the footer contact card and on the resume because he asked for it (set in `profile.phone`). Never put his home address on the site.
- Never mention AI, Claude or AI tools anywhere on the website: not in copy, skills, projects or the resume. Claude skills belong only in this `.claude` folder. The only exception is a real certificate's title, which is shown exactly as printed.
- Certificates: originals live in `assets/images/certificates`, previews in `previews/<same name>.thumb.jpg` (640px) and `.full.jpg` (1400px). Cards show the preview, the viewer shows the full preview, and "View PDF" opens the original. PDF previews are made by rendering page 1 with pdf.js in headless Edge.

## Avoid

These make the site look AI-generated: emoji as icons, gradient text, purple-blue gradients, glowing or blurred backgrounds, skill percentage bars, fake terminal windows, "Hi, I'm..." headings, counters like "100% willing to learn", the same heavy shadow on every block, and centring everything.

## Code style

- Plain HTML, CSS and JavaScript. No frameworks or build step.
- Keep comments to one short line.
- Check `node --check js/script.js` after editing scripts.
- The site sends a strict Content-Security-Policy (in `docker/nginx.conf.template` and `index.js`, keep both the same). Never use inline `<script>`, `on...=` handlers or `style=""` attributes; they are blocked. Use classes, `addEventListener`, `el.style.setProperty()` and `data-fail` on images for fallbacks. New outside hosts (fonts, embeds) must be added to the policy in both files.
