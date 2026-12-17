// Static site generator. Run: node build.mjs
// `node build.mjs --dist` also copies the finished site into dist/ (what Vercel serves).
import { writeFileSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import * as C from "./content.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad = (n) => String(n).padStart(2, "0");
const { person: P, projects } = C;

/* ---------------------------------------------------------------- shell */

function page({ title, desc, base, body, bodyClass = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" type="image/svg+xml" href="${base}assets/favicon.svg">
<link rel="icon" type="image/png" sizes="192x192" href="${base}assets/icons/icon-192.png">
<link rel="apple-touch-icon" sizes="180x180" href="${base}assets/icons/apple-touch-icon.png">
<link rel="manifest" href="${base}assets/site.webmanifest">
<meta name="apple-mobile-web-app-title" content="Sam Lum">
<meta name="theme-color" content="#f3f0e8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}css/site.css">
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
${header(base)}
<main id="main">
${body}
</main>
${footer(base)}
<div class="readout" aria-hidden="true"><span id="rx">X 0000</span><span id="ry">Y 0000</span></div>
<div class="preview" aria-hidden="true"><img alt=""></div>
<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" hidden>
  <button class="lightbox-close" aria-label="Close">Close ✕</button>
  <figure><img alt=""><figcaption></figcaption></figure>
</div>
<script src="${base}js/site.js" defer></script>
</body>
</html>
`;
}

function header(base) {
  const home = base ? `${base}index.html` : "";
  return `<header class="topbar">
  <a class="mark" href="${home || "#top"}" aria-label="Sam Lum — home">
    <span class="mark-box">SL</span><span class="mark-name">Sam Lum</span>
  </a>
  <nav class="nav" aria-label="Primary">
    <a href="${home}#work">Work</a>
    <a href="${home}#experience">Experience</a>
    <a href="${home}#about">About</a>
    <a href="${home}#contact">Contact</a>
  </nav>
  <div class="topbar-right">
    <a class="btn btn-ink btn-sm" href="${base}${P.resume}" target="_blank" rel="noopener">Résumé <span aria-hidden="true">↗</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu">
      <span class="menu-label">Menu</span><span class="menu-icon" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
  <nav aria-label="Mobile">
    <a href="${home}#work"><span class="mono">01</span>Work</a>
    <a href="${home}#experience"><span class="mono">02</span>Experience</a>
    <a href="${home}#toolbox"><span class="mono">03</span>Toolbox</a>
    <a href="${home}#about"><span class="mono">04</span>About</a>
    <a href="${home}#references"><span class="mono">05</span>References</a>
    <a href="${home}#contact"><span class="mono">06</span>Contact</a>
  </nav>
  <div class="mm-foot">
    <a href="${P.phoneHref}"><span class="mono">Phone / text</span>${esc(P.phone)}</a>
    <a href="mailto:${P.email}"><span class="mono">Email</span>${esc(P.email)}</a>
    <a href="${P.linkedin}" target="_blank" rel="noopener"><span class="mono">LinkedIn</span>sam-lum ↗</a>
  </div>
</div>`;
}

function footer(base) {
  const year = new Date().getFullYear();
  return `<footer class="titleblock-foot">
  <div class="tb-grid">
    <div class="tb-cell tb-big"><span class="tb-k">Drawn by</span><span class="tb-v">${esc(P.name)}</span></div>
    <div class="tb-cell"><span class="tb-k">Discipline</span><span class="tb-v">${esc(P.discipline)}</span></div>
    <div class="tb-cell"><span class="tb-k">Institution</span><span class="tb-v">${esc(P.school)}</span></div>
    <div class="tb-cell"><span class="tb-k">Contact</span><span class="tb-v"><a href="mailto:${P.email}">${esc(P.email)}</a></span></div>
    <div class="tb-cell"><span class="tb-k">Links</span><span class="tb-v"><a href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${base}${P.resume}" target="_blank" rel="noopener">Résumé</a></span></div>
    <div class="tb-cell"><span class="tb-k">Rev / Date</span><span class="tb-v">C · ${year}</span></div>
  </div>
  <p class="tb-note">Hand-built with HTML, CSS and a little JavaScript. No frameworks were harmed.</p>
</footer>`;
}

/* ---------------------------------------------------------------- home */

function home() {
  const base = "";
  const rows = projects
    .map(
      (p, i) => `<li class="work-row reveal">
      <a href="work/${p.slug}.html" data-preview="${p.cover}">
        <span class="wr-no">${pad(i + 1)}</span>
        <span class="wr-title">${esc(p.title)}</span>
        <span class="wr-disc">${esc(p.discipline)}</span>
        <span class="wr-when">${esc(p.when)}</span>
        <span class="wr-arrow" aria-hidden="true">→</span>
        <span class="wr-sum">${esc(p.summary)}</span>
        <img class="wr-thumb" src="${p.cover}" alt="" loading="lazy">
      </a>
    </li>`
    )
    .join("\n");

  const featured = projects.slice(0, 3)
    .map(
      (p, i) => `<a class="feat reveal" href="work/${p.slug}.html" style="--d:${i * 80}ms">
      <div class="feat-img ${p.coverFit === "contain" && !p.card ? "is-contain" : ""}"><img src="${p.card ? p.card.src : p.cover}" alt="${esc(p.title)} cover" loading="lazy"${p.card ? ` style="--z:${p.card.zoom};transform-origin:${p.card.pos}"` : ""}></div>
      <div class="feat-body">
        <span class="mono">${pad(i + 1)} / ${esc(p.discipline)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        ${p.highlight ? `<div class="feat-stat"><b>${esc(p.highlight.value)}</b><span>${esc(p.highlight.label)}</span></div>` : ""}
      </div>
    </a>`
    )
    .join("\n");

  const exp = C.experience
    .map(
      (e) => `<li class="exp reveal">
      <div class="exp-when mono">${esc(e.when)}</div>
      <div class="exp-main">
        <h3>${esc(e.org)}</h3>
        <p class="exp-role">${esc(e.role)}</p>
        <p>${esc(e.text)}</p>
        ${e.link ? `<a class="link-arrow" href="${e.link}">Read the case study →</a>` : ""}
      </div>
    </li>`
    )
    .join("\n");

  const skills = C.skillGroups
    .map(
      (g) => `<div class="spec reveal"><h4 class="mono">${esc(g.label)}</h4><ul>${g.skills
        .map((s) => `<li>${esc(s)}</li>`)
        .join("")}</ul></div>`
    )
    .join("\n");

  const certs = C.certifications
    .map((c) => `<li><span>${esc(c.name)}</span><span class="mono">${esc(c.issuer)}</span><span class="mono">${esc(c.date)}</span></li>`)
    .join("\n");

  const principles = C.principles
    .map((p, i) => `<li class="reveal"><span class="mono">${pad(i + 1)}</span><h4>${esc(p.title)}</h4><p>${esc(p.text)}</p></li>`)
    .join("\n");

  const refs = C.references
    .map(
      (r) => `<article class="ref reveal">
      <div class="ref-badge">${r.photo ? `<img src="${r.photo}" alt="${esc(r.name)}" loading="lazy">` : `<span>${r.initials}</span>`}</div>
      <div>
        <p class="mono">${esc(r.org)}</p>
        <h4>${esc(r.name)}</h4>
        <p class="ref-role">${esc(r.role)}</p>
        <p>${esc(r.text)}</p>
        <p class="ref-links">${r.links
          .map((l) => `<a href="${l.href}"${l.external ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)}</a>`)
          .join("")}</p>
      </div>
    </article>`
    )
    .join("\n");

  const marquee = C.tools.map((t) => `<span>${esc(t)}</span>`).join("<i>+</i>");

  const body = `
<section class="hero" id="top">
  <div class="hero-text">
    <p class="mono kicker"><span class="dot"></span>${esc(P.discipline)} · ${esc(P.school)} · Class of ${P.classOf}</p>
    <h1 class="hero-name"><span class="line"><span>Sam</span></span><span class="line"><span>Lum</span></span></h1>
    <p class="hero-lede">I take an idea from sketch to CAD to something you can hold — and then I check the numbers. Mechanical design, simulation, and hands-on builds, with a bias toward <em>automotive</em>.</p>
    <p class="hero-redline">Seeking a <span class="circled">Summer 2027 internship<svg viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path d="M8 40 C 20 8, 250 0, 290 26 C 305 48, 200 66, 110 64 C 40 62, 2 52, 14 30"/></svg></span> in mechanical engineering.</p>
    <div class="hero-cta">
      <a class="btn btn-red" href="#work">See the work <span aria-hidden="true">↓</span></a>
      <a class="btn btn-line" href="${P.resume}" target="_blank" rel="noopener">Résumé</a>
      <a class="btn btn-line" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </div>
  <div class="hero-side">
    <figure class="portrait">
      <span class="crop tl"></span><span class="crop tr"></span><span class="crop bl"></span><span class="crop br"></span>
      <img src="${P.headshot}" alt="Portrait of Sam Lum" width="1023" height="1537">
      <span class="dim dim-v mono" aria-hidden="true"><b>DETAIL A</b></span>
    </figure>
    <dl class="titleblock">
      <div><dt>Name</dt><dd>${esc(P.name)}</dd></div>
      <div><dt>School</dt><dd>${esc(P.school)}</dd></div>
      <div><dt>Class</dt><dd>${P.classOf}</dd></div>
      <div><dt>Focus</dt><dd>Design · CAD · FEA/CFD</dd></div>
      <div class="wide"><dt>Status</dt><dd><span class="pulse"></span>Open to Summer 2027 internships</dd></div>
    </dl>
  </div>
</section>

<div class="marquee" aria-label="Tools I use"><div class="marquee-track">${marquee}<i>+</i>${marquee}<i>+</i></div></div>

<section class="building reveal">
  <span class="pulse"></span>
  <p><span class="mono">Currently building</span> <b>${esc(C.building.title)}</b> — ${esc(C.building.text)}</p>
</section>

<section class="section" id="work">
  <header class="sec-head reveal">
    <p class="mono">§01 — Selected work</p>
    <h2>Recent projects, <em>checked against reality.</em></h2>
    <p class="sec-sub">Simulation validated against hand calcs and lab data, products taken to working prototypes, and field work where the tolerances are real.</p>
  </header>
  <div class="feat-grid">${featured}</div>
  <h3 class="mono index-label reveal">Full index — ${projects.length} sheets</h3>
  <ol class="work-index">${rows}</ol>
</section>

<section class="section section-alt" id="experience">
  <header class="sec-head reveal">
    <p class="mono">§02 — Experience</p>
    <h2>Office, field, and <em>game day.</em></h2>
  </header>
  <ol class="exp-list">${exp}</ol>
</section>

<section class="section" id="toolbox">
  <header class="sec-head reveal">
    <p class="mono">§03 — Toolbox</p>
    <h2>Bill of <em>materials.</em></h2>
  </header>
  <div class="spec-grid">${skills}</div>
  <h3 class="mono index-label reveal">Certifications</h3>
  <ul class="certs reveal">${certs}</ul>
</section>

<section class="section section-ink" id="about">
  <div class="about-grid">
    <header class="sec-head reveal">
      <p class="mono">§04 — About</p>
      <h2>Where the drawing <em>meets the dirt.</em></h2>
    </header>
    <div class="about-copy reveal">
      <p>My interest in engineering started less in a classroom and more next to a total station on a job site — seeing how a design on paper actually meets dirt, weather, and people's schedules. That gap is where I like working.</p>
      <p>At Virginia Tech that's meant CAD assemblies, sensor integration, 3D-printed prototypes, and lately FEA and CFD checked against hand calculations and lab data. Outside class it's been surveying, paving and excavation, and keeping a Division I soccer program's game day on schedule.</p>
      <p>I want to end up somewhere the tolerances actually matter. Automotive and aerospace appeal to me because the margin for error is small and the stakes are real — the same pressure that got me hooked on surveying and CAD in the first place.</p>
    </div>
  </div>
  <ol class="principles">${principles}</ol>
</section>

<section class="section" id="references">
  <header class="sec-head reveal">
    <p class="mono">§05 — References</p>
    <h2>People who've <em>seen the work.</em></h2>
  </header>
  <div class="refs">${refs}</div>
</section>

<section class="contact" id="contact">
  <p class="mono reveal">§06 — Contact</p>
  <h2 class="reveal">Let's build<br>something <em>real.</em></h2>
  <p class="contact-sub reveal">Text or a call is the fastest way to reach me. Email works too.</p>
  <div class="contact-links reveal">
    <a href="${P.phoneHref}"><span class="mono">Phone / text</span><b>${esc(P.phone)}</b></a>
    <a href="mailto:${P.email}"><span class="mono">Email</span><b>${esc(P.email)}</b></a>
    <a href="${P.linkedin}" target="_blank" rel="noopener"><span class="mono">LinkedIn</span><b>${esc(P.linkedinLabel)}</b></a>
    <a href="${P.resume}" target="_blank" rel="noopener"><span class="mono">Résumé</span><b>Download PDF ↗</b></a>
  </div>
</section>`;

  return page({
    title: "Sam Lum — Mechanical Engineering",
    desc: "Portfolio of Sam Lum, mechanical engineering student at Virginia Tech: design, CAD, FEA, CFD and hands-on builds.",
    base,
    body,
    bodyClass: "is-home",
  });
}

/* ---------------------------------------------------------------- case study */

function block(b, base) {
  const head =
    b.label || b.title
      ? `<header class="b-head">${b.label ? `<p class="mono">${esc(b.label)}</p>` : ""}${b.title ? `<h2>${esc(b.title)}</h2>` : ""}</header>`
      : "";
  switch (b.type) {
    case "text":
      return `<section class="b b-text reveal">${head}<div class="b-body">${b.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>`;
    case "list":
      return `<section class="b b-text reveal">${head}<div class="b-body">${b.body ? `<p>${esc(b.body)}</p>` : ""}<ul class="ticks">${b.items
        .map((i) => `<li>${esc(i)}</li>`)
        .join("")}</ul></div></section>`;
    case "table":
      return `<section class="b b-text reveal">${head}<div class="b-body">${b.body ? `<p>${esc(b.body)}</p>` : ""}<div class="table-wrap"><table><thead><tr>${b.head
        .map((h) => `<th>${esc(h)}</th>`)
        .join("")}</tr></thead><tbody>${b.rows
        .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div></div></section>`;
    case "cards":
      return `<section class="b reveal">${head}<ol class="cards">${b.items
        .map((c, i) => `<li><span class="mono">${pad(i + 1)}</span><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></li>`)
        .join("")}</ol></section>`;
    case "steps":
      return `<section class="b reveal">${head}<ol class="steps" style="--n:${b.items.length}">${b.items
        .map((s, i) => `<li><span class="mono">${pad(i + 1)}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`)
        .join("")}</ol></section>`;
    case "figures": {
      const cls = ["figs", `n${b.items.length}`, b.wide && "is-wide", b.dark && "is-dark", b.contain && "is-contain"]
        .filter(Boolean)
        .join(" ");
      return `<div class="${cls} reveal">${b.items
        .map(
          ([src, cap], i) =>
            `<figure><button class="fig-btn" data-full="${base}${src}" data-cap="${esc(cap)}" aria-label="Enlarge: ${esc(cap)}"><img src="${base}${src}" alt="${esc(cap)}" loading="lazy"></button><figcaption><span class="mono">Fig. ${
              i + 1
            }</span> ${esc(cap)}</figcaption></figure>`
        )
        .join("")}</div>`;
    }
  }
  return "";
}

function caseStudy(p, i) {
  const base = "../";
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const body = `
<article class="case">
  <header class="case-hero">
    <a class="back mono" href="../index.html#work">← All work</a>
    <p class="mono kicker"><span class="dot"></span>Sheet ${pad(i + 1)} of ${pad(projects.length)} · ${esc(p.discipline)} · ${esc(p.when)}</p>
    <h1>${esc(p.title)}</h1>
    <p class="case-lede">${esc(p.lede)}</p>
    <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  </header>
  <div class="case-cover ${p.coverFit === "contain" ? "is-contain" : ""}">
    <img src="${base}${p.cover}" alt="${esc(p.title)}">
  </div>
  <dl class="titleblock case-tb">
    ${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    ${p.highlight ? `<div class="hl"><dt>Headline</dt><dd><b>${esc(p.highlight.value)}</b> ${esc(p.highlight.label)}</dd></div>` : ""}
  </dl>
  <div class="case-body">
    ${p.blocks.map((b) => block(b, base)).join("\n")}
  </div>
  <nav class="pager" aria-label="More projects">
    <a href="${prev.slug}.html"><span class="mono">← Previous</span><b>${esc(prev.title)}</b></a>
    <a href="${next.slug}.html" class="next"><span class="mono">Next →</span><b>${esc(next.title)}</b></a>
  </nav>
</article>`;
  return page({ title: `${p.title} — Sam Lum`, desc: p.summary, base, body, bodyClass: "is-case" });
}

/* ---------------------------------------------------------------- write */

writeFileSync(join(root, "index.html"), home());
mkdirSync(join(root, "work"), { recursive: true });
projects.forEach((p, i) => writeFileSync(join(root, "work", `${p.slug}.html`), caseStudy(p, i)));
console.log(`Built index.html + ${projects.length} case studies.`);

if (process.argv.includes("--dist")) {
  const dist = join(root, "dist");
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist);
  for (const item of ["index.html", "work", "css", "js", "assets"]) {
    cpSync(join(root, item), join(dist, item), { recursive: true });
  }
  console.log("Copied site to dist/.");
}
