import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_ORIGIN = (
  process.env.SITE_ORIGIN || 'https://yalcinkayadeniz.github.io'
).replace(/\/+$/, '');

function normalizeBasePath(raw) {
  if (!raw || raw === '.' || raw === './') return '/';
  const withLead = raw.startsWith('/') ? raw : `/${raw}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

const BASE_PATH = normalizeBasePath(process.env.VITE_BASE_PATH || '/');

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pageUrl(subpath = '') {
  const cleaned = subpath.replace(/^\/+|\/+$/g, '');
  return cleaned ? `${BASE_PATH}${cleaned}/` : BASE_PATH;
}

function fullCanonical(subpath = '') {
  return `${SITE_ORIGIN}${pageUrl(subpath)}`;
}

async function loadPortfolioData() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dy-prerender-'));
  const entryFile = path.join(tempDir, 'entry.ts');
  const outFile = path.join(tempDir, 'bundle.mjs');

  fs.writeFileSync(
    entryFile,
    `
export * from ${JSON.stringify(path.join(ROOT_DIR, 'src/data/profile.ts'))};
export * from ${JSON.stringify(path.join(ROOT_DIR, 'src/data/projects.ts'))};
export * from ${JSON.stringify(path.join(ROOT_DIR, 'src/data/competences.ts'))};
export * from ${JSON.stringify(path.join(ROOT_DIR, 'src/data/relations.ts'))};
`,
    'utf8'
  );

  await esbuild({
    entryPoints: [entryFile],
    outfile: outFile,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    define: {
      'process.env.VITE_BASE_PATH': JSON.stringify(BASE_PATH),
      'import.meta.env.BASE_URL': JSON.stringify(BASE_PATH),
    },
  });

  const mod = await import(`${pathToFileURL(outFile).href}?t=${Date.now()}`);
  fs.rmSync(tempDir, { recursive: true, force: true });
  return mod;
}

function renderShell({
  title,
  description,
  subpath,
  bodyHtml,
  templateHtml,
  profile,
  contactLinks,
}) {
  const navLinks = [
    { label: 'Accueil', href: pageUrl('') },
    { label: 'Projets & Alternance', href: pageUrl('projets') },
    { label: 'Compétences', href: pageUrl('competences') },
    { label: 'Contact / CV', href: pageUrl('contact') },
  ];

  const wrappedBody = `
<div class="ssg-fallback" style="min-height:100vh;background:#070504;color:#f5f2ed;font-family:Inter,system-ui,sans-serif;padding:32px 20px;max-width:1120px;margin:0 auto;line-height:1.65;">
  <header style="border-bottom:1px solid rgba(255,255,255,0.14);padding-bottom:18px;margin-bottom:28px;">
    <p style="font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#e2c08a;margin:0 0 8px 0;">
      ${esc(profile.fullName)} · ${esc(profile.formation)} · ${esc(profile.alternance.company)}
    </p>
    <nav aria-label="Navigation principale" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
      ${navLinks
        .map(
          (item) =>
            `<a href="${esc(item.href)}" style="color:#ffffff;text-decoration:none;border:1px solid rgba(255,255,255,0.2);border-radius:999px;padding:6px 14px;font-size:14px;">${esc(item.label)}</a>`
        )
        .join('\n      ')}
      <a href="${esc(contactLinks.cvUrl)}" style="color:#070504;background:#e2c08a;text-decoration:none;border-radius:999px;padding:6px 14px;font-size:14px;font-weight:600;">CV (PDF)</a>
    </nav>
  </header>
  <main>
    ${bodyHtml}
  </main>
  <footer style="border-top:1px solid rgba(255,255,255,0.14);margin-top:42px;padding-top:18px;font-size:13px;color:#bcb6ad;">
    <p>© 2026 ${esc(profile.fullName)} · ${esc(profile.formation)} — ${esc(profile.parcours)} (${esc(profile.school)}) · ${esc(profile.alternance.department)}</p>
    <p>Contact : <a href="mailto:${esc(contactLinks.email)}" style="color:#e2c08a;">${esc(contactLinks.email)}</a> · <a href="${esc(contactLinks.linkedinUrl)}" style="color:#e2c08a;">LinkedIn</a> · <a href="${esc(contactLinks.githubUrl)}" style="color:#e2c08a;">GitHub</a></p>
  </footer>
</div>`;

  const canonical = fullCanonical(subpath);
  let html = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${esc(title)}</title>`
  );

  const metaTags = `    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(canonical)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${esc(canonical)}" />`;

  html = html.replace('</head>', `${metaTags}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${wrappedBody}\n    </div>`
  );
  return html;
}

function writeRoutePage(subpath, html) {
  const cleaned = subpath.replace(/^\/+|\/+$/g, '');
  const targetPath = cleaned
    ? path.join(DIST_DIR, cleaned, 'index.html')
    : path.join(DIST_DIR, 'index.html');
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, 'utf8');
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template introuvable : ${templatePath}. Lancez vite build d'abord.`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf8');

  const data = await loadPortfolioData();
  const {
    CONTACT_LINKS,
    PROFILE_DATA,
    TIMELINE_ITEMS,
    TOOL_TAGS,
    PROJECTS,
    COMPETENCE_BLOCKS,
    AC_FICHES,
    BUT3_BLOCKS,
    getProjectsForAc,
    getAcsForProject,
  } = data;

  const sitemapRoutes = [];

  // 1. Accueil (/ et /accueil/)
  const homeBody = `
    <h1>${esc(PROFILE_DATA.fullName)} — Automatisme, Électronique &amp; Systèmes Critiques</h1>
    <p>${esc(PROFILE_DATA.formation)} · ${esc(PROFILE_DATA.parcours)} · ${esc(PROFILE_DATA.school)}</p>
    <p><strong>Alternance :</strong> ${esc(PROFILE_DATA.alternance.company)} — ${esc(PROFILE_DATA.alternance.department)}, ${esc(PROFILE_DATA.alternance.service)}.</p>
    <p><strong>Encadrement :</strong> Tuteur entreprise ${esc(PROFILE_DATA.supervision.companyTutor)} · Tutrice universitaire ${esc(PROFILE_DATA.supervision.universityTutor)}.</p>
    <p>${esc(PROFILE_DATA.objective)}</p>

    <h2>Parcours &amp; Formation</h2>
    <ul>
      ${TIMELINE_ITEMS.map(
        (item) =>
          `<li><strong>${esc(item.period)} — ${esc(item.title)}</strong> (${esc(item.organization)}, ${esc(item.location)}) : ${esc(item.description)}</li>`
      ).join('\n      ')}
    </ul>

    <h2>Projets &amp; Réalisations (${PROJECTS.length})</h2>
    <ul>
      ${PROJECTS.map(
        (p) =>
          `<li><a href="${esc(pageUrl(`projets/${p.id}`))}" style="color:#e2c08a;">${esc(p.indexLabel)} · ${esc(p.title)}</a> (${esc(p.subtitle)}) — ${esc(p.summary)}</li>`
      ).join('\n      ')}
    </ul>

    <h2>Fiches Compétences AC validées (${AC_FICHES.length})</h2>
    <ul>
      ${AC_FICHES.map(
        (ac) =>
          `<li><a href="${esc(pageUrl(`competences/${ac.code}`))}" style="color:#e2c08a;">${esc(ac.code)} — ${esc(ac.title)}</a> (${esc(ac.levelLabel)} · ${esc(ac.evaluationDisplay)})</li>`
      ).join('\n      ')}
    </ul>
  `;

  const homeHtml = renderShell({
    title: 'YALCINKAYA Deniz — Portfolio BUT 3 GEII · Automatisme & Électronique',
    description:
      'Portfolio officiel de Deniz YALCINKAYA, étudiant en BUT 3 GEII Parcours AII à l’IUT de Toulon et alternant chez Naval Group (Base navale de Toulon, Département 2EA).',
    subpath: '',
    bodyHtml: homeBody,
    templateHtml,
    profile: PROFILE_DATA,
    contactLinks: CONTACT_LINKS,
  });

  writeRoutePage('', homeHtml);
  writeRoutePage('accueil', homeHtml);
  sitemapRoutes.push('');

  // 2. Projets & Alternance (/projets/)
  const renderProjectGroup = (heading, category) => {
    const items = PROJECTS.filter((p) => p.category === category);
    return `
      <h2>${esc(heading)} (${items.length})</h2>
      <ul>
        ${items
          .map(
            (p) => `
          <li style="margin-bottom:14px;">
            <a href="${esc(pageUrl(`projets/${p.id}`))}" style="color:#e2c08a;font-weight:600;">${esc(p.indexLabel)} · ${esc(p.title)}</a> (${esc(p.subtitle)} · ${esc(p.year)})<br/>
            <span>${esc(p.summary)}</span><br/>
            <span>Compétences AC : ${p.acCodes
              .map(
                (code) =>
                  `<a href="${esc(pageUrl(`competences/${code}`))}" style="color:#ffffff;">${esc(code)}</a>`
              )
              .join(' · ')}</span>
          </li>`
          )
          .join('\n')}
      </ul>
    `;
  };

  const projectsBody = `
    <h1>Projets SAÉ, Alternance Naval Group &amp; Projets Personnels</h1>
    <p>Retrouvez l'ensemble des 5 projets universitaires (SAÉ IUT de Toulon), 3 missions industrielles chez Naval Group (Base navale de Toulon) et 2 réalisations personnelles (installation photovoltaïque 3 kW et afficheur ESP32).</p>
    ${renderProjectGroup('Projets Universitaires (SAÉ — IUT de Toulon)', 'sae')}
    ${renderProjectGroup('Alternance — Naval Group (Base navale de Toulon)', 'naval')}
    ${renderProjectGroup('Projets Personnels (Énergie Solaire 3 kW & IoT ESP32)', 'perso')}
  `;

  writeRoutePage(
    'projets',
    renderShell({
      title: 'Projets & Alternance — YALCINKAYA Deniz · Portfolio BUT 3 GEII',
      description:
        '5 SAÉ IUT de Toulon, 3 missions d’alternance chez Naval Group Toulon (FDI, SNA Rubis, CMT Andromède, FLF Aconit) et 2 projets personnels solaire/ESP32.',
      subpath: 'projets',
      bodyHtml: projectsBody,
      templateHtml,
      profile: PROFILE_DATA,
      contactLinks: CONTACT_LINKS,
    })
  );
  sitemapRoutes.push('projets');

  // 3. Études de cas Projets (/projets/<id>/)
  for (const project of PROJECTS) {
    const linkedAcs = getAcsForProject(project.id);
    const projectBody = `
      <p><a href="${esc(pageUrl('projets'))}" style="color:#e2c08a;">← Retour aux Projets &amp; Alternance</a> · ${esc(project.indexLabel)} / ${PROJECTS.length}</p>
      <h1>${esc(project.title)}</h1>
      <p><strong>${esc(project.subtitle)}</strong> · ${esc(project.year)} · ${esc(project.tag)}</p>
      <p>${esc(project.summary)}</p>

      <h2>01 · Contexte &amp; Enjeux</h2>
      <p>${esc(project.context)}</p>

      <h2>02 · Réalisation &amp; Architecture</h2>
      <ul>
        ${project.realization.map((step) => `<li>${esc(step)}</li>`).join('\n        ')}
      </ul>
      <p><strong>Outils :</strong> ${esc(project.tools.join(', '))}</p>

      <h2>03 · Preuves &amp; Mesures</h2>
      <ul>
        ${project.proofsHighlights.map((h) => `<li>${esc(h)}</li>`).join('\n        ')}
      </ul>
      ${
        project.metrics?.length
          ? `<p><strong>Indicateurs :</strong> ${project.metrics.map((m) => `${esc(m.label)} : ${esc(m.value)}`).join(' · ')}</p>`
          : ''
      }
      ${
        project.gallery.length
          ? `<ul>${project.gallery.map((img) => `<li>${esc(img.caption)} (<a href="${esc(img.src)}" style="color:#e2c08a;">image</a>)</li>`).join('')}</ul>`
          : ''
      }

      <h2>04 · Compétences mobilisées (Fiches AC)</h2>
      <ul>
        ${linkedAcs
          .map(
            (ac) =>
              `<li><a href="${esc(pageUrl(`competences/${ac.code}`))}" style="color:#e2c08a;">${esc(ac.code)} — ${esc(ac.title)}</a> (${esc(ac.evaluationDisplay)})</li>`
          )
          .join('\n        ')}
      </ul>
    `;

    const subpath = `projets/${project.id}`;
    writeRoutePage(
      subpath,
      renderShell({
        title: `${project.title} — YALCINKAYA Deniz`,
        description: project.summary,
        subpath,
        bodyHtml: projectBody,
        templateHtml,
        profile: PROFILE_DATA,
        contactLinks: CONTACT_LINKS,
      })
    );
    sitemapRoutes.push(subpath);
  }

  // 4. Compétences (/competences/)
  const competencesBody = `
    <h1>Référentiel de Compétences BUT GEII (Parcours AII) — 16 Fiches AC</h1>
    <p>Chaque Apprentissage Critique (AC) relie ses traces/preuves, les projets associés, une auto-évaluation justifiée et des axes d'amélioration.</p>

    <h2>Blocs validés (BUT 1 &amp; BUT 2)</h2>
    ${COMPETENCE_BLOCKS.map(
      (block) => `
      <section style="margin-bottom:20px;">
        <h3>${esc(block.title)} (${esc(block.butLevel)} · ${esc(block.evalRange)})</h3>
        <p>${esc(block.subtitle)}</p>
        <ul>
          ${block.acCodes
            .map((code) => {
              const ac = AC_FICHES.find((a) => a.code === code);
              return ac
                ? `<li><a href="${esc(pageUrl(`competences/${ac.code}`))}" style="color:#e2c08a;">${esc(ac.code)} — ${esc(ac.title)}</a> · Auto-évaluation : ${esc(ac.evaluationDisplay)}</li>`
                : '';
            })
            .join('\n          ')}
        </ul>
      </section>`
    ).join('\n')}

    <h2>Projection BUT 3 — Parcours AII (En cours · 2026–2027)</h2>
    ${BUT3_BLOCKS.map(
      (b) => `
      <section style="margin-bottom:14px;">
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.subtitle)}</p>
        <ul>
          ${b.acTargets.map((t) => `<li><strong>${esc(t.code)}</strong> : ${esc(t.title)}</li>`).join('\n          ')}
        </ul>
      </section>`
    ).join('\n')}

    <h2>Outils &amp; Technologies maîtrisés</h2>
    <ul>
      ${TOOL_TAGS.map((tool) => `<li><strong>${esc(tool.label)}</strong> (${esc(tool.category)}) : ${esc(tool.description)}</li>`).join('\n      ')}
    </ul>
  `;

  writeRoutePage(
    'competences',
    renderShell({
      title: 'Compétences & 16 Fiches AC — YALCINKAYA Deniz · BUT GEII',
      description:
        'Référentiel BUT GEII Parcours AII (Concevoir, Vérifier, Maintenir, Intégrer) : 16 fiches AC validées BUT1/BUT2 avec preuves, auto-évaluation et projection BUT 3.',
      subpath: 'competences',
      bodyHtml: competencesBody,
      templateHtml,
      profile: PROFILE_DATA,
      contactLinks: CONTACT_LINKS,
    })
  );
  sitemapRoutes.push('competences');

  // 5. Fiches AC Niveau 3 (/competences/<acCode>/)
  for (const ac of AC_FICHES) {
    const linkedProjects = getProjectsForAc(ac.code);
    const acBody = `
      <p><a href="${esc(pageUrl('competences'))}" style="color:#e2c08a;">← Retour aux Compétences</a> · ${esc(ac.levelLabel)} · ${esc(ac.butLevel)}</p>
      <h1>${esc(ac.code)} — ${esc(ac.title)}</h1>
      <p><strong>Auto-évaluation :</strong> ${esc(ac.evaluationDisplay)}</p>

      <h2>01 · Traces &amp; Preuves</h2>
      ${ac.traces
        .map(
          (trace) => `
        <article style="margin-bottom:14px;">
          <h3>${esc(trace.label)} (${esc(trace.context)} · ${
            trace.score !== null && trace.score !== undefined
              ? `${trace.score} %`
              : 'À définir'
          })</h3>
          <p>${esc(trace.description)}</p>
          <p><strong>Axe d'amélioration :</strong> ${esc(trace.improvementAxis)}</p>
        </article>`
        )
        .join('\n')}

      <h2>02 · Projets liés</h2>
      <ul>
        ${linkedProjects
          .map(
            (p) =>
              `<li><a href="${esc(pageUrl(`projets/${p.id}`))}" style="color:#e2c08a;">${esc(p.indexLabel)} · ${esc(p.title)}</a> (${esc(p.subtitle)})</li>`
          )
          .join('\n        ')}
      </ul>

      <h2>03 · Auto-évaluation justifiée (${esc(ac.evaluationDisplay)})</h2>
      <p>${esc(ac.justification)}</p>

      <h2>04 · Axes d'amélioration</h2>
      <ul>
        ${ac.improvementAxes.map((axis) => `<li>${esc(axis)}</li>`).join('\n        ')}
      </ul>
    `;

    const subpath = `competences/${ac.code}`;
    writeRoutePage(
      subpath,
      renderShell({
        title: `${ac.code} · ${ac.title} — YALCINKAYA Deniz`,
        description: `${ac.code} (${ac.evaluationDisplay}) : ${ac.justification}`,
        subpath,
        bodyHtml: acBody,
        templateHtml,
        profile: PROFILE_DATA,
        contactLinks: CONTACT_LINKS,
      })
    );
    sitemapRoutes.push(subpath);
  }

  // 6. Contact / CV (/contact/)
  const contactBody = `
    <h1>Contact &amp; CV — YALCINKAYA Deniz</h1>
    <p>Toulon, France · ${esc(PROFILE_DATA.formation)} (${esc(PROFILE_DATA.parcours)}) · Alternant ${esc(PROFILE_DATA.alternance.company)}.</p>
    <ul>
      <li><strong>E-mail :</strong> <a href="mailto:${esc(CONTACT_LINKS.email)}" style="color:#e2c08a;">${esc(CONTACT_LINKS.email)}</a></li>
      <li><strong>LinkedIn :</strong> <a href="${esc(CONTACT_LINKS.linkedinUrl)}" style="color:#e2c08a;">${esc(CONTACT_LINKS.linkedinUrl)}</a></li>
      <li><strong>GitHub :</strong> <a href="${esc(CONTACT_LINKS.githubUrl)}" style="color:#e2c08a;">${esc(CONTACT_LINKS.githubUrl)}</a></li>
      <li><strong>CV (PDF) :</strong> <a href="${esc(CONTACT_LINKS.cvUrl)}" style="color:#e2c08a;">Télécharger ${esc(CONTACT_LINKS.cvDownloadName)}</a></li>
    </ul>
    <h2>Certifications, Langues &amp; Mobilité</h2>
    <ul>
      ${PROFILE_DATA.certifications.map((c) => `<li>${esc(c)}</li>`).join('\n      ')}
      <li>Langues : ${esc(PROFILE_DATA.languages.join(' · '))}</li>
      <li>Mobilité : ${esc(PROFILE_DATA.mobility)}</li>
    </ul>
  `;

  writeRoutePage(
    'contact',
    renderShell({
      title: 'Contact & CV — YALCINKAYA Deniz · Portfolio BUT 3 GEII',
      description: `Contacter Deniz YALCINKAYA (${CONTACT_LINKS.email}) ou télécharger le CV complet (PDF).`,
      subpath: 'contact',
      bodyHtml: contactBody,
      templateHtml,
      profile: PROFILE_DATA,
      contactLinks: CONTACT_LINKS,
    })
  );
  sitemapRoutes.push('contact');

  // 7. 404.html fallback (GitHub Pages serves this for any unmatched URL so React Router still works)
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), homeHtml, 'utf8');

  // 8. sitemap.xml & robots.txt
  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (route) => `  <url>
    <loc>${esc(fullCanonical(route))}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}${BASE_PATH}sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `[prerender] ${sitemapRoutes.length + 1} pages HTML pré-rendues (+ 404.html, sitemap.xml, robots.txt) pour BASE_PATH="${BASE_PATH}"`
  );
}

main().catch((err) => {
  console.error('[prerender] Erreur :', err);
  process.exit(1);
});
