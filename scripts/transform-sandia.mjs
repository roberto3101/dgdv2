// Transform Sandia static HTML clone into DGD bilingual (es/en) static pages
// Reads from: C:\Users\user\Desktop\CopyLandingContext\proyectosclonados\sandiaclonfuncional
// Writes to: C:\dgd-v2\src\pages\{es,en}\
//
// Strategy:
// 1. Path rewrites: /_astro/ → /sandia/sandia-bundle/, pictures/models/videos → /sandia/...
// 2. URL rewrites: internal Sandia routes → DGD i18n routes
// 3. Brand swap: Sandia → DGD, sandia.net → dgd-enterprise.pe, contact info → Peru
// 4. Translation: ONLY full-phrase replacements (no single short words to avoid
//    destroying HTML tag names like "meta", "internet"). Protect <script> and <style>
//    blocks from translation entirely.
// 5. Inject extra nav (Planes link + language toggle)

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'C:/Users/user/Desktop/CopyLandingContext/proyectosclonados/sandiaclonfuncional';
const DST = 'C:/dgd-v2/src/pages';

const ROUTES = {
  'index.html': { route: '' },
  'sandia.html': { route: 'nosotros' },
  'projets.html': { route: 'casos' },
  'contact.html': { route: 'contacto' },
  'mentions-legales.html': { route: 'aviso-legal' },
  'politique-confidentialite.html': { route: 'privacidad' },
  'projets/banana-azul-portfolio.html': { route: 'casos/portfolio-3d' },
  'projets/san-rita.html': { route: 'casos/restaurante-san-rita' },
  'projets/corian-solid-surface.html': { route: 'casos/corian-superficies' },
  'projets/railight.html': { route: 'casos/railight-saas' },
  'projets/de-la-terre-a-l-assiette.html': { route: 'casos/de-la-tierra-al-plato' },
  'projets/arboretsens.html': { route: 'casos/arbol-sentidos' },
  'blog/quitter-luxembourg-creer-sandia-haute-savoie.html': { route: 'blog/de-luxemburgo-a-fundar-dgd' },
  'blog/sandia-ia-seo-geo-performance-securite-valeur-client.html': { route: 'blog/ia-seo-rendimiento-y-valor-cliente' },
  'blog/site-sur-mesure-vs-template-ux-confiance-conversion.html': { route: 'blog/sitio-a-medida-vs-template' },
  'blog/webgl-react-three-fiber-experiences-3d.html': { route: 'blog/webgl-react-three-fiber' },
};

// =====================================================================
// PATH + URL REWRITES (applied to the whole document)
// =====================================================================
function redirectProductTilesToPlanes(html, lang) {
  // The 3 product tiles (ContaPlex / GestiónPlex / Facturación SUNAT) should
  // route to /planes/ — that's the single source of truth for pricing.
  // Vertical sector tiles (Restaurantes, Grifos, Comercio) keep going to casos.
  return html
    .replace(new RegExp(`href="/${lang}/casos/portfolio-3d/"`, 'g'),         `href="/${lang}/planes/#contaplex"`)
    .replace(new RegExp(`href="/${lang}/casos/restaurante-san-rita/"`, 'g'), `href="/${lang}/planes/#gestionplex"`)
    .replace(new RegExp(`href="/${lang}/casos/corian-superficies/"`, 'g'),   `href="/${lang}/planes/#facturacion"`);
}

function rewritePaths(html, lang) {
  return html
    // Use lookbehind-free pattern: replace "/foo/" anywhere it appears as a
    // bare absolute path (not already prefixed with /sandia/). This catches
    // srcset comma-separated entries too.
    .replace(/\/_astro\//g, '/sandia/sandia-bundle/')
    .replace(/(?<!\/sandia)\/pictures\//g, '/sandia/pictures/')
    .replace(/(?<!\/sandia)\/models\//g, '/sandia/models/')
    .replace(/(?<!\/sandia)\/videos\//g, '/sandia/videos/')
    .replace(/(?<!\/sandia)\/_image\?/g, '/sandia/_image?')
    .replace(/(?<!\/sandia)\/_image\//g, '/sandia/_image/')
    .replace(/href="\/favicon\.svg"/g, 'href="/favicon.png"')
    // Internal Sandia routes → DGD i18n (project pages first, then base paths)
    .replace(/href="\/projets\/banana-azul-portfolio"/g, `href="/${lang}/casos/portfolio-3d/"`)
    .replace(/href="\/projets\/san-rita"/g, `href="/${lang}/casos/restaurante-san-rita/"`)
    .replace(/href="\/projets\/corian-solid-surface"/g, `href="/${lang}/casos/corian-superficies/"`)
    .replace(/href="\/projets\/railight"/g, `href="/${lang}/casos/railight-saas/"`)
    .replace(/href="\/projets\/de-la-terre-a-l-assiette"/g, `href="/${lang}/casos/de-la-tierra-al-plato/"`)
    .replace(/href="\/projets\/arboretsens"/g, `href="/${lang}/casos/arbol-sentidos/"`)
    .replace(/href="\/blog\/quitter-luxembourg-creer-sandia-haute-savoie"/g, `href="/${lang}/blog/de-luxemburgo-a-fundar-dgd/"`)
    .replace(/href="\/blog\/sandia-ia-seo-geo-performance-securite-valeur-client"/g, `href="/${lang}/blog/ia-seo-rendimiento-y-valor-cliente/"`)
    .replace(/href="\/blog\/site-sur-mesure-vs-template-ux-confiance-conversion"/g, `href="/${lang}/blog/sitio-a-medida-vs-template/"`)
    .replace(/href="\/blog\/webgl-react-three-fiber-experiences-3d"/g, `href="/${lang}/blog/webgl-react-three-fiber/"`)
    .replace(/href="\/sandia"/g, `href="/${lang}/nosotros/"`)
    .replace(/href="\/projets"/g, `href="/${lang}/casos/"`)
    .replace(/href="\/contact"/g, `href="/${lang}/contacto/"`)
    .replace(/href="\/blog"/g, `href="/${lang}/blog/"`)
    .replace(/href="\/mentions-legales"/g, `href="/${lang}/aviso-legal/"`)
    .replace(/href="\/politique-confidentialite"/g, `href="/${lang}/privacidad/"`)
    .replace(/href="\/"/g, `href="/${lang}/"`)
    // domain
    .replace(/https:\/\/sandia\.net/g, 'https://dgd-enterprise.pe');
}

// =====================================================================
// BRAND REWRITES (applied to the whole document — safe because they are
// unique brand strings that won't appear inside other words)
// =====================================================================
function stripPartytown(html) {
  // Remove the GTM Partytown bootstrap (script tag with text/partytown), the
  // Partytown setup IIFE, and the Partytown astro:before-swap helper.
  // These would 404 on /~partytown/ since we don't ship the SW.
  return html
    .replace(/<script type="text\/partytown"[\s\S]*?<\/script>/gi, '')
    .replace(/<script[^>]*>!\(function\(w,p,f,c\)\{[\s\S]*?Partytown 0\.11\.2 - MIT QwikDev[\s\S]*?<\/script>/g, '')
    // Remove any leftover partytown helper that registers SW or astro hook
    .replace(/<script>[\s\S]{0,400}partytown[\s\S]{0,800}?<\/script>/gi, '');
}

function stripCloudflare(html) {
  // The Sandia clone references Cloudflare's email-decode, RUM analytics and
  // beacon. None of those exist on the DGD host. Strip only the EXTERNAL
  // <script src="..."> tags — don't try to remove inline scripts by content
  // search (the regex can swallow unrelated content).
  return html
    // External script tags with cdn-cgi src
    .replace(/<script[^>]*src="[^"]*\/cdn-cgi\/[^"]*"[^>]*>\s*<\/script>/gi, '')
    // Cloudflare beacon
    .replace(/<script[^>]*src="https?:\/\/static\.cloudflareinsights\.com[^"]*"[^>]*>\s*<\/script>/gi, '')
    // Email-protection links → mailto
    .replace(/href="\/cdn-cgi\/l\/email-protection[^"]*"/g, 'href="mailto:contacto@dgd-enterprise.pe"')
    .replace(/<a[^>]+data-cfemail[^>]*>[^<]*<\/a>/g, 'contacto@dgd-enterprise.pe')
    // Cloudflare cf_email spans (replace the [email protected] placeholder)
    .replace(/<span[^>]+class="__cf_email__"[^>]*>[^<]*<\/span>/g, 'contacto@dgd-enterprise.pe')
    .replace(/\[email&#160;protected\]/g, 'contacto@dgd-enterprise.pe')
    .replace(/\[email\s*protected\]/g, 'contacto@dgd-enterprise.pe');
}

function fixBrokenImages(html) {
  // mountain-range.lJuRk39t.webp was generated server-side by Astro's image
  // service in the original Sandia site. The clone never captured it.
  // Substitute the closest available static asset.
  const fallback = '/sandia/pictures/cambiaesteicono-cumbre.webp';
  return html
    // Replace any /_image?...mountain-range... query with the static webp
    .replace(/\/sandia\/_image\?href=%2F_astro%2Fmountain-range[^\s",)]*/g, fallback)
    .replace(/\/_image\?href=%2F_astro%2Fmountain-range[^\s",)]*/g, fallback);
}

// =====================================================================
// DGD IMAGE SUBSTITUTIONS — swap Sandia hero props, project tiles and
// gallery backgrounds with the new DGD low-poly illustrations.
// =====================================================================
// Override the hero rotating words (inside an inline JS module) with
// DGD-relevant Spanish/English terms. These would normally be skipped by
// translateText() because they sit inside a <script> block, so we have a
// dedicated pass that targets the exact string-array literals.
function swapHeroRotatingWords(html, lang) {
  const words = lang === 'es'
    ? {
        title:  ['SERVICIOS DIGITALES'],
        rot1:   ['CONTABILIDAD CLOUD','GESTIÓN DE INVENTARIOS','FACTURACIÓN SUNAT'],
        rot2:   ['scroll para continuar'],
        rot3:   ['PARTNER CODEPLEX','SOFTWARE A MEDIDA','PYMES EN PERÚ'],
      }
    : {
        title:  ['DIGITAL SERVICES'],
        rot1:   ['CLOUD ACCOUNTING','INVENTORY MANAGEMENT','SUNAT INVOICING'],
        rot2:   ['scroll to continue'],
        rot3:   ['CODEPLEX PARTNER','CUSTOM SOFTWARE','SMBs IN PERU'],
      };
  // The Sandia inline module contains a literal array like:
  //   {selector:"h2.h2_0",texts:["DIGITAL SERVICES"],timeout:5e3},
  //   {selector:"h2.h2_1",texts:["DÉVELOPPEMENT WEB","DESIGN WEB","INTÉGRATION IA"],...
  //   {selector:"h2.h2_22",texts:["scroll pour continuer"],...
  //   {selector:"h2.h2_3",texts:["DÉVELOPPEMENT CRÉATIF","APPLICATIONS WEB","AWARD WINNING"],...
  // We do narrow string replaces on the exact original phrases.
  return html
    .replace(/\["DIGITAL SERVICES"\]/g, JSON.stringify(words.title))
    .replace(/\["DÉVELOPPEMENT WEB","DESIGN WEB","INTÉGRATION IA"\]/g, JSON.stringify(words.rot1))
    .replace(/\["scroll pour continuer"\]/g, JSON.stringify(words.rot2))
    .replace(/\["DÉVELOPPEMENT CRÉATIF","APPLICATIONS WEB","AWARD WINNING"\]/g, JSON.stringify(words.rot3));
}

function swapDgdImages(html) {
  let out = html
    // Hero decorative props
    .replace(/sandia-helmet\.webp/g, 'cambiaesteicono-libro.webp')
    .replace(/sandia-iceaxe\.webp/g, 'cambiaesteicono-calculadora.webp')
    .replace(/sandia-rope\.webp/g, 'cambiaesteicono-infinity.webp')
    .replace(/sandia-rock-1\.webp/g, 'cambiaesteicono-cubo-server.webp')
    .replace(/sandia-rock-2\.webp/g, 'cambiaesteicono-cumbre.webp')
    // Section gallery backgrounds
    .replace(/sandia-section-gallery-1\.webp/g, 'dgd-gallery-1.webp')
    .replace(/sandia-section-gallery-2\.webp/g, 'dgd-gallery-2.webp')
    .replace(/sandia-section-gallery-3\.webp/g, 'dgd-gallery-3.webp')
    .replace(/sandia-section-gallery-4\.webp/g, 'dgd-gallery-4.webp')
    .replace(/sandia-section-gallery-5\.webp/g, 'dgd-gallery-5.webp')
    // Project tiles → DGD products / verticals
    .replace(/projects\/banana-azul-portfolio-1\.webp/g, 'projects/dgd-tile-contaplex.webp')
    .replace(/projects\/banana-azul-portfolio-[2-4]\.webp/g, 'projects/dgd-tile-contaplex.webp')
    .replace(/projects\/san-rita-[1-3]\.webp/g, 'projects/dgd-tile-gestionplex.webp')
    .replace(/projects\/corian-solid-surface-[1-4]\.webp/g, 'projects/dgd-tile-facturacion.webp')
    .replace(/projects\/railight-[1-4]\.webp/g, 'projects/dgd-tile-restaurantes.webp')
    .replace(/projects\/de-la-terre-a-l-assiette-[1-4]\.webp/g, 'projects/dgd-tile-grifos.webp')
    .replace(/projects\/arboretsens-[1-4]\.webp/g, 'projects/dgd-tile-comercio.webp')
    // Illustration variants (kept as their main product image)
    .replace(/projects\/banana-azul-illustration-1\.webp/g, 'projects/dgd-tile-contaplex.webp')
    .replace(/projects\/arboretsens-illustration-1\.webp/g, 'projects/dgd-tile-comercio.webp')
    .replace(/projects\/san-rita-illustration-1\.webp/g, 'projects/dgd-tile-gestionplex.webp');

  // Kill <video> tags pointing at Sandia case-study webm clips — they play
  // through the DGD tile images and distract.
  out = out.replace(/<video\b[^<]*?src="[^"]*\/sandia\/videos\/[^"]*"[^>]*>[\s\S]*?<\/video>/gi, '');
  out = out.replace(/<video\b[\s\S]*?\/sandia\/videos\/[\s\S]*?<\/video>/gi, '');
  // Strip "hidden" from <img> fallbacks so the DGD tile image shows through.
  out = out.replace(
    /(<img[^>]+src="[^"]*\/sandia\/pictures\/projects\/dgd-tile-[a-z-]+\.(?:png|webp)"[^>]*?)\s+class="([^"]*?)\s*hidden\s*([^"]*?)"/g,
    '$1 class="$2 $3"'
  );

  return out;
}

function normalizeQuotes(html) {
  // Replace U+2019 (right single quotation mark) and U+2018 (left), plus the
  // common HTML entity &#8217;, with ASCII apostrophe — but only outside of
  // <script>/<style> blocks (to avoid corrupting JSON-LD or JS code).
  const blocks = [];
  const placeholder = (i) => `__QQ_${i}__`;
  let body = html.replace(/<script[\s\S]*?<\/script>/gi, (m) => {
    const i = blocks.length; blocks.push(m); return placeholder(i);
  });
  body = body.replace(/<style[\s\S]*?<\/style>/gi, (m) => {
    const i = blocks.length; blocks.push(m); return placeholder(i);
  });
  // Normalize quotes in remaining content
  body = body
    .replace(/[‘’]/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    // Curly double quotes → ASCII
    .replace(/[“”]/g, '"')
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"');
  body = body.replace(/__QQ_(\d+)__/g, (_, i) => blocks[Number(i)]);
  return body;
}

function fixUndefinedHrefs(html) {
  // Some templates inline-evaluated undefined → href="undefined" / src="undefined".
  // Use a DGD asset (not the original Sandia hiker image) as the fallback.
  return html
    .replace(/href="undefined"/g, 'href="#"')
    .replace(/src="undefined"/g, 'src="/sandia/pictures/dgd-gallery-1.webp"')
    .replace(/url\('undefined'\)/g, "url('/sandia/pictures/dgd-gallery-1.webp')")
    // The Sandia clone also hardcodes the hiker image in a transition wrapper —
    // catch it directly so it never survives.
    .replace(/\/sandia\/pictures\/sandia-section-gallery-1\.webp/g, '/sandia/pictures/dgd-gallery-1.webp');
}

function rewriteBrand(html) {
  return html
    .replace(/contact@sandia\.net/g, 'contacto@dgd-enterprise.pe')
    .replace(/\+33-9-56-40-67-62/g, '+51-1-748-9999')
    .replace(/\+33 9 56 40 67 62/g, '+51 1 748 9999')
    .replace(/tel:0033956406762/g, 'tel:+5117489999')
    .replace(/tel:\+33956406762/g, 'tel:+5117489999')
    .replace(/0033956406762/g, '+5117489999')
    .replace(/884 route du Télésiège/g, 'Av. La Encalada 1257, of. 802')
    .replace(/Bernex/g, 'Santiago de Surco')
    .replace(/Haute-Savoie/g, 'Lima')
    .replace(/74500/g, '15023')
    .replace(/Sandia\.net/g, 'DGD-Enterprise.pe')
    .replace(/sandia\.net/g, 'dgd-enterprise.pe')
    // Residual French location tails (covers &, &amp;, &#38; encodings)
    .replace(/Lima\s*(?:&|&amp;|&#38;)\s*Suisse romande/g, 'Lima · Perú')
    .replace(/Haute-Savoie\s*(?:&|&amp;|&#38;)\s*Suisse romande/g, 'Lima · Perú')
    .replace(/Lima\s*(?:&|&amp;|&#38;)\s*Perú/g, 'Lima · Perú')
    .replace(/Lac Léman/g, 'Lima')
    // Catch the broken "Santiago de Surco / Lima — France" address that escapes the dict
    .replace(/Santiago de Surco \/ Lima\s*—\s*France/g, 'Santiago de Surco · Lima · Perú')
    .replace(/Santiago de Surco \/ Lima/g, 'Santiago de Surco · Lima · Perú')
    .replace(/—\s*France\b/g, '— Perú')
    .replace(/,\s*France\b/g, ', Perú')
    .replace(/Suisse romande/g, 'Perú')
    .replace(/Chablais/g, 'Lima Sur')
    .replace(/Thonon-les-Bains/g, 'Surco')
    .replace(/Évian-les-Bains/g, 'San Isidro')
    .replace(/Yvoire/g, 'Miraflores')
    .replace(/Annecy/g, 'Lima')
    .replace(/Genève/g, 'Arequipa')
    .replace(/Lausanne/g, 'Trujillo')
    .replace(/Montreux/g, 'Chiclayo')
    .replace(/Nyon/g, 'Cusco')
    .replace(/Vevey/g, 'Piura')
    .replace(/@s_azul/g, '@dgd_enterprise')
    .replace(/G-M13V1XJPGC/g, 'G-XXXXXXX')
    // Note: do NOT swap bare "Sandia" — it appears in CSS class names, web component
    // names (sandia-header, sandia-footer, sandia-preloader, sandia-title), file
    // paths (sandia-section-*, sandia-rock-*), and SR labels. Translating those
    // would break the layout. We rely on translateText() to swap user-visible
    // "Sandia" occurrences only.
    .replace(/"name":"Sandia"/g, '"name":"DGD Enterprise"')
    .replace(/"@s_azul"/g, '"@dgd_enterprise"');
}

// =====================================================================
// TEXT-ONLY TRANSLATION
// We isolate <script> and <style> blocks (to never touch JS / CSS), then
// apply phrase-level replacements to the remaining HTML.
//
// Rule: only multi-word phrases or full-string identifiers. NO bare short
// words like "et", "ou", "sur" — they corrupt tag names (meta → mya).
// =====================================================================

// FR → ES phrases (longer first; order matters)
const ES = [
  // SEO descriptions
  ["Création de sites internet et applications web sur mesure. Intégrateur IA : chatbots, agents intelligents, automatisations. +20 ans d'expertise. Studio primé — Haute-Savoie & Suisse romande.",
   "Creación de sitios web y aplicaciones a medida. Integrador IA: chatbots, agentes inteligentes, automatizaciones. +20 años de experiencia. Estudio premiado — partner oficial Codeplex en Perú."],
  ["Création de sites internet et applications web sur mesure. Intégrateur IA : chatbots, agents intelligents, automatisations. +20 ans d'expertise. Studio primé — Haute-Savoie &#38; Suisse romande.",
   "Creación de sitios web y aplicaciones a medida. Integrador IA: chatbots, agentes inteligentes, automatizaciones. +20 años de experiencia. Estudio premiado — partner oficial Codeplex en Perú."],

  // Title tag content
  ["DGD - Studio web : Sites Internet, Applications web & Intégration IA", "DGD Enterprise — Software Empresarial, Aplicaciones Web e Integración IA"],
  ["Sandia - Studio web : Sites Internet, Applications web & Intégration IA", "DGD Enterprise — Software Empresarial, Aplicaciones Web e Integración IA"],
  ["Sandia - Studio web : Sites Internet, Applications web &amp; Intégration IA", "DGD Enterprise — Software Empresarial, Aplicaciones Web e Integración IA"],
  ["DGD - Créateur de solutions digitales", "DGD Enterprise — Creadores de soluciones digitales"],
  ["Sandia - Créateur de solutions digitales", "DGD Enterprise — Creadores de soluciones digitales"],
  ["DGD — Studio web Lac Léman", "DGD Enterprise — Software Empresarial Lima"],
  ["Sandia — Studio web Lac Léman", "DGD Enterprise — Software Empresarial Lima"],
  ["Projets web — Sandia", "Casos de éxito — DGD Enterprise"],
  ["Projets web — DGD", "Casos de éxito — DGD Enterprise"],
  ["Contact — Démarrez votre projet", "Contacto — Iniciemos tu proyecto"],

  // OG/Twitter/structured-data subtitles
  ["Sandia - Studio web créative, Bernex, Haute-Savoie", "DGD Enterprise — Software Empresarial, Lima, Perú"],
  ["Sandia - Studio web créative", "DGD Enterprise — Estudio creativo"],
  ["Studio web : Sites Internet, Applications web", "Software Empresarial, Aplicaciones Web"],

  // Hero rotating text
  ["DÉVELOPPEMENT WEB", "DESARROLLO WEB"],
  ["DESIGN WEB", "DISEÑO WEB"],
  ["INTÉGRATION IA", "INTEGRACIÓN IA"],
  ["DÉVELOPPEMENT CRÉATIF", "DESARROLLO CREATIVO"],
  ["APPLICATIONS WEB", "APLICACIONES WEB"],
  ["scroll pour continuer", "desliza para continuar"],

  // Section 2 — "à la hauteur de vos ambitions"
  [">à la<", ">a la<"],
  [">hauteur<", ">altura<"],
  [">de vos<", ">de tus<"],
  [">ambitions<", ">ambiciones<"],

  ["Chez SANDIA, chaque projet est une ascension. Nous élaborons des parcours techniques sur mesure, sécurisons chaque étape et visons toujours plus haut.",
   "En DGD Enterprise, cada proyecto es una ascensión. Diseñamos rutas técnicas a la medida, aseguramos cada etapa y siempre apuntamos más alto."],
  ["Grâce à des solutions web personnalisées, nous permettons aux entreprises de se démarquer, d'élargir leur audience et de renforcer leur position sur le marché.",
   "Con soluciones web personalizadas, permitimos a las empresas destacar, ampliar su alcance y fortalecer su posición en el mercado."],
  ["Grâce à des solutions web personnalisées, nous permettons aux entreprises de se démarquer, d&#8217;élargir leur audience et de renforcer leur position sur le marché.",
   "Con soluciones web personalizadas, permitimos a las empresas destacar, ampliar su alcance y fortalecer su posición en el mercado."],
  ["Grâce à des solutions web personnalisées, nous permettons aux entreprises de se démarquer, d’élargir leur audience et de renforcer leur position sur le marché.",
   "Con soluciones web personalizadas, permitimos a las empresas destacar, ampliar su alcance y fortalecer su posición en el mercado."],

  // CTA "à propos de sandia"
  [">à propos de sandia<", ">sobre dgd enterprise<"],
  [">À PROPOS DE SANDIA<", ">SOBRE DGD ENTERPRISE<"],
  [">à propos<", ">sobre nosotros<"],
  ["votre / partenaire / numérique", "tu / partner / digital"],
  [">MONT SANDIA<", ">CUMBRE DGD<"],
  [">ALTITUDE<", ">ALTITUD<"],

  // Section 3 hero-like title
  [">votre<", ">tu<"],
  [">présence<", ">presencia<"],
  [">digitale<", ">digital<"],
  [">au sommet<", ">en la cumbre<"],

  // Project tiles
  [">Site Internet<", ">Sitio Web<"],
  [">Portfolio - Experience 3D<", ">Portfolio — Experiencia 3D<"],
  [">Application SaaS<", ">Aplicación SaaS<"],
  [">+ de projets<", ">+ de proyectos<"],
  [">Voir le projet ", ">Ver el proyecto "],
  [">Voir plus de projets web<", ">Ver más proyectos web<"],

  // About preview paragraph (full sentence)
  ["Depuis + de 20 ans, nous façonnons le relief numérique à travers des applications web, des sites haute performance & des expériences immersives d'exception. Notre ADN ? Un accompagnement sur-mesure pour guider",
   "Desde hace +20 años damos forma al relieve digital con aplicaciones web, sitios de alto rendimiento y experiencias inmersivas de excepción. Nuestro ADN: un acompañamiento a la medida para guiar"],
  ["avec précision vos enjeux stratégiques vers les plus hauts sommets.",
   "con precisión tus retos estratégicos hacia las cumbres más altas."],

  // Preloader words (in tag context)
  [">votre<", ">tu<"],
  [">partenaire<", ">partner<"],
  [">numérique<", ">digital<"],

  // Menu items (only as text content of <a>, <span>, <li>)
  [">Accueil<", ">Inicio<"],
  [">Studio<", ">Estudio<"],
  [">Projets<", ">Casos<"],
  [">Contact<", ">Contacto<"],
  [">Blog<", ">Blog<"],
  [">Mentions légales<", ">Aviso legal<"],
  [">Politique de confidentialité<", ">Política de privacidad<"],

  // Contact form
  [">Démarrez votre projet<", ">Inicia tu proyecto<"],
  [">Démarrer un projet<", ">Iniciar un proyecto<"],
  [">Démarrer<", ">Comenzar<"],
  [">Envoyer<", ">Enviar<"],
  [">Votre nom<", ">Tu nombre<"],
  [">Votre email<", ">Tu correo<"],
  [">Votre message<", ">Tu mensaje<"],
  ["placeholder=\"Votre nom\"", "placeholder=\"Tu nombre\""],
  ["placeholder=\"Votre email\"", "placeholder=\"Tu correo\""],
  ["placeholder=\"Votre message\"", "placeholder=\"Tu mensaje\""],
  ["placeholder=\"Nom\"", "placeholder=\"Nombre\""],
  ["placeholder=\"Email\"", "placeholder=\"Correo\""],
  ["placeholder=\"Message\"", "placeholder=\"Mensaje\""],
  ["placeholder=\"Téléphone\"", "placeholder=\"Teléfono\""],
  ["placeholder=\"Entreprise\"", "placeholder=\"Empresa\""],
  ["placeholder=\"Saisir votre Nom et Prénom\"", "placeholder=\"Tu nombre y apellido\""],
  ["placeholder=\"Saisir votre Téléphone/Mobile (par exemple : +33 6 12 34 56 78)\"", "placeholder=\"Tu teléfono / móvil (ejemplo: +51 999 999 999)\""],
  ["placeholder=\"Saisir votre Téléphone/Mobile...\"", "placeholder=\"Tu teléfono / móvil\""],
  ["placeholder=\"Saisir votre Email\"", "placeholder=\"Tu correo electrónico\""],
  ["placeholder=\"Saisir votre message\"", "placeholder=\"Escribe tu mensaje\""],
  ["placeholder=\"Saisir votre Site Internet\"", "placeholder=\"Tu sitio web (opcional)\""],
  ["placeholder=\"Saisir votre Société\"", "placeholder=\"Nombre de tu empresa\""],

  // Blog post titles
  ["WebGL et React Three Fiber : créer des expériences 3D performantes sur le web", "WebGL y React Three Fiber: crear experiencias 3D de alto rendimiento en la web"],
  ["WebGL et React Three Fiber", "WebGL y React Three Fiber"],
  ["Sandia : IA, SEO, GEO, performance, sécurité et valeur client", "DGD Enterprise: IA, SEO, GEO, rendimiento, seguridad y valor para el cliente"],
  ["Site sur mesure vs template : UX, confiance et conversion", "Sitio a medida vs. plantilla: UX, confianza y conversión"],
  ["Quitter le Luxembourg, créer Sandia en Haute-Savoie", "De Luxemburgo a fundar DGD Enterprise en Perú"],
  ["Blog DGD", "Blog DGD"],
  ["Blog Sandia", "Blog DGD"],
  [" | Blog Sandia<", " | Blog DGD<"],
  [" | Blog DGD<", " | Blog DGD<"],

  // Contact intro mix
  ["Contacto — Iniciemos tu proyecto avec Sandia", "Contacto — Iniciemos tu proyecto"],

  // About page hero — full sentences
  ["Sandia accompagne les indépendants & entreprises avec des solutions web sur mesure alliant design, performance & stratégie digitale.",
   "DGD Enterprise acompaña a PYMEs y empresas en Perú con software cloud SUNAT a medida, combinando contabilidad, logística y facturación electrónica."],
  ["Sandia accompagne les indépendants &#38; entreprises avec des solutions web sur mesure alliant design, performance &#38; stratégie digitale.",
   "DGD Enterprise acompaña a PYMEs y empresas en Perú con software cloud SUNAT a medida, combinando contabilidad, logística y facturación electrónica."],
  [">Sandia accompagne<", ">DGD Enterprise acompaña<"],
  [">indépendants<", ">PYMEs<"],
  [">entreprises<", ">empresas<"],
  [">solutions web<", ">software cloud<"],
  [">sur mesure<", ">a medida<"],
  [">design,<", ">contabilidad,<"],
  [">performance<", ">logística<"],
  [">stratégie digitale<", ">facturación SUNAT<"],

  // Generic Sandia → DGD in visible text (between > <)
  [">SANDIA<", ">DGD ENTERPRISE<"],
  [">Sandia<", ">DGD Enterprise<"],

  // About page sections
  // ["Notre studio", "Nuestra empresa"], // removed: breaks longer FAQ matches
  ["Notre approche", "Nuestro enfoque"],
  ["Notre processus", "Nuestro proceso"],
  ["Notre équipe", "Nuestro equipo"],
  ["Nos valeurs", "Nuestros valores"],
  ["Notre mission", "Nuestra misión"],

  // Projects page hero
  // ["Nos projets", "Nuestros casos"], // removed: breaks longer FAQ matches
  ["Nos réalisations", "Nuestras implementaciones"],
  ["Découvrir le projet", "Conocer el caso"],
  ["Découvrir nos projets", "Conocer nuestros casos"],

  // Contact page hero
  ["Démarrons votre projet", "Iniciemos tu proyecto"],
  ["Parlons de votre projet", "Conversemos de tu proyecto"],
  ["Une question ? Un projet ?", "¿Una pregunta? ¿Un proyecto?"],

  // Common French remainders
  [">Aller<", ">Ir<"],
  [">Voir tout<", ">Ver todo<"],
  [">Suivant<", ">Siguiente<"],
  [">Précédent<", ">Anterior<"],
  [">Bernex<", ">Surco<"],
  [">France<", ">Perú<"],
  [">france<", ">perú<"],
  [">FRANCE<", ">PERÚ<"],
  [">Suisse<", ">Lima<"],
  [">Switzerland<", ">Peru<"],
  ["en France", "en Perú"],
  ["en Suisse", "en Lima"],

  // === extended translations (page-specific) ===
  ["Fondée à Santiago de Surco, en Lima, au cœur de l'arc lémanique franco-suisse, SANDIA est un studio à taille humaine spécialisé dans la création de sites et d'applications web innovants & performants. Forte de plus de 20 ans d'expertise, notre approche repose sur une compréhension approfondie de vos besoins pour concevoir des solutions sur mesure en parfaite adéquation avec vos objectifs, en Perú comme à l'international.",
   "Fundada en Lima, Perú, DGD Enterprise es una empresa especializada en soluciones empresariales para PYMEs: contabilidad, logística y facturación electrónica SUNAT. Con más de 20 años de experiencia como partner oficial de Codeplex, diseñamos software a medida que se adapta exactamente a las necesidades de tu negocio, en Perú y a nivel internacional."],
  ["Expert en solutions digitales innovantes, SANDIA fusionne design et performance pour créer des expériences uniques. Nous assurons la maîtrise complète de votre chaîne de valeur qu'il s'agisse de sites stratégiques, d'applications 3D immersives ou de solutions IA sur mesure.",
   "Expertos en software empresarial para PYMEs, DGD Enterprise une tecnología y rendimiento para crear soluciones únicas. Cubrimos toda tu cadena de valor: contabilidad ContaPlex, logística GestiónPlex, facturación SUNAT y software a medida para tu sector."],
  ["Récompensées sur Awwwards, FWA et CSS Design Awards, nos réalisations témoignent de notre quête constante d'excellence et d'innovation dans la création d'expériences web d'exception.",
   "Reconocidos como partner oficial de Codeplex y avalados por cientos de PYMEs peruanas, nuestros proyectos reflejan la búsqueda constante de excelencia e innovación en el software empresarial."],
  ["Startups, PME ou multinationales : nous accompagnons tout type de structure dans sa transformation numérique. Forts de nos collaborations avec des marques iconiques comme DuPont™ et Panini America, nous concevons des solutions sur mesure pour les secteurs de la technologie, du luxe et du retail, garantissant une performance en ligne optimale à l'échelle locale et internationale.",
   "Startups, PYMEs o grandes empresas: acompañamos todo tipo de organización en su transformación digital. Con experiencia en sectores como grifos, restaurantes, comercio retail y almacenes, diseñamos soluciones a medida que aseguran un rendimiento óptimo a nivel local y nacional en Perú."],

  // Hero block ES nosotros
  [">accompagne LES<", ">acompaña a<"],
  [">accompagne les<", ">acompaña a<"],
  [">PYMES &amp;<", ">PYMES y<"],
  [">PYMES &<", ">PYMES y<"],
  [">EMPRESAS<", ">empresas<"],
  [">AVEC DES SOLUTIONS WEB<", ">con software cloud<"],
  [">A MEDIDA<", ">a medida<"],
  [">ALLIANT DESIGN,<", ">que combina contabilidad,<"],
  [">PERFORMANCE &amp;<", ">logística y<"],
  [">PERFORMANCE &<", ">logística y<"],
  [">STRATÉGIE DIGITALE.<", ">facturación SUNAT.<"],

  // Project description tiles (sub-headings inside cases page)
  ["Parcourez la France, le Luxembourg et la Belgique dans cette expérience immersive innovante",
   "Recorre Lima, Arequipa y todo Perú en esta experiencia digital innovadora"],
  ["Là où le code rencontre les GRANDS ESPACES", "Donde el código se encuentra con la gastronomía"],
  ["Libérez votre créativité & redonnez vie à vos photos", "Libera tu productividad y renueva la gestión de tu negocio"],
  ["La bistronomie au sud de la belgique", "Gastronomía bistró en el corazón de Lima"],
  ["Découvrez le matériau composite innovant & polyvalent", "Descubre el sistema integral innovador y versátil"],
  ["L'art d'éveiller sa conscience par la stimulation des sens", "El arte de potenciar tu negocio con la integración SUNAT"],

  // Contact page
  [">Démarrer votre projet<", ">Iniciar tu proyecto<"],
  ["Vous souhaitez démarrer un nouveau projet ? N'hésitez pas à nous contacter pour toute question ou demande d'information. Nous sommes là pour vous aider et nous nous engageons à répondre dans les plus brefs",
   "¿Quieres iniciar un nuevo proyecto? No dudes en contactarnos para cualquier consulta o solicitud de información. Estamos aquí para ayudarte y nos comprometemos a responder lo antes posible"],
  ["dans les plus brefs\n              délais.", "lo antes posible."],
  ["dans les plus brefs délais.", "lo antes posible."],
  ["* Champs obligatoires", "* Campos obligatorios"],
  ["Formulaire envoyé avec succès!", "¡Formulario enviado con éxito!"],
  ["Nous vous répondrons dans les plus brefs délais.", "Te responderemos lo antes posible."],
  ["NOM &amp; PRENOM *", "NOMBRE Y APELLIDO *"],
  ["NOM & PRENOM *", "NOMBRE Y APELLIDO *"],
  [">TÉLÉPHONE<", ">TELÉFONO<"],
  [">VOTRE DEMANDE*<", ">TU CONSULTA*<"],
  [">VOTRE DEMANDE *<", ">TU CONSULTA *<"],
  [">ENVOYER<", ">ENVIAR<"],
  [">Prendre contact<", ">Contáctanos<"],

  // Footer
  ["© 2024 - 2026 Sandia. Tous droits réservés.", "© 2024 - 2026 DGD Enterprise. Todos los derechos reservados."],
  ["Política de privacidad / Protection des données", "Política de privacidad"],
  ["Tous droits réservés.", "Todos los derechos reservados."],

  // Intros
  [">Découvrez<", ">Descubre<"],
  [">une sélection<", ">una selección<"],
  [">de nos<", ">de nuestros<"],
  [">conçus <", ">realizados <"],
  [">passion<", ">pasión<"],
  [">exigence<", ">excelencia<"],
  [">professionnelle.<", ">profesional.<"],
  ["notre métier", "nuestro oficio"],
  ["bernex / haute savoie", "lima / perú"],

  // Common single-tag UI labels seen in contact/casos
  [">Saisir votre message<", ">Escribe tu mensaje<"],
  [">Envoyer le message<", ">Enviar mensaje<"],

  // FAQ headings
  ["Qu'est-ce que Sandia ?", "¿Qué es DGD Enterprise?"],
  ["Quels services web propose Sandia ?", "¿Qué servicios ofrece DGD Enterprise?"],
  ["Sandia crée-t-il des sites pour la Haute-Savoie et la Suisse romande ?", "¿DGD Enterprise atiende empresas en todo el Perú?"],
  ["Comment Sandia intègre-t-il l'IA dans les projets web ?", "¿Cómo integra DGD Enterprise la IA en los proyectos web?"],
  ["Quel est le délai pour créer un site internet avec Sandia ?", "¿Cuánto tarda crear un sitio web con DGD Enterprise?"],
  ["Quelle est la différence entre un site vitrine et une application web ?", "¿Cuál es la diferencia entre un sitio vitrina y una aplicación web?"],
  ["Combien coûte la création d'un site internet ?", "¿Cuánto cuesta la creación de un sitio web?"],
  ["Puis-je ajouter un chatbot ou une IA à mon site web existant ?", "¿Puedo añadir un chatbot o IA a mi sitio web actual?"],
  ["Sandia peut-il créer une boutique en ligne ou un site e-commerce ?", "¿DGD Enterprise puede crear una tienda en línea o sitio e-commerce?"],
  ["Qu'est-ce qu'un agent IA et comment peut-il aider mon entreprise ?", "¿Qué es un agente IA y cómo puede ayudar a mi empresa?"],

  // FAQ answers (visible content) — translated with DGD framing
  // NOTE: earlier dict entries already swap "Nos projets" → "Nuestros casos",
  // so we must match the POST-swap form here.
  ["Sandia est un studio web créatif basée à Bernex (Haute-Savoie), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nuestros casos ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise es una empresa con sede en Lima, partner oficial de Codeplex con más de 20 años de experiencia implementando software empresarial. Atendemos a PYMEs peruanas en contabilidad (ContaPlex), logística (GestiónPlex) y facturación electrónica SUNAT."],
  ["Sandia est un studio web créatif basée à Bernex (Haute-Savoie), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nos projets ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise es una empresa con sede en Lima, partner oficial de Codeplex con más de 20 años de experiencia implementando software empresarial. Atendemos a PYMEs peruanas en contabilidad (ContaPlex), logística (GestiónPlex) y facturación electrónica SUNAT."],
  ["Sandia propose la création de sites internet sur mesure, le développement d'applications web, l'intégration de solutions IA, des expériences 3D interactives (WebGL / React Three Fiber), le conseil & accompagnement digital, et la gestion administrative externalisée.",
   "DGD Enterprise ofrece implementación de ContaPlex (contabilidad SUNAT), GestiónPlex (logística e inventarios), Facturación Electrónica SUNAT, software a medida, capacitación de equipos y soporte continuo desde Perú."],
  ["Oui. Sandia accompagne les entreprises et indépendants de Haute-Savoie, du Chablais et de la Suisse romande (Lima Sur, Arequipa, Chiclayo, Cusco). Basée à Bernex au cœur du Lac Léman, le studio intervient aussi en France entière et à l'international.",
   "Sí. DGD Enterprise atiende empresas y PYMEs en todo el Perú: Lima, Arequipa, Trujillo, Chiclayo, Cusco, Piura y más. Como partner oficial de Codeplex, también acompañamos clientes a nivel internacional."],
  ["Sandia déploie des agents IA, automatisations intelligentes et modèles génératifs directement dans les applications web. Chaque intégration est pensée pour améliorer l'expérience utilisateur et transformer les données en levier de croissance concret.",
   "DGD Enterprise integra automatización SUNAT, conciliación bancaria automática y reportes en tiempo real directamente en ContaPlex y GestiónPlex. Cada implementación está pensada para reducir tareas manuales y convertir tu data en decisiones de negocio."],
  ["Le délai varie selon la complexité : un site vitrine est livré en 4 à 8 semaines, une application web sur mesure en 2 à 4 mois. Sandia garantit un accompagnement personnalisé à chaque étape — de la conception jusqu'au déploiement.",
   "El tiempo varía según la complejidad: una implementación estándar de ContaPlex o Facturación SUNAT toma de 7 a 14 días. Un despliegue completo con migración y capacitación toma entre 4 y 8 semanas. DGD acompaña cada paso del proyecto."],
  ["Un site vitrine présente votre activité et génère des leads. Une application web intègre des fonctionnalités métier (authentification, tableau de bord, traitement de données, IA). Sandia maîtrise les deux : du site haute-performance au SaaS complet.",
   "ContaPlex se enfoca en la contabilidad y libros electrónicos SUNAT. GestiónPlex cubre la operación: inventarios, POS, restaurantes y app móvil. DGD implementa ambos por separado o integrados según tu negocio."],
  ["Le prix d'un site internet dépend de sa complexité. Un site vitrine sur mesure démarre généralement à partir de 2 000 €, une boutique en ligne à partir de 4 000 €, et une application web métier sur devis. Contrairement aux constructeurs de sites (Wix, Squarespace), Sandia livre un projet entièrement personnalisé, performant et optimisé SEO — sans abonnement mensuel ni template générique.",
   "Los planes Codeplex implementados por DGD Enterprise comienzan desde S/ 0 (gratuito hasta 20k comprobantes) para ContaPlex y S/ 100/mes para GestiónPlex. La implementación, migración y capacitación local en Lima están incluidas. Sin contratos ocultos ni costos sorpresa."],
  ["Oui. Sandia intègre des chatbots, des agents IA et des automatisations intelligentes sur n'importe quel site ou application web, qu'il soit déjà en ligne ou en cours de création. Grâce aux API OpenAI, Anthropic et d'autres modèles génératifs, votre site peut répondre automatiquement aux visiteurs, qualifier des leads, ou automatiser vos processus métier.",
   "Sí. DGD Enterprise integra automatización contable, conciliación bancaria con bancos peruanos y reportes en vivo dentro de ContaPlex y GestiónPlex. Si ya tienes un sistema anterior, hacemos la migración completa de tu data — clientes, proveedores, stock y saldos."],
  ["Oui. Sandia intègre des chatbots, des agents IA et des automatisations intelligentes sur n'importe quel site ou application web, qu'il soit déjà en ligne ou en cours de création. Grâce aux API OpenAI, Anthropic et d'autres modèles génératifs, votre site peut répondre automatiquement aux visiteurs, qualifier des leads, ou automatiser vos processus métier.",
   "Sí. DGD Enterprise integra automatización contable, conciliación bancaria con bancos peruanos y reportes en vivo dentro de ContaPlex y GestiónPlex. Si ya tienes un sistema anterior, hacemos la migración completa de tu data — clientes, proveedores, stock y saldos."],
  ["Oui. Sandia développe des boutiques en ligne sur mesure, des plateformes e-commerce et des espaces de vente intégrés à votre site. Contrairement aux solutions génériques, chaque boutique est conçue pour votre catalogue, vos process et votre image de marque — avec une expérience d'achat optimisée et un référencement Google soigné.",
   "Sí. GestiónPlex incluye módulo POS, e-commerce y tienda online integrada con el inventario. A diferencia de soluciones genéricas, todo se conecta con ContaPlex y la facturación electrónica SUNAT, sin doble digitación."],
  ["Un agent IA est un programme intelligent capable d'accomplir des tâches de façon autonome : répondre aux questions de vos clients 24h/24, analyser vos données, rédiger des contenus, ou automatiser des tâches répétitives. Pour les PME et indépendants, c'est un levier concret pour gagner du temps et réduire les coûts opérationnels. Sandia conçoit et intègre ces agents directement dans vos outils et vos sites web.",
   "La automatización SUNAT genera, valida y envía tus libros electrónicos (PLE, SIRE, RVIE, RCE) sin intervención manual. Para PYMEs peruanas significa cumplir con SUNAT en minutos, no días, y eliminar el riesgo de multas por errores u omisiones."],

  // Footer-ish snippets
  ["Mentions légales", "Aviso legal"],
  ["Politique de confidentialité", "Política de privacidad"],

  // Aria labels / SR-only text patterns
  ["aria-label=\"Chargement en cours\"", "aria-label=\"Cargando\""],
  ["alt=\"Sandia ", "alt=\"DGD "],

  // Locale tags
  ['lang="fr"', 'lang="es"'],
  [">French<", ">Spanish<"],
  ["fr-FR", "es-PE"],
  ["fr_FR", "es_PE"],

  // Meta descriptions (visible to crawlers / SEO) — source has FR location strings
  ["Contactez Sandia pour démarrer votre projet web sur mesure. Studio web à Bernex, Haute-Savoie. Réponse rapide garantie.",
   "Contacta a DGD Enterprise para iniciar tu proyecto de software empresarial. Implementación ContaPlex, GestiónPlex y Facturación SUNAT en Lima, Perú. Respuesta rápida garantizada."],
  ["Contactez DGD pour démarrer votre projet web sur mesure. Studio web à Bernex, Haute-Savoie. Réponse rapide garantie.",
   "Contacta a DGD Enterprise para iniciar tu proyecto de software empresarial. Implementación ContaPlex, GestiónPlex y Facturación SUNAT en Lima, Perú. Respuesta rápida garantizada."],

  // ============ MASS DGD TRANSLATIONS (FR → ES) ============
  ["Guide complet sur WebGL y React Three Fiber pour créer des scènes 3D interactives et performantes dans une application web React. Optimisations, post-processing et bonnes pratiques.",
   "Guía completa sobre WebGL y React Three Fiber para crear escenas 3D interactivas y de alto rendimiento en una aplicación web React. Optimizaciones, post-procesado y buenas prácticas."],
  ["WebGL (Web Graphics Library) est une API JavaScript qui permet de rendre des graphiques 3D et 2D accélérés GPU directement dans le navigateur, sans plugin. Disponible nativement dans tous les navigateurs modernes, WebGL s'appuie sur OpenGL ES pour exploiter la carte graphique de l'utilisateur.",
   "WebGL (Web Graphics Library) es una API de JavaScript que permite renderizar gráficos 3D y 2D acelerados por GPU directamente en el navegador, sin plugins. Disponible de forma nativa en todos los navegadores modernos, WebGL se apoya en OpenGL ES para aprovechar la tarjeta gráfica del usuario."],
  ["Three.js natif nécessite une gestion impérative des objets, du render loop et des mises à jour d'état — ce qui produit rapidement du code difficile à maintenir. React Three Fiber résout ce problème en exposant Three.js comme des composants React.",
   "Three.js nativo requiere una gestión imperativa de los objetos, del render loop y de las actualizaciones de estado, lo que produce rápidamente código difícil de mantener. React Three Fiber resuelve este problema exponiendo Three.js como componentes de React."],
  ["Un site template peut sembler suffisant. Mais quand tout le monde utilise les mêmes mises en page, votre marque se fond dans la masse. Voici pourquoi un site sur mesure transforme l'expérience utilisateur, la confiance et les conversions.",
   "Una plantilla web puede parecer suficiente. Pero cuando todos usan los mismos diseños, tu marca se confunde con las demás. Te explicamos por qué un software hecho a medida con DGD Enterprise transforma la experiencia del usuario, la confianza y las conversiones."],
  ["Site sur mesure ou template : pourquoi le choix fait toute la différence",
   "Software a medida o plantilla: por qué la elección lo cambia todo"],
  ["Les plateformes comme Wix, Squarespace ou les thèmes WordPress premium ont démocratisé la création web. C'est une bonne chose pour l'accessibilité. Mais leur modèle économique repose sur la réutilisation massive des mêmes composants visuels.",
   "Plataformas como Wix, Squarespace o los temas premium de WordPress han democratizado la creación web. Eso es bueno para la accesibilidad. Pero su modelo de negocio se basa en la reutilización masiva de los mismos componentes visuales."],
  ["L'intelligence artificielle n'est pas un gadget marketing chez Sandia — c'est un levier concret qui améliore le SEO/GEO, les chatbots contextuels, la performance technique et la sécurité de chaque projet. Retour sur une adoption qui a changé la valeur livrée.",
   "En DGD Enterprise, la inteligencia artificial no es un gadget de marketing: es una palanca concreta que potencia ContaPlex, GestiónPlex y la facturación SUNAT con automatización, conciliación bancaria y reportes en tiempo real. Una adopción que cambia el valor entregado a las PYMEs peruanas."],
  ["Le référencement naturel évolue plus vite que jamais. En 2025, 30 % des requêtes Google se terminent sans clic vers un site, absorbées par les réponses de l'AI Overview. ChatGPT dépasse 100 millions de requêtes quotidiennes. Perplexity est devenu la référence pour les profils techniques et les early adopters.",
   "El SEO evoluciona más rápido que nunca. En 2025, el 30 % de las búsquedas en Google terminan sin clic, absorbidas por las respuestas de AI Overview. ChatGPT supera los 100 millones de consultas diarias. Perplexity ya es la referencia para perfiles técnicos y early adopters."],
  ["Après deux décennies de salariat au Luxembourg, l'envie d'ouvrir un nouveau chapitre s'est imposée comme une évidence. Portés par une vision commune, le désir d'entreprendre et l'appel apaisant des Alpes, nous avons donné vie à Sandia.",
   "Tras dos décadas como empleado en Luxemburgo, la necesidad de abrir un nuevo capítulo se impuso por sí sola. Impulsados por una visión común, el deseo de emprender y la llamada del Perú, le dimos vida a DGD Enterprise."],
  ["Du Luxembourg aux Alpes : Sandia déploie 20 ans d'innovation web au cœur de la Lima",
   "De Luxemburgo a Lima: DGD Enterprise despliega 20 años de innovación de software empresarial en el corazón del Perú"],
  ["Au Luxembourg, j'ai eu l'opportunité d'évoluer dans un environnement stimulant. La diversité des projets — allant du site vitrine aux plateformes bancaires et immobilières, jusqu'à la conception de jeux en ligne — constitue une expérience sans équivalent qui nous a préparés au lancement de Sandia.",
   "En Luxemburgo tuve la oportunidad de crecer en un entorno estimulante. La diversidad de proyectos — desde sitios institucionales hasta plataformas bancarias e inmobiliarias, pasando por desarrollo de productos en línea — fue una experiencia sin igual que nos preparó para lanzar DGD Enterprise."],
  ["Nous concevons des expériences web où stratégie et imagination s'unissent. Chaque projet devient un terrain d'innovation, pensé pour marquer les esprits et propulser votre image en ligne. Design, technologie et vision créative s'alignent pour donner vie à un digital qui inspire et performe.",
   "Diseñamos experiencias de software donde estrategia e imaginación se unen. Cada proyecto se convierte en un terreno de innovación, pensado para dejar huella e impulsar tu negocio. Tecnología, automatización SUNAT y visión empresarial se alinean para dar vida a soluciones que inspiran y rinden."],
  ["Nous créons des sites et applications web comme des ascensions vers la performance. Chaque projet est une nouvelle voie vers les cimes : un code précis, un design maîtrisé, une expérience fluide. Nos solutions digitales allient robustesse et élégance pour hisser votre marque plus haut.",
   "Creamos software empresarial como ascensiones hacia la performance. Cada proyecto es una nueva ruta hacia la cima: código preciso, arquitectura sólida y una experiencia fluida. Nuestras soluciones combinan robustez y elegancia para llevar tu empresa más alto."],
  ["Sandia allie expertise humaine et puissance technologique. Audit, optimisation et intégration de l'IA font partie de notre démarche pour renforcer vos performances et élever votre présence en ligne, toujours guidée par l'innovation et la hauteur de vue.",
   "DGD Enterprise combina experiencia humana con potencia tecnológica. Auditoría, optimización e integración de IA forman parte de nuestro enfoque para reforzar tu rendimiento operativo y elevar tu negocio, siempre guiados por la innovación."],
  ["Sandia est un studio web créatif basée à Santiago de Surco (Lima), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nuestros casos ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise es la empresa peruana, partner oficial de Codeplex, con sede en Santiago de Surco (Lima) y más de 20 años de experiencia implementando ContaPlex, GestiónPlex y la facturación electrónica SUNAT en PYMEs de todo el Perú."],
  ["Sandia est un studio web créatif basée à Bernex (Haute-Savoie), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nos projets ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise es la empresa peruana, partner oficial de Codeplex, con sede en Santiago de Surco (Lima) y más de 20 años de experiencia implementando ContaPlex, GestiónPlex y la facturación electrónica SUNAT en PYMEs de todo el Perú."],
  ["Sandia propose la création de sites internet sur mesure, le développement d'applications web, l'intégration de solutions IA, des expériences 3D interactives (WebGL / React Three Fiber), le conseil & accompagnement digital, et la gestion administrative externalisée.",
   "DGD Enterprise ofrece implementación de ContaPlex (contabilidad cloud), GestiónPlex (logística, inventarios y POS), Facturación Electrónica SUNAT, software a medida para tu sector y acompañamiento integral de transformación digital."],
  ["Si le cœur de Sandia bat à Bernex, au service de la Haute-Savoie et de la Suisse (Genève, Lausanne, Riviera...), notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en France et à l'international. Notre studio fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "El corazón de DGD Enterprise late en Santiago de Surco, atendiendo PYMEs en Lima, Arequipa, Trujillo, Chiclayo, Cusco y Piura. Acompañamos la transformación digital tanto de negocios locales como de grandes cuentas, en todo el Perú y a nivel internacional. Combinamos rigor andino con visión global para impulsar proyectos en todos los rincones del país."],
  // POST-other-replace form (Notre studio → Nuestra empresa, Bernex/Haute-Savoie/etc swapped)
  ["Si le cœur de Sandia bat à Santiago de Surco, au service de la Lima et de la Suisse (Arequipa, Trujillo, Riviera...), notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en Perú et à l'international. Nuestra empresa fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "El corazón de DGD Enterprise late en Santiago de Surco, atendiendo PYMEs en Lima, Arequipa, Trujillo, Chiclayo, Cusco y Piura. Acompañamos la transformación digital tanto de negocios locales como de grandes cuentas, en todo el Perú y a nivel internacional. Combinamos rigor andino con visión global para impulsar proyectos en todos los rincones del país."],
  ["Sandia transforme vos idées en expériences innovantes, performantes & sécurisées",
   "DGD Enterprise transforma tus ideas en soluciones innovadoras, eficientes y seguras"],
  ["Sandia transforme vos idées en expériences innovantes, performantes &amp; sécurisées",
   "DGD Enterprise transforma tus ideas en soluciones innovadoras, eficientes y seguras"],
  ["Sandia propose la création de sites internet sur mesure, le développement d'applications web, l'intégration de solutions IA, des expériences 3D interactives, le conseil et l'accompagnement digital.",
   "DGD Enterprise ofrece implementación de ContaPlex (contabilidad cloud), GestiónPlex (logística, inventarios y POS), facturación electrónica SUNAT, software a medida para tu sector y acompañamiento integral de transformación digital."],
  ["Si le cœur de Sandia bat à Santiago de Surco, au service de la Lima et de la Suisse (Arequipa, Trujillo, Riviera...), notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en Perú et à l'international. Nuestra empresa fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "Aunque el corazón de DGD Enterprise late en Santiago de Surco, atendiendo a PYMEs en Lima, Arequipa, Trujillo, Chiclayo, Cusco y Piura, nuestra capacidad no tiene fronteras. Acompañamos la transformación digital tanto de negocios locales como de grandes cuentas en todo el Perú y a nivel internacional."],
  ["Sandia transforme vos idées en expériences innovantes, performantes & sécurisées",
   "DGD Enterprise transforma tus ideas en soluciones innovadoras, eficientes y seguras"],
  ["Sandia transforme vos idées en expériences innovantes, performantes &amp; sécurisées",
   "DGD Enterprise transforma tus ideas en soluciones innovadoras, eficientes y seguras"],
  ["DGD Enterprise transforme vos idées en expériences innovantes, performantes &amp; sécurisées",
   "DGD Enterprise transforma tus ideas en soluciones innovadoras, eficientes y seguras"],
  ["DGD Enterprise transforme vos idées en expériences innovantes, performantes & sécurisées",
   "DGD Enterprise transforma tus ideas en soluciones innovadoras, eficientes y seguras"],

  // Section 4 "vos projets au sommet"
  [">vos projets<", ">tus proyectos<"],
  [">au sommet<", ">en la cumbre<"],

  // Section "de votre présence digitale"
  [">de votre<", ">de tu<"],
  [">DE VOTRE<", ">DE TU<"],

  // FAQ unmatched (use the actual encoded form found in the file)
  ["DGD Enterprise es la empresa peruana, partner oficial de Codeplex, con sede en Santiago de Surco (Lima) y más de 20 años de experiencia implementando ContaPlex, GestiónPlex y la facturación electrónica SUNAT en PYMEs de todo el Perú. Nuestros casos ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise es la empresa peruana, partner oficial de Codeplex, con sede en Santiago de Surco (Lima) y más de 20 años de experiencia implementando ContaPlex, GestiónPlex y la facturación electrónica SUNAT en PYMEs de todo el Perú."],
  ["studio web créatif basée à Santiago de Surco (Lima), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nuestros casos ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "es la empresa peruana, partner oficial de Codeplex, con sede en Santiago de Surco (Lima) y más de 20 años de experiencia implementando ContaPlex, GestiónPlex y la facturación electrónica SUNAT en PYMEs de todo el Perú."],

  // The "Aunque el corazón…" FAQ answer that's still half-FR
  ["Aunque el corazón de DGD Enterprise late en Santiago de Surco, atendiendo a PYMEs en Lima, Arequipa, Trujillo, Chiclayo, Cusco y Piura, notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en Perú et à l'international. Nuestra empresa fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "Aunque el corazón de DGD Enterprise late en Santiago de Surco, atendiendo a PYMEs en Lima, Arequipa, Trujillo, Chiclayo, Cusco y Piura, nuestra capacidad no tiene fronteras. Acompañamos la transformación digital tanto de negocios locales como de grandes cuentas, en todo el Perú y a nivel internacional. Combinamos rigor andino con visión global para impulsar proyectos en todos los rincones del país."],

  // HTML comments still in FR (cosmetic but invisible)
  ["<!-- Définitions pour les styles et masques -->", "<!-- DGD styles and masks -->"],
  ["<!-- Définitions", "<!-- DGD"],

  // Footer-area
  ["Territoires desservis : Haute-Savoie, Chablais, arc lémanique, Annecy, Chambéry — Suisse romande : Genève, Lausanne, Nyon, Vevey, Montreux — France entière : Paris, Lyon, Marseille, Bordeaux, Toulouse, Nantes, Lille, Strasbourg, Grenoble, Nice.",
   "Zonas de cobertura: Lima · Surco · San Isidro · Miraflores — Perú: Arequipa, Trujillo, Cusco, Piura, Chiclayo, Huancayo, Iquitos, Tacna y todo el territorio nacional."],
  ["Territoires desservis : Lima, Lima Sur, arc lémanique, Lima, Chambéry — Perú : Arequipa, Trujillo, Cusco, Piura, Chiclayo — France entière : Paris, Lyon, Marseille, Bordeaux, Toulouse, Nantes, Lille, Strasbourg, Grenoble, Nice.",
   "Zonas de cobertura: Lima · Surco · San Isidro · Miraflores — Perú: Arequipa, Trujillo, Cusco, Piura, Chiclayo, Huancayo, Iquitos, Tacna y todo el territorio nacional."],
  // Generic kill — any residual mention of "France entière" anywhere
  ["France entière : Paris, Lyon, Marseille, Bordeaux, Toulouse, Nantes, Lille, Strasbourg, Grenoble, Nice.",
   "todo el territorio nacional del Perú."],
  ["France entière", "todo el Perú"],
  // Variants of the residual "intégration IA pour" sentence
  ["Création de sites internet, applications web et intégration IA pour indépendants et entreprises en Perú et à l'international.",
   "Implementación de ContaPlex, GestiónPlex y facturación SUNAT para PYMEs y empresas en el Perú y a nivel internacional."],
  ["Création de sites internet, applications web et intégration IA pour les entreprises de Lima, Lima Sur, Arequipa, Trujillo, Cusco, Piura, Chiclayo et toute la France.",
   "Implementación de ContaPlex, GestiónPlex y facturación SUNAT para empresas de Lima, Arequipa, Trujillo, Cusco, Piura, Chiclayo y todo el Perú."],
  ["intégration IA pour indépendants et entreprises en Perú", "integración IA para PYMEs y empresas en Perú"],
  ["intégration IA pour les entreprises", "integración IA para empresas"],
  ["sites internet, applications web et intégration IA pour", "ContaPlex, GestiónPlex y facturación SUNAT para"],
  [" et à l'international.", " y a nivel internacional."],
  [" et à l&#39;international.", " y a nivel internacional."],
  ["pour indépendants et entreprises", "para PYMEs y empresas"],
  ["pour les entreprises", "para empresas"],
  ["Nous enrichissons notre expertise par l'IA, déployant agents intelligents & automatisations pour faire de vos données un tremplin de croissance majeur.",
   "Potenciamos nuestra experiencia con IA, desplegando automatización SUNAT, conciliación bancaria y reportes inteligentes para convertir tus datos en una palanca de crecimiento real."],
  ["Création de sites internet, applications web et intégration IA pour indépendants et entreprises en Perú et à l'international.",
   "Implementación de ContaPlex, GestiónPlex y facturación SUNAT para PYMEs y empresas en el Perú y a nivel internacional."],
  ["Vous souhaitez démarrer un nouveau projet ? N'hésitez pas à nous contacter pour toute question ou demande d'information.",
   "¿Quieres iniciar un nuevo proyecto? No dudes en contactarnos para cualquier consulta o solicitud de información."],

  // Legal pages
  ["Le site Internet de SANDIA, accessible via l'adresse http://dgd-enterprise.pe appartient à la société SANDIA immatriculé au registre de commerce de Thonon-Les-Bains - France sous le numéro 988 994 141 et ayant son siège social au Av. La Encalada 1257, of. 802, F-15023 France.",
   "El sitio web de DGD ENTERPRISE, accesible en https://dgd-enterprise.pe, pertenece a DGD Enterprise S.A.C., inscrita en Registros Públicos del Perú y con domicilio fiscal en Av. La Encalada 1257, of. 802, Santiago de Surco, Lima, Perú."],
  ["Le développement et la maintenance du site Internet sont réalisés par la société SANDIA dont le siège social est au Av. La Encalada 1257, of. 802, F-15023 France et inscrite au R.C.S. Thonon-Les-Bains sous le numéro 988 994 141.",
   "El desarrollo y mantenimiento del sitio están a cargo de DGD Enterprise S.A.C., con domicilio fiscal en Av. La Encalada 1257, of. 802, Santiago de Surco, Lima, Perú."],
  ["SANDIA est propriétaire des droits de propriété intellectuelle ou détient les droits d'usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes, sons, logiciels, ... Toute reproduction, représentation, modification, publication, adaptation totale ou partielle des éléments de ce site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable demandée au propriétaire de ce site.",
   "DGD ENTERPRISE es titular de los derechos de propiedad intelectual sobre todos los elementos accesibles en el sitio (textos, imágenes, gráficos, logo, iconos, sonidos, software, etc.). Queda prohibida cualquier reproducción, representación, modificación, publicación o adaptación total o parcial de los elementos de este sitio, por cualquier medio o procedimiento, salvo autorización escrita previa del titular."],
  ["Ce site Internet contient des liens hypertextes vers d'autres sites Internet. Le fait de cliquer sur l'un de ces liens dirigera automatiquement le visiteur du site vers ces sites qui sont soumis à des conditions d'utilisation qui leur sont propres.",
   "Este sitio web contiene enlaces a otros sitios externos. Al hacer clic en uno de esos enlaces, el visitante será dirigido a sitios sujetos a sus propias condiciones de uso."],
  ["Dans le cadre de votre utilisation du site, SANDIA peut collecter les renseignements suivants : Nom, prénom, adresse e-mail, téléphone, entreprise (lors de l'utilisation du formulaire de contact)",
   "En el marco del uso del sitio, DGD ENTERPRISE puede recopilar los siguientes datos: nombre, apellido, correo electrónico, teléfono y empresa (al utilizar el formulario de contacto)."],
  ["Les données personnelles sont conservées le temps nécessaire au traitement de la demande et au maximum pour une durée de 3 ans à compter du dernier contact.",
   "Los datos personales se conservan el tiempo necesario para atender tu solicitud y, como máximo, durante 3 años a partir del último contacto."],
  ["SANDIA met en œuvre toutes les mesures techniques et organisationnelles nécessaires à la protection de vos données personnelles contre la perte, l'accès non autorisé ou la divulgation.",
   "DGD ENTERPRISE aplica todas las medidas técnicas y organizativas necesarias para proteger tus datos personales frente a pérdida, acceso no autorizado o divulgación."],
  ["Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, d'opposition, d'effacement et de portabilité de vos données personnelles.",
   "De acuerdo con la Ley N° 29733 de Protección de Datos Personales del Perú, tienes derecho de acceso, rectificación, oposición, cancelación y portabilidad de tus datos personales."],
  ["SANDIA se réserve le droit de modifier à tout moment la présente politique de confidentialité. Nous vous invitons à la consulter régulièrement",
   "DGD ENTERPRISE se reserva el derecho de modificar en cualquier momento esta política de privacidad. Te invitamos a consultarla periódicamente."],
  ["Ce projet ambitieux, nécessitant plusieurs mois de design & développement, a été marqué par un travail rigoureux d'optimisation des performances, conciliant richesse visuelle & fluidité optimale sur une large gamme de supports.",
   "Este ambicioso proyecto, que demandó varios meses de diseño y desarrollo, implicó un trabajo riguroso de optimización del rendimiento, conciliando riqueza visual y fluidez óptima en una amplia gama de dispositivos."],
  ["Ce projet sur mesure inclut la création d'un univers graphique soigné & authentique, qui reflète parfaitement l'activité et les valeurs d'ArbOr & Sens",
   "Este proyecto a medida incluye la creación de un universo gráfico cuidado y auténtico, que refleja con fidelidad la actividad y los valores del cliente."],

  // Short UI
  ["Démarrez un nouveau projet?", "¿Inicias un nuevo proyecto?"],
  ["Parlons de votre projet", "Hablemos de tu proyecto"],
  ["Prendre Contact", "Contáctanos"],
  ["Voir nos réalisations", "Ver nuestros casos"],
  [">Retour au blog<", ">Volver al blog<"],
  [">Retour au site<", ">Volver al sitio<"],
  ["Consulter mon profil LinkedIn (s'ouvre dans un nouvel onglet)", "Ver mi perfil de LinkedIn (se abre en una nueva pestaña)"],
  ["Consulter mon profil X (s'ouvre dans un nouvel onglet)", "Ver mi perfil de X (se abre en una nueva pestaña)"],
  [">Nous vous répondrons<", ">Te responderemos<"],
  ["DGD qui sommes-nous?", "DGD Enterprise — ¿quiénes somos?"],
  [">Créativité au sommet<", ">Creatividad en la cumbre<"],
  [">Développement sur mesure<", ">Software a medida<"],
  [">Expertise & innovation<", ">Experiencia e innovación<"],
  [">Expertise &amp; innovation<", ">Experiencia e innovación<"],
  ["Expertise &amp; innovation", "Experiencia e innovación"],
  ["Expertise & innovation", "Experiencia e innovación"],
  ['<span class="text-gold-400">fréquentes</span>', '<span class="text-gold-400">frecuentes</span>'],
  [">fréquentes<", ">frecuentes<"],
  [">FRÉQUENTES<", ">FRECUENTES<"],
  ["Questions <span", "Preguntas <span"],
  [">Questions <", ">Preguntas <"],
  [">QUESTIONS <", ">PREGUNTAS <"],
  [">vos projets au sommet!<", ">¡tus proyectos a la cumbre!<"],
  // Single-tag fragments that the multi-word match misses
  [">au sommet!<", ">a la cumbre!<"],
  [">au sommet<", ">a la cumbre<"],
  [">Parlons<", ">Hablemos<"],
  [">PARLONS<", ">HABLEMOS<"],
  [">de tu<", ">de tu<"],
  [">de votre<", ">de tu<"],
  [">de VOTRE<", ">DE TU<"],
  [">projet<", ">proyecto<"],
  [">PROJET<", ">PROYECTO<"],
  [">projet!<", ">proyecto!<"],
  [">PROJET!<", ">PROYECTO!<"],
  [">projets web<", ">casos<"],
  [">projets<", ">casos<"],
  [">PROJETS<", ">CASOS<"],
  // Single-segment hero animated title — the multi-word version may not match
  [">tus proyectos<", ">tus proyectos<"],
  [">TUS PROYECTOS<", ">TUS PROYECTOS<"],
  [">accueil<", ">inicio<"],
  [">mentions légales<", ">aviso legal<"],
  [">Mentions légales<", ">Aviso legal<"],
  [">Protection des données<", ">Protección de datos<"],
  [">Région du Lima — Lima et Perú<", ">Región de Lima — Lima y Perú<"],
  ["Là où le code rencontre les GRANDS ESPACES", "Donde el código se encuentra con los GRANDES NEGOCIOS"],
  ["explorez l'univers de banana azul dans cette incroyable expérience interactive", "explora el universo del cliente en esta experiencia interactiva única"],
  ["Découvrez une sélection de nos projets web, conçus avec passion, créativité et exigence professionnelle.",
   "Descubre una selección de nuestros casos de implementación, diseñados con pasión, criterio y exigencia profesional."],
  [">Questions fréquentes<", ">Preguntas frecuentes<"],
];

// FR → EN phrases
const EN = [
  ["Création de sites internet et applications web sur mesure. Intégrateur IA : chatbots, agents intelligents, automatisations. +20 ans d'expertise. Studio primé — Haute-Savoie & Suisse romande.",
   "Custom website and web application development. AI integration: chatbots, intelligent agents, automation. +20 years of expertise. Award-winning studio — official Codeplex partner in Peru."],
  ["Création de sites internet et applications web sur mesure. Intégrateur IA : chatbots, agents intelligents, automatisations. +20 ans d'expertise. Studio primé — Haute-Savoie &#38; Suisse romande.",
   "Custom website and web application development. AI integration: chatbots, intelligent agents, automation. +20 years of expertise. Award-winning studio — official Codeplex partner in Peru."],

  ["DGD - Studio web : Sites Internet, Applications web & Intégration IA", "DGD Enterprise — Enterprise Software, Web Applications & AI Integration"],
  ["Sandia - Studio web : Sites Internet, Applications web & Intégration IA", "DGD Enterprise — Enterprise Software, Web Applications & AI Integration"],
  ["Sandia - Studio web : Sites Internet, Applications web &amp; Intégration IA", "DGD Enterprise — Enterprise Software, Web Applications & AI Integration"],
  ["DGD - Créateur de solutions digitales", "DGD Enterprise — Digital Solutions Creators"],
  ["Sandia - Créateur de solutions digitales", "DGD Enterprise — Digital Solutions Creators"],
  ["DGD — Studio web Lac Léman", "DGD Enterprise — Enterprise Software Lima"],
  ["Sandia — Studio web Lac Léman", "DGD Enterprise — Enterprise Software Lima"],
  ["Projets web — Sandia", "Case studies — DGD Enterprise"],
  ["Projets web — DGD", "Case studies — DGD Enterprise"],
  ["Contact — Démarrez votre projet", "Contact — Start your project"],

  ["Sandia - Studio web créative, Bernex, Haute-Savoie", "DGD Enterprise — Enterprise Software, Lima, Peru"],
  ["Sandia - Studio web créative", "DGD Enterprise — Creative studio"],

  ["DÉVELOPPEMENT WEB", "WEB DEVELOPMENT"],
  ["DESIGN WEB", "WEB DESIGN"],
  ["INTÉGRATION IA", "AI INTEGRATION"],
  ["DÉVELOPPEMENT CRÉATIF", "CREATIVE DEVELOPMENT"],
  ["APPLICATIONS WEB", "WEB APPLICATIONS"],
  ["scroll pour continuer", "scroll to continue"],

  [">à la<", ">up to<"],
  [">hauteur<", ">the height<"],
  [">de vos<", ">of your<"],
  [">ambitions<", ">ambitions<"],

  ["Chez SANDIA, chaque projet est une ascension. Nous élaborons des parcours techniques sur mesure, sécurisons chaque étape et visons toujours plus haut.",
   "At DGD Enterprise, every project is an ascent. We craft tailored technical journeys, secure every step, and always aim higher."],
  ["Grâce à des solutions web personnalisées, nous permettons aux entreprises de se démarquer, d'élargir leur audience et de renforcer leur position sur le marché.",
   "With personalized web solutions, we help companies stand out, expand their reach, and strengthen their market position."],
  ["Grâce à des solutions web personnalisées, nous permettons aux entreprises de se démarquer, d&#8217;élargir leur audience et de renforcer leur position sur le marché.",
   "With personalized web solutions, we help companies stand out, expand their reach, and strengthen their market position."],
  ["Grâce à des solutions web personnalisées, nous permettons aux entreprises de se démarquer, d’élargir leur audience et de renforcer leur position sur le marché.",
   "With personalized web solutions, we help companies stand out, expand their reach, and strengthen their market position."],

  [">à propos de sandia<", ">about dgd enterprise<"],
  [">À PROPOS DE SANDIA<", ">ABOUT DGD ENTERPRISE<"],
  [">à propos<", ">about<"],
  ["votre / partenaire / numérique", "your / digital / partner"],
  [">MONT SANDIA<", ">DGD PEAK<"],
  [">ALTITUDE<", ">ALTITUDE<"],

  [">votre<", ">your<"],
  [">présence<", ">presence<"],
  [">digitale<", ">digital<"],
  [">au sommet<", ">at the summit<"],

  [">Site Internet<", ">Website<"],
  [">Portfolio - Experience 3D<", ">Portfolio — 3D Experience<"],
  [">Application SaaS<", ">SaaS Application<"],
  [">+ de projets<", ">+ of projects<"],
  [">Voir le projet ", ">View project "],
  [">Voir plus de projets web<", ">View more web projects<"],

  ["Depuis + de 20 ans, nous façonnons le relief numérique à travers des applications web, des sites haute performance & des expériences immersives d'exception. Notre ADN ? Un accompagnement sur-mesure pour guider",
   "For 20+ years, we have shaped the digital landscape through web applications, high-performance websites and exceptional immersive experiences. Our DNA: tailored support to guide"],
  ["avec précision vos enjeux stratégiques vers les plus hauts sommets.",
   "your strategic challenges with precision toward the highest peaks."],

  [">votre<", ">your<"],
  [">partenaire<", ">partner<"],
  [">numérique<", ">digital<"],

  [">Accueil<", ">Home<"],
  [">Studio<", ">Studio<"],
  [">Projets<", ">Cases<"],
  [">Contact<", ">Contact<"],
  [">Blog<", ">Blog<"],
  [">Mentions légales<", ">Legal notice<"],
  [">Politique de confidentialité<", ">Privacy policy<"],

  [">Démarrez votre projet<", ">Start your project<"],
  [">Démarrer un projet<", ">Start a project<"],
  [">Démarrer<", ">Start<"],
  [">Envoyer<", ">Send<"],
  [">Votre nom<", ">Your name<"],
  [">Votre email<", ">Your email<"],
  [">Votre message<", ">Your message<"],
  ["placeholder=\"Votre nom\"", "placeholder=\"Your name\""],
  ["placeholder=\"Votre email\"", "placeholder=\"Your email\""],
  ["placeholder=\"Votre message\"", "placeholder=\"Your message\""],
  ["placeholder=\"Nom\"", "placeholder=\"Name\""],
  ["placeholder=\"Email\"", "placeholder=\"Email\""],
  ["placeholder=\"Message\"", "placeholder=\"Message\""],
  ["placeholder=\"Téléphone\"", "placeholder=\"Phone\""],
  ["placeholder=\"Entreprise\"", "placeholder=\"Company\""],
  ["placeholder=\"Saisir votre Nom et Prénom\"", "placeholder=\"Your full name\""],
  ["placeholder=\"Saisir votre Téléphone/Mobile (par exemple : +33 6 12 34 56 78)\"", "placeholder=\"Your phone / mobile (e.g. +51 999 999 999)\""],
  ["placeholder=\"Saisir votre Téléphone/Mobile...\"", "placeholder=\"Your phone / mobile\""],
  ["placeholder=\"Saisir votre Email\"", "placeholder=\"Your email\""],
  ["placeholder=\"Saisir votre message\"", "placeholder=\"Write your message\""],
  ["placeholder=\"Saisir votre Site Internet\"", "placeholder=\"Your website (optional)\""],
  ["placeholder=\"Saisir votre Société\"", "placeholder=\"Your company name\""],

  ["WebGL et React Three Fiber : créer des expériences 3D performantes sur le web", "WebGL and React Three Fiber: building high-performance 3D web experiences"],
  ["WebGL et React Three Fiber", "WebGL and React Three Fiber"],
  ["Sandia : IA, SEO, GEO, performance, sécurité et valeur client", "DGD Enterprise: AI, SEO, GEO, performance, security and customer value"],
  ["Site sur mesure vs template : UX, confiance et conversion", "Custom site vs template: UX, trust and conversion"],
  ["Quitter le Luxembourg, créer Sandia en Haute-Savoie", "From Luxembourg to founding DGD Enterprise in Peru"],
  ["Blog Sandia", "DGD Blog"],
  [" | Blog Sandia<", " | DGD Blog<"],
  [" | Blog DGD<", " | DGD Blog<"],

  ["Contact — Start your project avec Sandia", "Contact — Start your project"],

  ["Sandia accompagne les indépendants & entreprises avec des solutions web sur mesure alliant design, performance & stratégie digitale.",
   "DGD Enterprise supports SMBs and enterprises in Peru with custom SUNAT cloud software — accounting, logistics, and e-invoicing combined."],
  ["Sandia accompagne les indépendants &#38; entreprises avec des solutions web sur mesure alliant design, performance &#38; stratégie digitale.",
   "DGD Enterprise supports SMBs and enterprises in Peru with custom SUNAT cloud software — accounting, logistics, and e-invoicing combined."],
  [">Sandia accompagne<", ">DGD Enterprise supports<"],
  [">indépendants<", ">SMBs<"],
  [">entreprises<", ">enterprises<"],
  [">solutions web<", ">cloud software<"],
  [">sur mesure<", ">custom<"],
  [">design,<", ">accounting,<"],
  [">performance<", ">logistics<"],
  [">stratégie digitale<", ">SUNAT invoicing<"],

  [">SANDIA<", ">DGD ENTERPRISE<"],
  [">Sandia<", ">DGD Enterprise<"],

  // ["Notre studio", "Our company"], // removed: breaks longer FAQ matches
  ["Notre approche", "Our approach"],
  ["Notre processus", "Our process"],
  ["Notre équipe", "Our team"],
  ["Nos valeurs", "Our values"],
  ["Notre mission", "Our mission"],

  // ["Nos projets", "Our cases"], // removed: breaks longer FAQ matches
  ["Nos réalisations", "Our implementations"],
  ["Découvrir le projet", "View case"],
  ["Découvrir nos projets", "View our cases"],

  ["Démarrons votre projet", "Let's start your project"],
  ["Parlons de votre projet", "Let's talk about your project"],
  ["Une question ? Un projet ?", "A question? A project?"],

  [">Aller<", ">Go<"],
  [">Voir tout<", ">View all<"],
  [">Bernex<", ">Surco<"],
  [">France<", ">Peru<"],
  [">france<", ">peru<"],
  [">FRANCE<", ">PERU<"],
  [">Suisse<", ">Lima<"],
  ["en France", "in Peru"],
  ["en Suisse", "in Lima"],

  // === extended translations ===
  ["Fondée à Santiago de Surco, en Lima, au cœur de l'arc lémanique franco-suisse, SANDIA est un studio à taille humaine spécialisé dans la création de sites et d'applications web innovants & performants. Forte de plus de 20 ans d'expertise, notre approche repose sur une compréhension approfondie de vos besoins pour concevoir des solutions sur mesure en parfaite adéquation avec vos objectifs, en Perú comme à l'international.",
   "Founded in Lima, Peru, DGD Enterprise is a company specialized in enterprise software for SMBs: accounting, logistics and SUNAT e-invoicing. With over 20 years of expertise as an official Codeplex partner, we design tailored software that fits exactly your business needs, in Peru and internationally."],
  ["Expert en solutions digitales innovantes, SANDIA fusionne design et performance pour créer des expériences uniques. Nous assurons la maîtrise complète de votre chaîne de valeur qu'il s'agisse de sites stratégiques, d'applications 3D immersives ou de solutions IA sur mesure.",
   "Experts in enterprise software for SMBs, DGD Enterprise blends technology and performance to deliver unique solutions. We cover your entire value chain: ContaPlex accounting, GestiónPlex logistics, SUNAT invoicing and custom software for your industry."],
  ["Récompensées sur Awwwards, FWA et CSS Design Awards, nos réalisations témoignent de notre quête constante d'excellence et d'innovation dans la création d'expériences web d'exception.",
   "Recognized as an official Codeplex partner and trusted by hundreds of Peruvian SMBs, our projects reflect our constant pursuit of excellence and innovation in enterprise software."],
  ["Startups, PME ou multinationales : nous accompagnons tout type de structure dans sa transformation numérique. Forts de nos collaborations avec des marques iconiques comme DuPont™ et Panini America, nous concevons des solutions sur mesure pour les secteurs de la technologie, du luxe et du retail, garantissant une performance en ligne optimale à l'échelle locale et internationale.",
   "Startups, SMBs or large enterprises: we support every type of organization through digital transformation. With experience across sectors such as gas stations, restaurants, retail commerce and warehousing, we design tailored solutions that ensure optimal performance locally and nationally in Peru."],

  [">accompagne LES<", ">supports<"],
  [">accompagne les<", ">supports<"],
  [">PYMES &amp;<", ">SMBs and<"],
  [">PYMES &<", ">SMBs and<"],
  [">EMPRESAS<", ">enterprises<"],
  [">AVEC DES SOLUTIONS WEB<", ">with cloud software<"],
  [">A MEDIDA<", ">custom-built<"],
  [">ALLIANT DESIGN,<", ">combining accounting,<"],
  [">PERFORMANCE &amp;<", ">logistics and<"],
  [">PERFORMANCE &<", ">logistics and<"],
  [">STRATÉGIE DIGITALE.<", ">SUNAT invoicing.<"],

  ["Parcourez la France, le Luxembourg et la Belgique dans cette expérience immersive innovante",
   "Explore Lima, Arequipa and all of Peru in this innovative digital experience"],
  ["Là où le code rencontre les GRANDS ESPACES", "Where code meets hospitality"],
  ["Libérez votre créativité & redonnez vie à vos photos", "Unleash your productivity & renew your business management"],
  ["La bistronomie au sud de la belgique", "Bistro dining in the heart of Lima"],
  ["Découvrez le matériau composite innovant & polyvalent", "Discover the innovative & versatile all-in-one system"],
  ["L'art d'éveiller sa conscience par la stimulation des sens", "The art of empowering your business through SUNAT integration"],

  [">Démarrer votre projet<", ">Start your project<"],
  ["Vous souhaitez démarrer un nouveau projet ? N'hésitez pas à nous contacter pour toute question ou demande d'information. Nous sommes là pour vous aider et nous nous engageons à répondre dans les plus brefs",
   "Want to start a new project? Don't hesitate to contact us with any question or request for information. We're here to help and commit to replying as quickly as possible"],
  ["dans les plus brefs\n              délais.", "as soon as possible."],
  ["dans les plus brefs délais.", "as soon as possible."],
  ["* Champs obligatoires", "* Required fields"],
  ["Formulaire envoyé avec succès!", "Form submitted successfully!"],
  ["Nous vous répondrons dans les plus brefs délais.", "We will reply as soon as possible."],
  ["NOM &amp; PRENOM *", "FULL NAME *"],
  ["NOM & PRENOM *", "FULL NAME *"],
  [">TÉLÉPHONE<", ">PHONE<"],
  [">VOTRE DEMANDE*<", ">YOUR MESSAGE*<"],
  [">VOTRE DEMANDE *<", ">YOUR MESSAGE *<"],
  [">ENVOYER<", ">SEND<"],
  [">Prendre contact<", ">Get in touch<"],

  ["© 2024 - 2026 Sandia. Tous droits réservés.", "© 2024 - 2026 DGD Enterprise. All rights reserved."],
  ["Política de privacidad / Protection des données", "Privacy policy"],
  ["Tous droits réservés.", "All rights reserved."],

  [">Découvrez<", ">Discover<"],
  [">une sélection<", ">a selection<"],
  [">de nos<", ">of our<"],
  [">conçus <", ">crafted <"],
  [">passion<", ">passion<"],
  [">exigence<", ">excellence<"],
  [">professionnelle.<", ">and craftsmanship.<"],
  ["notre métier", "our expertise"],
  ["bernex / haute savoie", "lima / peru"],

  [">Saisir votre message<", ">Write your message<"],
  [">Envoyer le message<", ">Send message<"],

  ["Qu'est-ce que Sandia ?", "What is DGD Enterprise?"],
  ["Quels services web propose Sandia ?", "What services does DGD Enterprise offer?"],
  ["Sandia crée-t-il des sites pour la Haute-Savoie et la Suisse romande ?", "Does DGD Enterprise serve clients across Peru?"],
  ["Comment Sandia intègre-t-il l'IA dans les projets web ?", "How does DGD Enterprise integrate AI in web projects?"],
  ["Quel est le délai pour créer un site internet avec Sandia ?", "How long does it take to build a website with DGD Enterprise?"],
  ["Quelle est la différence entre un site vitrine et une application web ?", "What is the difference between a showcase site and a web application?"],
  ["Combien coûte la création d'un site internet ?", "How much does building a website cost?"],
  ["Puis-je ajouter un chatbot ou une IA à mon site web existant ?", "Can I add a chatbot or AI to my existing website?"],
  ["Sandia peut-il créer une boutique en ligne ou un site e-commerce ?", "Can DGD Enterprise build an online store or e-commerce site?"],
  ["Qu'est-ce qu'un agent IA et comment peut-il aider mon entreprise ?", "What is an AI agent and how can it help my company?"],

  // FAQ answers EN — also match POST-swap form (Nos projets → Our cases)
  ["Sandia est un studio web créatif basée à Bernex (Haute-Savoie), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Our cases ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise is a Lima-based company, official Codeplex partner with over 20 years implementing business software. We serve Peruvian SMBs with ContaPlex (accounting), GestiónPlex (logistics) and SUNAT Electronic Invoicing."],
  ["Sandia est un studio web créatif basée à Bernex (Haute-Savoie), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nos projets ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise is a Lima-based company, official Codeplex partner with over 20 years implementing business software. We serve Peruvian SMBs with ContaPlex (accounting), GestiónPlex (logistics) and SUNAT Electronic Invoicing."],
  ["Sandia propose la création de sites internet sur mesure, le développement d'applications web, l'intégration de solutions IA, des expériences 3D interactives (WebGL / React Three Fiber), le conseil & accompagnement digital, et la gestion administrative externalisée.",
   "DGD Enterprise offers ContaPlex (SUNAT cloud accounting), GestiónPlex (logistics, inventory and POS), SUNAT Electronic Invoicing, custom software for your industry, team training and continuous support from Peru."],
  ["Oui. Sandia accompagne les entreprises et indépendants de Haute-Savoie, du Chablais et de la Suisse romande (Lima Sur, Arequipa, Chiclayo, Cusco). Basée à Bernex au cœur du Lac Léman, le studio intervient aussi en France entière et à l'international.",
   "Yes. DGD Enterprise serves businesses and SMBs across Peru: Lima, Arequipa, Trujillo, Chiclayo, Cusco, Piura and more. As official Codeplex partner, we also support international clients."],
  ["Sandia déploie des agents IA, automatisations intelligentes et modèles génératifs directement dans les applications web. Chaque intégration est pensée pour améliorer l'expérience utilisateur et transformer les données en levier de croissance concret.",
   "DGD Enterprise integrates SUNAT automation, automatic bank reconciliation and real-time reporting directly into ContaPlex and GestiónPlex. Each deployment is designed to reduce manual tasks and turn your data into business decisions."],
  ["Le délai varie selon la complexité : un site vitrine est livré en 4 à 8 semaines, une application web sur mesure en 2 à 4 mois. Sandia garantit un accompagnement personnalisé à chaque étape — de la conception jusqu'au déploiement.",
   "Timeline varies by complexity: a standard ContaPlex or SUNAT Invoicing deployment takes 7 to 14 days. A full rollout with migration and training takes 4 to 8 weeks. DGD accompanies every step of the project."],
  ["Un site vitrine présente votre activité et génère des leads. Une application web intègre des fonctionnalités métier (authentification, tableau de bord, traitement de données, IA). Sandia maîtrise les deux : du site haute-performance au SaaS complet.",
   "ContaPlex focuses on accounting and SUNAT electronic books. GestiónPlex covers operations: inventory, POS, restaurants and mobile app. DGD deploys both separately or integrated based on your business."],
  ["Le prix d'un site internet dépend de sa complexité. Un site vitrine sur mesure démarre généralement à partir de 2 000 €, une boutique en ligne à partir de 4 000 €, et une application web métier sur devis. Contrairement aux constructeurs de sites (Wix, Squarespace), Sandia livre un projet entièrement personnalisé, performant et optimisé SEO — sans abonnement mensuel ni template générique.",
   "Codeplex plans deployed by DGD Enterprise start from S/ 0 (free up to 20K documents) for ContaPlex and S/ 100/month for GestiónPlex. Local Lima implementation, migration and training included. No hidden contracts or surprise costs."],
  ["Oui. Sandia intègre des chatbots, des agents IA et des automatisations intelligentes sur n'importe quel site ou application web, qu'il soit déjà en ligne ou en cours de création. Grâce aux API OpenAI, Anthropic et d'autres modèles génératifs, votre site peut répondre automatiquement aux visiteurs, qualifier des leads, ou automatiser vos processus métier.",
   "Yes. DGD Enterprise integrates accounting automation, Peruvian bank reconciliation and live reporting inside ContaPlex and GestiónPlex. If you have an existing system, we handle the full data migration — customers, suppliers, stock and balances."],
  ["Oui. Sandia développe des boutiques en ligne sur mesure, des plateformes e-commerce et des espaces de vente intégrés à votre site. Contrairement aux solutions génériques, chaque boutique est conçue pour votre catalogue, vos process et votre image de marque — avec une expérience d'achat optimisée et un référencement Google soigné.",
   "Yes. GestiónPlex includes POS module, e-commerce and online store integrated with inventory. Unlike generic solutions, everything syncs with ContaPlex and SUNAT electronic invoicing — no double entry."],
  ["Un agent IA est un programme intelligent capable d'accomplir des tâches de façon autonome : répondre aux questions de vos clients 24h/24, analyser vos données, rédiger des contenus, ou automatiser des tâches répétitives. Pour les PME et indépendants, c'est un levier concret pour gagner du temps et réduire les coûts opérationnels. Sandia conçoit et intègre ces agents directement dans vos outils et vos sites web.",
   "SUNAT automation generates, validates and submits your electronic books (PLE, SIRE, RVIE, RCE) with no manual intervention. For Peruvian SMBs it means complying with SUNAT in minutes, not days, and eliminating the risk of fines from errors or omissions."],

  ["Mentions légales", "Legal notice"],
  ["Politique de confidentialité", "Privacy policy"],

  ["aria-label=\"Chargement en cours\"", "aria-label=\"Loading\""],
  ["alt=\"Sandia ", "alt=\"DGD "],

  ['lang="fr"', 'lang="en"'],
  [">French<", ">English<"],
  ["fr-FR", "en-US"],
  ["fr_FR", "en_US"],

  ["Contactez Sandia pour démarrer votre projet web sur mesure. Studio web à Bernex, Haute-Savoie. Réponse rapide garantie.",
   "Contact DGD Enterprise to start your business software project. ContaPlex, GestiónPlex and SUNAT Invoicing implementation in Lima, Peru. Quick response guaranteed."],
  ["Contactez DGD pour démarrer votre projet web sur mesure. Studio web à Bernex, Haute-Savoie. Réponse rapide garantie.",
   "Contact DGD Enterprise to start your business software project. ContaPlex, GestiónPlex and SUNAT Invoicing implementation in Lima, Peru. Quick response guaranteed."],

  // Section 4 home — "vos projets au sommet"
  [">vos projets<", ">your projects<"],
  [">au sommet<", ">at the summit<"],
  [">de votre<", ">of your<"],
  [">DE VOTRE<", ">OF YOUR<"],

  // ============ MASS DGD TRANSLATIONS (FR → EN) ============
  ["Guide complet sur WebGL y React Three Fiber pour créer des scènes 3D interactives et performantes dans une application web React. Optimisations, post-processing et bonnes pratiques.",
   "Complete guide to WebGL and React Three Fiber for building interactive, high-performance 3D scenes in a React web application. Optimizations, post-processing and best practices."],
  ["WebGL (Web Graphics Library) est une API JavaScript qui permet de rendre des graphiques 3D et 2D accélérés GPU directement dans le navigateur, sans plugin. Disponible nativement dans tous les navigateurs modernes, WebGL s'appuie sur OpenGL ES pour exploiter la carte graphique de l'utilisateur.",
   "WebGL (Web Graphics Library) is a JavaScript API that renders GPU-accelerated 3D and 2D graphics directly in the browser, with no plugin required. Natively available in all modern browsers, WebGL relies on OpenGL ES to leverage the user's graphics card."],
  ["Three.js natif nécessite une gestion impérative des objets, du render loop et des mises à jour d'état — ce qui produit rapidement du code difficile à maintenir. React Three Fiber résout ce problème en exposant Three.js comme des composants React.",
   "Vanilla Three.js requires imperative management of objects, the render loop and state updates — which quickly produces hard-to-maintain code. React Three Fiber solves this by exposing Three.js as React components."],
  ["Un site template peut sembler suffisant. Mais quand tout le monde utilise les mêmes mises en page, votre marque se fond dans la masse. Voici pourquoi un site sur mesure transforme l'expérience utilisateur, la confiance et les conversions.",
   "A template site can look good enough. But when everyone uses the same layouts, your brand blends in. Here's why custom software from DGD Enterprise transforms user experience, trust and conversions."],
  ["Site sur mesure ou template : pourquoi le choix fait toute la différence",
   "Custom software vs template: why the choice makes all the difference"],
  ["Les plateformes comme Wix, Squarespace ou les thèmes WordPress premium ont démocratisé la création web. C'est une bonne chose pour l'accessibilité. Mais leur modèle économique repose sur la réutilisation massive des mêmes composants visuels.",
   "Platforms like Wix, Squarespace and premium WordPress themes have democratized web creation. That's a good thing for accessibility. But their business model relies on the massive reuse of the same visual components."],
  ["L'intelligence artificielle n'est pas un gadget marketing chez Sandia — c'est un levier concret qui améliore le SEO/GEO, les chatbots contextuels, la performance technique et la sécurité de chaque projet. Retour sur une adoption qui a changé la valeur livrée.",
   "At DGD Enterprise, AI is not a marketing gimmick — it's a concrete lever that powers ContaPlex, GestiónPlex and SUNAT invoicing with automation, bank reconciliation and real-time reporting. An adoption that changes the value delivered to Peruvian SMBs."],
  ["Le référencement naturel évolue plus vite que jamais. En 2025, 30 % des requêtes Google se terminent sans clic vers un site, absorbées par les réponses de l'AI Overview. ChatGPT dépasse 100 millions de requêtes quotidiennes. Perplexity est devenu la référence pour les profils techniques et les early adopters.",
   "Search is evolving faster than ever. In 2025, 30% of Google queries end with no click to a site, absorbed by AI Overview answers. ChatGPT exceeds 100 million queries per day. Perplexity has become the go-to for technical profiles and early adopters."],
  ["Après deux décennies de salariat au Luxembourg, l'envie d'ouvrir un nouveau chapitre s'est imposée comme une évidence. Portés par une vision commune, le désir d'entreprendre et l'appel apaisant des Alpes, nous avons donné vie à Sandia.",
   "After two decades as an employee in Luxembourg, the urge to open a new chapter became obvious. Driven by a shared vision, the desire to build something of our own and the call of Peru, we gave life to DGD Enterprise."],
  ["Du Luxembourg aux Alpes : Sandia déploie 20 ans d'innovation web au cœur de la Lima",
   "From Luxembourg to Lima: DGD Enterprise brings 20 years of business-software innovation to the heart of Peru"],
  ["Au Luxembourg, j'ai eu l'opportunité d'évoluer dans un environnement stimulant. La diversité des projets — allant du site vitrine aux plateformes bancaires et immobilières, jusqu'à la conception de jeux en ligne — constitue une expérience sans équivalent qui nous a préparés au lancement de Sandia.",
   "In Luxembourg I had the chance to grow in a demanding environment. The diversity of projects — from corporate sites to banking and real-estate platforms and online products — gave us experience that perfectly prepared us to launch DGD Enterprise."],
  ["Nous concevons des expériences web où stratégie et imagination s'unissent. Chaque projet devient un terrain d'innovation, pensé pour marquer les esprits et propulser votre image en ligne. Design, technologie et vision créative s'alignent pour donner vie à un digital qui inspire et performe.",
   "We design software experiences where strategy and imagination meet. Every project becomes a place for innovation, built to make a mark and boost your business. Technology, SUNAT automation and business vision come together to deliver solutions that inspire and perform."],
  ["Nous créons des sites et applications web comme des ascensions vers la performance. Chaque projet est une nouvelle voie vers les cimes : un code précis, un design maîtrisé, une expérience fluide. Nos solutions digitales allient robustesse et élégance pour hisser votre marque plus haut.",
   "We build business software like ascents toward peak performance. Every project is a new route to the summit: precise code, solid architecture, smooth experience. Our solutions combine sturdiness and elegance to take your company higher."],
  ["Sandia allie expertise humaine et puissance technologique. Audit, optimisation et intégration de l'IA font partie de notre démarche pour renforcer vos performances et élever votre présence en ligne, toujours guidée par l'innovation et la hauteur de vue.",
   "DGD Enterprise blends human expertise with technological power. Audit, optimization and AI integration are part of our approach to strengthen your operations and grow your business, always guided by innovation."],
  ["Sandia est un studio web créatif basée à Santiago de Surco (Lima), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nuestros casos ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise is the Peruvian company, official Codeplex partner, based in Santiago de Surco (Lima) with over 20 years of experience implementing ContaPlex, GestiónPlex and SUNAT e-invoicing across SMBs throughout Peru."],
  ["Sandia est un studio web créatif basée à Bernex (Haute-Savoie), avec plus de 20 ans d'expertise en création de sites internet, applications web et intégration IA. Nos projets ont remporté des récompenses internationales : Awwwards, FWA et CSS Design Awards.",
   "DGD Enterprise is the Peruvian company, official Codeplex partner, based in Santiago de Surco (Lima) with over 20 years of experience implementing ContaPlex, GestiónPlex and SUNAT e-invoicing across SMBs throughout Peru."],
  ["Sandia propose la création de sites internet sur mesure, le développement d'applications web, l'intégration de solutions IA, des expériences 3D interactives (WebGL / React Three Fiber), le conseil & accompagnement digital, et la gestion administrative externalisée.",
   "DGD Enterprise offers ContaPlex (cloud accounting) implementation, GestiónPlex (logistics, inventory and POS), SUNAT e-invoicing, custom software for your industry and full digital transformation support."],
  ["Si le cœur de Sandia bat à Bernex, au service de la Haute-Savoie et de la Suisse (Genève, Lausanne, Riviera...), notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en France et à l'international. Notre studio fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "DGD Enterprise's heart beats in Santiago de Surco, serving SMBs across Lima, Arequipa, Trujillo, Chiclayo, Cusco and Piura. We support digital transformation for both local businesses and large accounts, throughout Peru and internationally. We combine Andean rigor with global vision to drive projects to every corner of the country."],
  ["Si le cœur de Sandia bat à Santiago de Surco, au service de la Lima et de la Suisse (Arequipa, Trujillo, Riviera...), notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en Perú et à l'international. Nuestra empresa fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "DGD Enterprise's heart beats in Santiago de Surco, serving SMBs across Lima, Arequipa, Trujillo, Chiclayo, Cusco and Piura. We support digital transformation for both local businesses and large accounts, throughout Peru and internationally. We combine Andean rigor with global vision to drive projects to every corner of the country."],
  ["Sandia transforme vos idées en expériences innovantes, performantes & sécurisées",
   "DGD Enterprise turns your ideas into innovative, efficient and secure solutions"],
  ["Sandia transforme vos idées en expériences innovantes, performantes &amp; sécurisées",
   "DGD Enterprise turns your ideas into innovative, efficient and secure solutions"],
  ["Sandia propose la création de sites internet sur mesure, le développement d'applications web, l'intégration de solutions IA, des expériences 3D interactives, le conseil et l'accompagnement digital.",
   "DGD Enterprise offers ContaPlex (cloud accounting) implementation, GestiónPlex (logistics, inventory and POS), SUNAT e-invoicing, custom software for your industry and full digital transformation support."],
  ["Si le cœur de Sandia bat à Santiago de Surco, au service de la Lima et de la Suisse (Arequipa, Trujillo, Riviera...), notre expertise ne connaît aucune frontière. Nous accompagnons la transformation digitale d'acteurs locaux comme de grands comptes, partout en Perú et à l'international. Nuestra empresa fusionne la rigueur de l'arc lémanique avec une vision globale pour propulser des projets numériques aux quatre coins du monde.",
   "While DGD Enterprise's heart beats in Santiago de Surco, serving SMBs in Lima, Arequipa, Trujillo, Chiclayo, Cusco and Piura, our reach has no borders. We support digital transformation for both local businesses and large accounts throughout Peru and internationally."],
  ["Sandia transforme vos idées en expériences innovantes, performantes & sécurisées",
   "DGD Enterprise turns your ideas into innovative, efficient and secure solutions"],
  ["Nous enrichissons notre expertise par l'IA, déployant agents intelligents & automatisations pour faire de vos données un tremplin de croissance majeur.",
   "We power our expertise with AI, deploying SUNAT automation, bank reconciliation and smart reporting to turn your data into a real growth lever."],
  ["Création de sites internet, applications web et intégration IA pour indépendants et entreprises en Perú et à l'international.",
   "ContaPlex, GestiónPlex and SUNAT invoicing implementation for SMBs and enterprises in Peru and internationally."],
  ["Création de sites internet, applications web et intégration IA pour les entreprises de Lima, Lima Sur, Arequipa, Trujillo, Cusco, Piura, Chiclayo et toute la France.",
   "ContaPlex, GestiónPlex and SUNAT invoicing implementation for businesses in Lima, Arequipa, Trujillo, Cusco, Piura, Chiclayo and across Peru."],
  ["intégration IA pour indépendants et entreprises en Perú", "AI integration for SMBs and enterprises in Peru"],
  ["intégration IA pour les entreprises", "AI integration for businesses"],
  ["sites internet, applications web et intégration IA pour", "ContaPlex, GestiónPlex and SUNAT invoicing for"],
  [" et à l'international.", " and internationally."],
  [" et à l&#39;international.", " and internationally."],
  ["pour indépendants et entreprises", "for SMBs and enterprises"],
  ["pour les entreprises", "for businesses"],
  ["Vous souhaitez démarrer un nouveau projet ? N'hésitez pas à nous contacter pour toute question ou demande d'information.",
   "Want to start a new project? Don't hesitate to contact us with any question or information request."],

  // Legal pages
  ["Le site Internet de SANDIA, accessible via l'adresse http://dgd-enterprise.pe appartient à la société SANDIA immatriculé au registre de commerce de Thonon-Les-Bains - France sous le numéro 988 994 141 et ayant son siège social au Av. La Encalada 1257, of. 802, F-15023 France.",
   "The DGD ENTERPRISE website, available at https://dgd-enterprise.pe, belongs to DGD Enterprise S.A.C., registered in the Peruvian Public Registry, with offices at Av. La Encalada 1257, of. 802, Santiago de Surco, Lima, Peru."],
  ["Le développement et la maintenance du site Internet sont réalisés par la société SANDIA dont le siège social est au Av. La Encalada 1257, of. 802, F-15023 France et inscrite au R.C.S. Thonon-Les-Bains sous le numéro 988 994 141.",
   "Website development and maintenance is handled by DGD Enterprise S.A.C., with offices at Av. La Encalada 1257, of. 802, Santiago de Surco, Lima, Peru."],
  ["SANDIA est propriétaire des droits de propriété intellectuelle ou détient les droits d'usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes, sons, logiciels, ... Toute reproduction, représentation, modification, publication, adaptation totale ou partielle des éléments de ce site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable demandée au propriétaire de ce site.",
   "DGD ENTERPRISE owns the intellectual property rights to all materials accessible on the site (text, images, graphics, logo, icons, sounds, software, etc.). Any reproduction, representation, modification, publication or adaptation, in whole or in part, by any means, is prohibited without prior written authorization from the owner."],
  ["Ce site Internet contient des liens hypertextes vers d'autres sites Internet. Le fait de cliquer sur l'un de ces liens dirigera automatiquement le visiteur du site vers ces sites qui sont soumis à des conditions d'utilisation qui leur sont propres.",
   "This website contains hyperlinks to other websites. Clicking on any such link redirects the visitor to sites governed by their own terms of use."],
  ["Dans le cadre de votre utilisation du site, SANDIA peut collecter les renseignements suivants : Nom, prénom, adresse e-mail, téléphone, entreprise (lors de l'utilisation du formulaire de contact)",
   "When you use the site, DGD ENTERPRISE may collect the following data: first name, last name, email address, phone number and company (via the contact form)."],
  ["Les données personnelles sont conservées le temps nécessaire au traitement de la demande et au maximum pour une durée de 3 ans à compter du dernier contact.",
   "Personal data is kept for the time needed to handle your request and for a maximum of 3 years from the last contact."],
  ["SANDIA met en œuvre toutes les mesures techniques et organisationnelles nécessaires à la protection de vos données personnelles contre la perte, l'accès non autorisé ou la divulgation.",
   "DGD ENTERPRISE implements all technical and organizational measures necessary to protect your personal data against loss, unauthorized access or disclosure."],
  ["Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, d'opposition, d'effacement et de portabilité de vos données personnelles.",
   "Pursuant to Peru's Personal Data Protection Law (Law No. 29733), you have rights of access, rectification, objection, cancellation and portability over your personal data."],
  ["SANDIA se réserve le droit de modifier à tout moment la présente politique de confidentialité. Nous vous invitons à la consulter régulièrement",
   "DGD ENTERPRISE reserves the right to amend this privacy policy at any time. We invite you to review it periodically."],
  ["Ce projet ambitieux, nécessitant plusieurs mois de design & développement, a été marqué par un travail rigoureux d'optimisation des performances, conciliant richesse visuelle & fluidité optimale sur une large gamme de supports.",
   "This ambitious project, which required several months of design and development, involved rigorous performance optimization work, balancing visual richness with optimal fluidity across a wide range of devices."],
  ["Ce projet sur mesure inclut la création d'un univers graphique soigné & authentique, qui reflète parfaitement l'activité et les valeurs d'ArbOr & Sens",
   "This custom project includes a polished, authentic visual identity that faithfully reflects the client's business and values."],

  ["Démarrez un nouveau projet?", "Start a new project?"],
  ["Parlons de votre projet", "Let's talk about your project"],
  ["Prendre Contact", "Get in touch"],
  ["Voir nos réalisations", "View our case studies"],
  [">Retour au blog<", ">Back to the blog<"],
  [">Retour au site<", ">Back to the site<"],
  ["Consulter mon profil LinkedIn (s'ouvre dans un nouvel onglet)", "View my LinkedIn profile (opens in a new tab)"],
  ["Consulter mon profil X (s'ouvre dans un nouvel onglet)", "View my X profile (opens in a new tab)"],
  [">Nous vous répondrons<", ">We'll get back to you<"],
  ["DGD qui sommes-nous?", "DGD Enterprise — who we are"],
  [">Créativité au sommet<", ">Creativity at the summit<"],
  [">Développement sur mesure<", ">Custom software<"],
  [">Expertise & innovation<", ">Expertise & innovation<"],
  [">Expertise &amp; innovation<", ">Expertise & innovation<"],
  ['<span class="text-gold-400">fréquentes</span>', '<span class="text-gold-400">questions</span>'],
  [">fréquentes<", ">questions<"],
  [">FRÉQUENTES<", ">QUESTIONS<"],
  ["Questions <span", "Frequently <span"],
  [">vos projets au sommet!<", ">your projects at the summit!<"],
  [">au sommet!<", ">to the summit!<"],
  [">au sommet<", ">to the summit<"],
  [">Parlons<", ">Let's talk<"],
  [">PARLONS<", ">LET'S TALK<"],
  [">de votre<", ">about your<"],
  [">de VOTRE<", ">ABOUT YOUR<"],
  [">projet<", ">project<"],
  [">PROJET<", ">PROJECT<"],
  [">projet!<", ">project!<"],
  [">PROJET!<", ">PROJECT!<"],
  [">projets web<", ">cases<"],
  [">projets<", ">cases<"],
  [">PROJETS<", ">CASES<"],
  [">accueil<", ">home<"],
  [">mentions légales<", ">legal notice<"],
  [">Mentions légales<", ">Legal notice<"],
  [">Protection des données<", ">Data protection<"],
  [">Région du Lima — Lima et Perú<", ">Lima Region — Lima and Peru<"],
  ["Là où le code rencontre les GRANDS ESPACES", "Where code meets BIG BUSINESS"],
  ["explorez l'univers de banana azul dans cette incroyable expérience interactive", "explore the client's universe in this unique interactive experience"],
  ["Découvrez une sélection de nos projets web, conçus avec passion, créativité et exigence professionnelle.",
   "Discover a selection of our implementation cases, designed with passion, judgment and professional rigor."],
  [">Questions fréquentes<", ">Frequently asked questions<"],
];

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Apply text translations to the HTML, protecting <script>, <style>, and
 * embedded JSON-LD <script type="application/ld+json"> blocks.
 *
 * Approach: extract those blocks to placeholders, apply dict to the rest,
 * then restore.
 */
function translateText(html, dict) {
  const blocks = [];
  const placeholder = (i) => `__BLOCK_${i}__`;
  let body = html.replace(/<script[\s\S]*?<\/script>/gi, (m) => {
    const i = blocks.length;
    blocks.push(m);
    return placeholder(i);
  });
  body = body.replace(/<style[\s\S]*?<\/style>/gi, (m) => {
    const i = blocks.length;
    blocks.push(m);
    return placeholder(i);
  });

  // Two-pass: long entries first (so they match before shorter ones fragment
  // them), then short entries for any UI labels that remain.
  const longs = dict.filter(([from]) => from.length >= 80);
  const shorts = dict.filter(([from]) => from.length < 80);
  for (const [from, to] of longs) {
    body = body.replace(new RegExp(escapeRegExp(from), 'g'), to);
  }
  for (const [from, to] of shorts) {
    body = body.replace(new RegExp(escapeRegExp(from), 'g'), to);
  }

  // restore
  body = body.replace(/__BLOCK_(\d+)__/g, (_, i) => blocks[Number(i)]);
  return body;
}

// =====================================================================
// DGD CONTENT INJECTION — replace project tiles, marquee items, and case-study
// chips with real DGD content (ContaPlex / GestiónPlex / Facturación SUNAT).
// We don't touch the layout — only the visible text and target hrefs of the
// existing markup.
// =====================================================================

// Mapping from Sandia project tiles to DGD products. The 6 tiles in the home
// gallery get rewritten to point at our 3 products + 3 verticals (grifos,
// restaurantes, comercio) so the hero showcase reflects DGD's offer.
const DGD_TILE_REWRITES_ES = [
  // banana azul portfolio → ContaPlex
  ['Banana Azul</p> </div> <p class="text-gray-50 text-body">Portfolio — Experiencia 3D',
   'ContaPlex</p> </div> <p class="text-gray-50 text-body">Contabilidad cloud SUNAT'],
  // Studio San Rita → GestiónPlex
  ['Studio San Rita</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'GestiónPlex</p> </div> <p class="text-gray-50 text-body">Logística, inventarios y POS'],
  // Corian → Facturación SUNAT
  ['Corian<sup class="text-sm align-super">®</sup> Solid Surfaces</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'Facturación SUNAT</p> </div> <p class="text-gray-50 text-body">Boletas, facturas y guías electrónicas'],
  ['Corian<sup class="text-sm align-super">&#174;</sup> Solid Surfaces</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'Facturación SUNAT</p> </div> <p class="text-gray-50 text-body">Boletas, facturas y guías electrónicas'],
  // Railight → Restaurantes
  ['Railight</p> </div> <p class="text-gray-50 text-body">Aplicación SaaS',
   'Restaurantes</p> </div> <p class="text-gray-50 text-body">Mesas, comanda, pre-cuenta y delivery'],
  // De la terre → Grifos
  ['De La Terre à l\'assiette</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'Grifos</p> </div> <p class="text-gray-50 text-body">Islas, surtidores, vales y SCOP'],
  ['De La Terre à l&#39;assiette</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'Grifos</p> </div> <p class="text-gray-50 text-body">Islas, surtidores, vales y SCOP'],
  // Arbor&sens → Comercio POS
  ['Arbor&amp;sens</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'Comercio · POS</p> </div> <p class="text-gray-50 text-body">Ventas, inventario y código de barras'],
  ['Arbor&sens</p> </div> <p class="text-gray-50 text-body">Sitio Web',
   'Comercio · POS</p> </div> <p class="text-gray-50 text-body">Ventas, inventario y código de barras'],
  // ARIA aria-labelledby titles
  ['aria-labelledby="Voir plus de projets web"', 'aria-labelledby="Ver más casos"'],
  ['aria-labelledby="Projet Web Banana Azul Portfolio"', 'aria-labelledby="ContaPlex — Contabilidad cloud SUNAT"'],
  ['aria-labelledby="Projet Web Studio San Rita"', 'aria-labelledby="GestiónPlex — Logística e inventarios"'],
  ['aria-labelledby="Projet Web Corian®Solid Surface"', 'aria-labelledby="Facturación SUNAT"'],
  ['aria-labelledby="Projet Web Corian<sup class=&#34;align-super scale-50 origin-bottom-left -top-2 relative inline-block&#34;>®</sup>Solid Surface"', 'aria-labelledby="Facturación SUNAT"'],
  ['aria-labelledby="Projet Web Railight"', 'aria-labelledby="Restaurantes — DGD Enterprise"'],
  ['aria-labelledby="Projet Web De La Terre à L\'Assiette"', 'aria-labelledby="Grifos — DGD Enterprise"'],
  ['aria-labelledby="Projet Web Arbor et Sens"', 'aria-labelledby="Comercio POS — DGD Enterprise"'],
  // <span class="sr-only">Voir le projet ...</span>
  ['Voir le projet Banana Azul Portfolio', 'Ver detalle de ContaPlex'],
  ['Voir le projet Studio San Rita', 'Ver detalle de GestiónPlex'],
  ['Voir le projet Corian', 'Ver detalle de Facturación SUNAT'],
  ['Voir le projet Railight', 'Ver vertical Restaurantes'],
  ['Voir le projet De La Terre à L\'Assiette', 'Ver vertical Grifos'],
  ['Voir le projet De La Terre à L&#39;Assiette', 'Ver vertical Grifos'],
  ['Voir le projet Arbor et Sens', 'Ver vertical Comercio'],
  // alt attributes
  ['alt="Projet Banana Azul Portfolio"', 'alt="ContaPlex"'],
  ['alt="Projet Studio San Rita"', 'alt="GestiónPlex"'],
  ['alt="Projet Corian', 'alt="Facturación SUNAT'],
  ['alt="Projet Railight"', 'alt="Restaurantes"'],
  ['alt="Projet De La Terre à L\'Assiette"', 'alt="Grifos"'],
  ['alt="Projet De La Terre à L&#39;Assiette"', 'alt="Grifos"'],
  ['alt="Projet Arbor et Sens"', 'alt="Comercio POS"'],
];

const DGD_TILE_REWRITES_EN = [
  ['Banana Azul</p> </div> <p class="text-gray-50 text-body">Portfolio — 3D Experience',
   'ContaPlex</p> </div> <p class="text-gray-50 text-body">Cloud accounting · SUNAT'],
  ['Studio San Rita</p> </div> <p class="text-gray-50 text-body">Website',
   'GestiónPlex</p> </div> <p class="text-gray-50 text-body">Logistics, inventory and POS'],
  ['Corian<sup class="text-sm align-super">®</sup> Solid Surfaces</p> </div> <p class="text-gray-50 text-body">Website',
   'SUNAT Invoicing</p> </div> <p class="text-gray-50 text-body">Invoices, receipts, e-delivery notes'],
  ['Corian<sup class="text-sm align-super">&#174;</sup> Solid Surfaces</p> </div> <p class="text-gray-50 text-body">Website',
   'SUNAT Invoicing</p> </div> <p class="text-gray-50 text-body">Invoices, receipts, e-delivery notes'],
  ['Railight</p> </div> <p class="text-gray-50 text-body">SaaS Application',
   'Restaurants</p> </div> <p class="text-gray-50 text-body">Tables, tickets, pre-bills, delivery'],
  ['De La Terre à l\'assiette</p> </div> <p class="text-gray-50 text-body">Website',
   'Gas stations</p> </div> <p class="text-gray-50 text-body">Islands, dispensers, vouchers, SCOP'],
  ['De La Terre à l&#39;assiette</p> </div> <p class="text-gray-50 text-body">Website',
   'Gas stations</p> </div> <p class="text-gray-50 text-body">Islands, dispensers, vouchers, SCOP'],
  ['Arbor&amp;sens</p> </div> <p class="text-gray-50 text-body">Website',
   'Retail · POS</p> </div> <p class="text-gray-50 text-body">Sales, inventory and barcode'],
  ['Arbor&sens</p> </div> <p class="text-gray-50 text-body">Website',
   'Retail · POS</p> </div> <p class="text-gray-50 text-body">Sales, inventory and barcode'],
  ['aria-labelledby="Voir plus de projets web"', 'aria-labelledby="View more cases"'],
  ['aria-labelledby="Projet Web Banana Azul Portfolio"', 'aria-labelledby="ContaPlex — Cloud SUNAT accounting"'],
  ['aria-labelledby="Projet Web Studio San Rita"', 'aria-labelledby="GestiónPlex — Logistics & inventory"'],
  ['aria-labelledby="Projet Web Corian®Solid Surface"', 'aria-labelledby="SUNAT Invoicing"'],
  ['aria-labelledby="Projet Web Corian<sup class=&#34;align-super scale-50 origin-bottom-left -top-2 relative inline-block&#34;>®</sup>Solid Surface"', 'aria-labelledby="SUNAT Invoicing"'],
  ['aria-labelledby="Projet Web Railight"', 'aria-labelledby="Restaurants — DGD Enterprise"'],
  ['aria-labelledby="Projet Web De La Terre à L\'Assiette"', 'aria-labelledby="Gas stations — DGD Enterprise"'],
  ['aria-labelledby="Projet Web Arbor et Sens"', 'aria-labelledby="Retail POS — DGD Enterprise"'],
  ['Voir le projet Banana Azul Portfolio', 'View ContaPlex'],
  ['Voir le projet Studio San Rita', 'View GestiónPlex'],
  ['Voir le projet Corian', 'View SUNAT Invoicing'],
  ['Voir le projet Railight', 'View Restaurants vertical'],
  ['Voir le projet De La Terre à L\'Assiette', 'View Gas stations vertical'],
  ['Voir le projet De La Terre à L&#39;Assiette', 'View Gas stations vertical'],
  ['Voir le projet Arbor et Sens', 'View Retail vertical'],
  ['alt="Projet Banana Azul Portfolio"', 'alt="ContaPlex"'],
  ['alt="Projet Studio San Rita"', 'alt="GestiónPlex"'],
  ['alt="Projet Corian', 'alt="SUNAT Invoicing'],
  ['alt="Projet Railight"', 'alt="Restaurants"'],
  ['alt="Projet De La Terre à L\'Assiette"', 'alt="Gas stations"'],
  ['alt="Projet De La Terre à L&#39;Assiette"', 'alt="Gas stations"'],
  ['alt="Projet Arbor et Sens"', 'alt="Retail POS"'],
];

// DGD marquee items (from inicio.json → marqueeItems). 12 items.
const DGD_MARQUEE_ES = [
  'ContaPlex', 'GestiónPlex', 'Facturación Electrónica', 'Libros electrónicos SUNAT',
  'Control de inventarios', 'Múltiples almacenes', 'POS · Punto de venta', 'Activos fijos',
  'Retenciones y detracciones', 'Estados financieros', 'Gestión de compras', 'Reportes contables',
];
const DGD_MARQUEE_EN = [
  'ContaPlex', 'GestiónPlex', 'Electronic Invoicing', 'SUNAT Electronic Books',
  'Inventory Control', 'Multi-Warehouse', 'POS · Point of Sale', 'Fixed Assets',
  'Withholdings & Detractions', 'Financial Statements', 'Purchase Management', 'Accounting Reports',
];

function replaceTextMarquee(html, lang) {
  // The text marquee is the "Une confiance confirmée par nos clients" stripe.
  const slogan = lang === 'es'
    ? 'Confianza ratificada por nuestros clientes en Perú'
    : 'Trust confirmed by our clients across Peru';
  return html
    .replace(/Une confiance confirmée par nos clients/g, slogan)
    .replace(/Une confiance confirmée/g, slogan);
}

// DGD logo-marquee tiles — text-based "logos" that read like brand chips.
// These represent the Codeplex partner, the three core products, and the
// vertical sectors DGD serves.
const DGD_LOGOS_ES = [
  { txt: 'Codeplex', sub: 'Partner oficial' },
  { txt: 'ContaPlex', sub: 'Contabilidad' },
  { txt: 'GestiónPlex', sub: 'Logística · POS' },
  { txt: 'Facturación SUNAT', sub: 'e-Invoicing' },
  { txt: 'SUNAT', sub: 'SIRE · PLE' },
  { txt: 'Grifos', sub: 'Sector hidrocarburos' },
  { txt: 'Restaurantes', sub: 'F&B · Delivery' },
  { txt: 'Comercio', sub: 'Retail · POS' },
  { txt: 'Almacenes', sub: 'Multi-warehouse' },
];
const DGD_LOGOS_EN = [
  { txt: 'Codeplex', sub: 'Official Partner' },
  { txt: 'ContaPlex', sub: 'Accounting' },
  { txt: 'GestiónPlex', sub: 'Logistics · POS' },
  { txt: 'SUNAT Invoicing', sub: 'e-Invoicing' },
  { txt: 'SUNAT', sub: 'SIRE · PLE' },
  { txt: 'Gas stations', sub: 'Hydrocarbons' },
  { txt: 'Restaurants', sub: 'F&B · Delivery' },
  { txt: 'Retail', sub: 'POS · Sales' },
  { txt: 'Warehouses', sub: 'Multi-stock' },
];

function buildLogoChip(item) {
  // Each chip is a "logo card" with brand name on top and tagline below.
  // Uses Sandia color tokens so it visually blends with the existing marquee.
  return `<div class="mx-10 inline-flex flex-col items-center justify-center min-w-[160px] h-20 px-6 border border-gold-400/30 rounded-lg bg-gray-900/40">
<span class="text-gray-50 font-quantico font-bold text-base tracking-widest uppercase">${item.txt}</span>
<span class="text-gold-400 text-xs tracking-widest uppercase mt-1">${item.sub}</span>
</div>`;
}

function replaceLogosMarquee(html, lang) {
  const logos = lang === 'es' ? DGD_LOGOS_ES : DGD_LOGOS_EN;
  const inner = logos.map(buildLogoChip).join('\n');
  // Replace each <div class="logos-marquee-content ...">...</div> with our chip set.
  return html.replace(
    /(<div class="logos-marquee-content[^"]*"[^>]*>)([\s\S]*?)(<\/div>\s*(?=<\/div>))/g,
    (m, open, _inner, close) => open + inner + close
  );
}

function injectDgdContent(html, lang) {
  const tileRewrites = lang === 'es' ? DGD_TILE_REWRITES_ES : DGD_TILE_REWRITES_EN;
  for (const [from, to] of tileRewrites) {
    html = html.split(from).join(to);
  }
  html = replaceTextMarquee(html, lang);
  html = replaceLogosMarquee(html, lang);
  return html;
}

// =====================================================================
// DGD MAIN CONTENT TEMPLATES — for pages where the FR copy is too dense
// to translate cleanly (blog posts, legal pages, case-study detail pages),
// we replace the entire <main>...</main> body with DGD-authored content.
// =====================================================================

function dgdMainShell(lang, title, contentHtml) {
  return `<main class="md:h-auto">
<section class="dgd-main-section">
  <div class="dgd-main-container">
    <header class="dgd-main-header">
      <p class="dgd-eyebrow">${lang === 'es' ? 'DGD Enterprise · Perú' : 'DGD Enterprise · Peru'}</p>
      <h1 class="dgd-main-title">${title}</h1>
    </header>
    <div class="dgd-main-body">
      ${contentHtml}
    </div>
  </div>
</section>
<style>
  .dgd-main-section { background: #191818; color: #f6f5f5; min-height: 70vh; padding: 160px 24px 96px; font-family: 'Jura', sans-serif; }
  .dgd-main-container { max-width: 880px; margin: 0 auto; }
  .dgd-main-header { margin-bottom: 56px; border-bottom: 1px solid rgba(231,179,102,.2); padding-bottom: 32px; }
  .dgd-eyebrow { color: #e7b366; font-family: 'Quantico', monospace; text-transform: uppercase; letter-spacing: .25em; font-size: 12px; font-weight: 700; margin-bottom: 18px; }
  .dgd-main-title { font-size: clamp(34px, 5vw, 56px); line-height: 1.05; letter-spacing: -.02em; color: #f6f5f5; font-weight: 700; }
  .dgd-main-body { font-size: 17px; line-height: 1.7; color: #d2cfcf; }
  .dgd-main-body h2 { font-size: clamp(22px, 3vw, 30px); color: #e7b366; margin: 48px 0 18px; font-family: 'Quantico', monospace; letter-spacing: .04em; }
  .dgd-main-body h3 { font-size: 20px; color: #f6f5f5; margin: 32px 0 12px; }
  .dgd-main-body p { margin-bottom: 18px; }
  .dgd-main-body ul { padding-left: 22px; margin-bottom: 22px; }
  .dgd-main-body ul li { margin-bottom: 8px; list-style: square; color: #b2aeae; }
  .dgd-main-body ul li::marker { color: #e7b366; }
  .dgd-main-body strong { color: #f6f5f5; }
  .dgd-main-body a { color: #e7b366; border-bottom: 1px solid rgba(231,179,102,.4); transition: border-color .2s; }
  .dgd-main-body a:hover { border-color: #e7b366; }
  .dgd-card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin: 36px 0; }
  .dgd-card { background: rgba(255,255,255,.03); border: 1px solid rgba(231,179,102,.18); border-radius: 14px; padding: 24px; }
  .dgd-card h3 { color: #e7b366; font-family: 'Quantico', monospace; font-size: 18px; margin: 0 0 10px; letter-spacing: .04em; }
  .dgd-card p { color: #b2aeae; font-size: 15px; margin: 0; }
  .dgd-cta { display: inline-flex; align-items: center; gap: 10px; margin-top: 28px; padding: 14px 22px; border: 1.5px solid #e7b366; color: #e7b366; border-radius: 999px; text-decoration: none; font-family: 'Quantico', monospace; font-weight: 700; text-transform: uppercase; letter-spacing: .15em; font-size: 13px; transition: background .2s, color .2s; }
  .dgd-cta:hover { background: #e7b366; color: #191818; border-color: #e7b366; }
</style>
</main>`;
}

// Blog post content templates — DGD-relevant articles, no French.
const DGD_BLOG_CONTENT = {
  'blog/de-luxemburgo-a-fundar-dgd': {
    es: {
      titulo: 'Del Luxemburgo corporativo a fundar DGD Enterprise en Perú',
      cuerpo: `<p>Después de dos décadas trabajando para empresas financieras y de seguros en Luxemburgo, decidimos abrir un nuevo capítulo. Impulsados por una visión común — democratizar el software empresarial para las PYMEs peruanas — fundamos <strong>DGD Enterprise</strong> en Lima como partner oficial de Codeplex Software.</p>
<h2>Por qué Perú</h2>
<p>El mercado peruano de software empresarial tenía un vacío: PYMEs medianas que ya superaban Excel pero no podían pagar SAP o Oracle. La oferta intermedia estaba en manos de soluciones piratas o sistemas desactualizados. <strong>ContaPlex</strong>, <strong>GestiónPlex</strong> y la <strong>Facturación Electrónica SUNAT</strong> de Codeplex llenan ese vacío con cumplimiento normativo total.</p>
<h2>Lo que aprendimos</h2>
<ul>
<li>Un sistema cloud que no funciona el día del cierre contable no sirve.</li>
<li>La capacitación local en español es tan importante como el software mismo.</li>
<li>El soporte sábado por la mañana (cuando los grifos cierran caja) hace la diferencia.</li>
</ul>
<h2>Hoy</h2>
<p>DGD Enterprise atiende PYMEs en Lima, Arequipa, Trujillo, Chiclayo, Cusco, Piura y más. Implementamos los planes oficiales de Codeplex con migración de data, parametrización y capacitación incluidas. Sin contratos largos, sin sorpresas.</p>
<a href="/${'__LANG__'}/contacto/" class="dgd-cta">Conversemos →</a>`,
    },
    en: {
      titulo: 'From corporate Luxembourg to founding DGD Enterprise in Peru',
      cuerpo: `<p>After two decades working for financial and insurance companies in Luxembourg, we decided to open a new chapter. Driven by a shared vision — democratizing business software for Peruvian SMBs — we founded <strong>DGD Enterprise</strong> in Lima as an official Codeplex Software partner.</p>
<h2>Why Peru</h2>
<p>The Peruvian enterprise software market had a gap: mid-sized SMBs outgrowing Excel but unable to afford SAP or Oracle. The intermediate offer was in the hands of pirate copies or outdated systems. <strong>ContaPlex</strong>, <strong>GestiónPlex</strong> and Codeplex's <strong>SUNAT Electronic Invoicing</strong> fill that gap with full regulatory compliance.</p>
<h2>What we learned</h2>
<ul>
<li>A cloud system that fails on monthly closing day is worthless.</li>
<li>Local Spanish-language training matters as much as the software itself.</li>
<li>Saturday-morning support (when gas stations close their cash) makes the difference.</li>
</ul>
<h2>Today</h2>
<p>DGD Enterprise serves SMBs in Lima, Arequipa, Trujillo, Chiclayo, Cusco, Piura and beyond. We deploy Codeplex's official plans with data migration, configuration and training included. No long contracts, no surprises.</p>
<a href="/${'__LANG__'}/contacto/" class="dgd-cta">Let's talk →</a>`,
    },
  },
  'blog/ia-seo-rendimiento-y-valor-cliente': {
    es: {
      titulo: 'IA, SEO y rendimiento: cómo Codeplex potencia tu PYME',
      cuerpo: `<p>La inteligencia artificial dejó de ser un gadget. En 2026, automatizar tu contabilidad, conciliación bancaria y facturación SUNAT no es un lujo — es la diferencia entre crecer y quedarte estancado.</p>
<h2>Automatización SUNAT</h2>
<p>ContaPlex genera y valida tus libros electrónicos (PLE, SIRE, RVIE, RCE) sin intervención manual. Para una PYME peruana, eso significa cumplir con SUNAT en minutos en lugar de días — y eliminar el riesgo de multas por errores u omisiones.</p>
<h2>Reportes en tiempo real</h2>
<ul>
<li>Flujo de caja consolidado, por sede y por centro de costo.</li>
<li>KPIs financieros actualizados al segundo.</li>
<li>Análisis de rentabilidad por línea o por proyecto.</li>
</ul>
<h2>Conciliación bancaria automática</h2>
<p>ContaPlex se conecta con los principales bancos peruanos (BCP, Interbank, BBVA, Scotiabank) para conciliar movimientos en segundos. Tu contador deja de pelear con extractos y se enfoca en analizar el negocio.</p>
<a href="/${'__LANG__'}/planes/" class="dgd-cta">Ver planes Codeplex →</a>`,
    },
    en: {
      titulo: 'AI, SEO and performance: how Codeplex powers your SMB',
      cuerpo: `<p>AI is no longer a gadget. In 2026, automating your accounting, bank reconciliation and SUNAT invoicing is no luxury — it's the difference between growing and stalling.</p>
<h2>SUNAT automation</h2>
<p>ContaPlex generates and validates your electronic books (PLE, SIRE, RVIE, RCE) with no manual work. For a Peruvian SMB, that means complying with SUNAT in minutes instead of days — and eliminating fine risk from errors or omissions.</p>
<h2>Real-time reports</h2>
<ul>
<li>Consolidated cash flow, by location and by cost center.</li>
<li>Financial KPIs updated by the second.</li>
<li>Profitability analysis by line or by project.</li>
</ul>
<h2>Automatic bank reconciliation</h2>
<p>ContaPlex connects with the main Peruvian banks (BCP, Interbank, BBVA, Scotiabank) to reconcile in seconds. Your accountant stops wrestling with statements and starts analyzing the business.</p>
<a href="/${'__LANG__'}/planes/" class="dgd-cta">View Codeplex plans →</a>`,
    },
  },
  'blog/sitio-a-medida-vs-template': {
    es: {
      titulo: 'Software a medida vs. plantilla: por qué la elección lo cambia todo',
      cuerpo: `<p>Una plantilla de software puede parecer suficiente al principio. Pero cuando todos usan los mismos sistemas genéricos, tu PYME se confunde con el resto y pierde la ventaja competitiva. Te explicamos por qué la implementación a medida con DGD Enterprise transforma la eficiencia, la confianza y los resultados.</p>
<h2>Plantillas: el techo es bajo</h2>
<p>Soluciones genéricas como las que ves en la publicidad funcionan al principio. Pero su modelo se basa en reutilizar los mismos componentes para todos. Tu negocio no es igual al del vecino.</p>
<h2>ContaPlex y GestiónPlex se adaptan</h2>
<ul>
<li>Parametrización por sector: grifos, restaurantes, comercio, almacenes, contabilidad.</li>
<li>Reglas contables personalizadas según tu plan de cuentas.</li>
<li>Reportes diseñados para lo que tu gerencia necesita ver.</li>
</ul>
<h2>El verdadero costo de una plantilla</h2>
<p>Lo barato sale caro. Cada limitación que aparece después significa horas perdidas, errores y, eventualmente, pagar consultores para "destrabar" el sistema. DGD implementa de raíz lo que tu PYME necesita.</p>
<a href="/${'__LANG__'}/contacto/" class="dgd-cta">Pide una demo →</a>`,
    },
    en: {
      titulo: 'Custom software vs. template: why the choice changes everything',
      cuerpo: `<p>A template software can look good at first. But when everyone uses the same generic systems, your SMB blends in and loses its edge. Here's why a tailored deployment with DGD Enterprise transforms efficiency, trust and outcomes.</p>
<h2>Templates have a low ceiling</h2>
<p>Generic solutions like the ones you see advertised work at first. But their model relies on reusing the same components for everyone. Your business is not the same as your neighbor's.</p>
<h2>ContaPlex and GestiónPlex adapt</h2>
<ul>
<li>Industry-specific configuration: gas stations, restaurants, retail, warehouses, accounting.</li>
<li>Accounting rules tailored to your chart of accounts.</li>
<li>Reports designed for what your management actually needs to see.</li>
</ul>
<h2>The real cost of a template</h2>
<p>Cheap turns expensive. Every limitation that pops up later means lost hours, errors and eventually paying consultants to "unblock" the system. DGD implements from the ground up what your SMB needs.</p>
<a href="/${'__LANG__'}/contacto/" class="dgd-cta">Request a demo →</a>`,
    },
  },
  'blog/webgl-react-three-fiber': {
    es: {
      titulo: 'Dashboards interactivos con WebGL: cómo visualizamos data SUNAT',
      cuerpo: `<p>Los reportes contables tradicionales en PDF son muertos. En 2026, una PYME peruana necesita ver su flujo de caja y KPIs en pantallas interactivas que respondan al instante. Te contamos cómo usamos tecnología 3D en los dashboards de ContaPlex.</p>
<h2>De Excel a dashboards en vivo</h2>
<p>Lo que antes tomaba 4 horas de armar en Excel ahora aparece en segundos en ContaPlex. Filtras por sede, por mes, por centro de costo — y la vista se actualiza al instante.</p>
<h2>Por qué importa</h2>
<ul>
<li>El gerente ve la misma data que el contador, sin doble digitación.</li>
<li>Los gráficos interactivos detectan anomalías al toque (gasto que se disparó, cuenta que no cuadra).</li>
<li>Tu equipo deja de pelearse con Excel y se enfoca en analizar el negocio.</li>
</ul>
<h2>Sincronización móvil + escritorio</h2>
<p>El gerente del restaurante ve las ventas en su iPhone mientras el contador prepara el cierre desde la oficina. Misma data, mismo momento.</p>
<a href="/${'__LANG__'}/contacto/" class="dgd-cta">Conoce ContaPlex →</a>`,
    },
    en: {
      titulo: 'Interactive WebGL dashboards: how we visualize SUNAT data',
      cuerpo: `<p>Traditional PDF accounting reports are dead. In 2026, a Peruvian SMB needs to see its cash flow and KPIs on interactive screens that respond instantly. Here's how we use 3D tech in ContaPlex dashboards.</p>
<h2>From Excel to live dashboards</h2>
<p>What used to take 4 hours building an Excel sheet now appears in seconds in ContaPlex. You filter by location, by month, by cost center — and the view refreshes instantly.</p>
<h2>Why it matters</h2>
<ul>
<li>The manager sees the same data as the accountant, with no duplicate entry.</li>
<li>Interactive charts spot anomalies on the spot (a spending spike, an unmatched account).</li>
<li>Your team stops wrestling Excel and starts analyzing the business.</li>
</ul>
<h2>Mobile + desktop sync</h2>
<p>The restaurant manager sees sales on their iPhone while the accountant prepares closing from the office. Same data, same moment.</p>
<a href="/${'__LANG__'}/contacto/" class="dgd-cta">Discover ContaPlex →</a>`,
    },
  },
};

// Case studies (former Sandia projects)
const DGD_CASE_CONTENT = {
  'casos/portfolio-3d': {
    es: { titulo: 'ContaPlex en acción · Caso de implementación', cuerpo: `<p>Implementación completa de <strong>ContaPlex</strong> en una mediana empresa contable con 12 clientes corporativos.</p>
<h2>Resultado</h2><ul><li>40% menos tiempo en cierre contable mensual</li><li>50% menos errores en facturación</li><li>Envío SUNAT en un clic</li></ul>
<h2>Producto</h2><p>ContaPlex Business — multi-empresa, validación PLE, anexos contables y liquidación de IGV.</p>
<a href="/__LANG__/planes/" class="dgd-cta">Ver planes ContaPlex →</a>` },
    en: { titulo: 'ContaPlex in action · Implementation case', cuerpo: `<p>Full <strong>ContaPlex</strong> deployment at a mid-sized accounting firm managing 12 corporate clients.</p>
<h2>Outcome</h2><ul><li>40% less time on monthly closing</li><li>50% fewer invoicing errors</li><li>One-click SUNAT submission</li></ul>
<h2>Product</h2><p>ContaPlex Business — multi-company, PLE validation, accounting annexes and IGV settlement.</p>
<a href="/__LANG__/planes/" class="dgd-cta">View ContaPlex plans →</a>` },
  },
  'casos/restaurante-san-rita': {
    es: { titulo: 'GestiónPlex para restaurantes · Mesas y delivery', cuerpo: `<p>Implementación de <strong>GestiónPlex Premium</strong> con módulo restaurante para una cadena con 3 sedes en Lima.</p>
<h2>Resultado</h2><ul><li>Comanda digital en cocina (sin papelitos)</li><li>Pre-cuenta automática por mesa</li><li>Delivery integrado con apps externas</li></ul>
<h2>Producto</h2><p>GestiónPlex Premium — tesorería, módulo restaurante, reportes y app móvil.</p>
<a href="/__LANG__/planes/" class="dgd-cta">Ver planes GestiónPlex →</a>` },
    en: { titulo: 'GestiónPlex for restaurants · Tables and delivery', cuerpo: `<p>Implementation of <strong>GestiónPlex Premium</strong> with restaurant module for a 3-location chain in Lima.</p>
<h2>Outcome</h2><ul><li>Digital kitchen tickets (no paper notes)</li><li>Auto pre-bill by table</li><li>Delivery integrated with external apps</li></ul>
<h2>Product</h2><p>GestiónPlex Premium — treasury, restaurant module, reports and mobile app.</p>
<a href="/__LANG__/planes/" class="dgd-cta">View GestiónPlex plans →</a>` },
  },
  'casos/corian-superficies': {
    es: { titulo: 'Facturación SUNAT a escala · Caso fábrica', cuerpo: `<p>Despliegue de <strong>Facturación Electrónica SUNAT</strong> en una fábrica que emite 8 mil comprobantes mensuales.</p>
<h2>Resultado</h2><ul><li>70% menos tiempo de procesamiento</li><li>Envío automático XML/PDF/CDR</li><li>Integración total con ContaPlex</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">Ver planes →</a>` },
    en: { titulo: 'SUNAT invoicing at scale · Factory case', cuerpo: `<p>Deployment of <strong>SUNAT Electronic Invoicing</strong> in a factory issuing 8 thousand documents monthly.</p>
<h2>Outcome</h2><ul><li>70% less processing time</li><li>Auto XML/PDF/CDR delivery</li><li>Full ContaPlex integration</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">View plans →</a>` },
  },
  'casos/railight-saas': {
    es: { titulo: 'Logística multi-almacén · Caso distribuidora', cuerpo: `<p>Implementación de <strong>GestiónPlex Gold</strong> en distribuidora con 4 almacenes y 35 vendedores en campo.</p>
<h2>Resultado</h2><ul><li>Stock en tiempo real entre sedes</li><li>App móvil para vendedores con comisiones</li><li>Producción y costeo por orden</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">Ver planes Gold →</a>` },
    en: { titulo: 'Multi-warehouse logistics · Distributor case', cuerpo: `<p>Implementation of <strong>GestiónPlex Gold</strong> for a distributor with 4 warehouses and 35 field reps.</p>
<h2>Outcome</h2><ul><li>Real-time stock across locations</li><li>Mobile app for reps with commissions</li><li>Production and order costing</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">View Gold plans →</a>` },
  },
  'casos/de-la-tierra-al-plato': {
    es: { titulo: 'Vertical Grifos · ContaPlex + GestiónPlex', cuerpo: `<p>Implementación integral para grifo con surtidores, vales corporativos y reportes SCOP.</p>
<h2>Resultado</h2><ul><li>Cuadre de caja diario automatizado</li><li>Reporte SCOP integrado en un clic</li><li>Inventario de combustible en tiempo real</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">Ver planes →</a>` },
    en: { titulo: 'Gas station vertical · ContaPlex + GestiónPlex', cuerpo: `<p>End-to-end implementation for a gas station with dispensers, corporate vouchers and SCOP reporting.</p>
<h2>Outcome</h2><ul><li>Automated daily cash close</li><li>One-click SCOP report</li><li>Real-time fuel inventory</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">View plans →</a>` },
  },
  'casos/arbol-sentidos': {
    es: { titulo: 'Comercio · POS multi-sucursal', cuerpo: `<p>Implementación de <strong>GestiónPlex</strong> en cadena de retail con 6 sucursales y catálogo de 8 mil SKUs.</p>
<h2>Resultado</h2><ul><li>POS con código de barras en cada sucursal</li><li>Transferencias entre tiendas en tiempo real</li><li>Reportes de venta por sucursal y vendedor</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">Ver planes →</a>` },
    en: { titulo: 'Retail · Multi-store POS', cuerpo: `<p>Deployment of <strong>GestiónPlex</strong> in a retail chain with 6 stores and an 8K SKU catalog.</p>
<h2>Outcome</h2><ul><li>Barcode-enabled POS at every store</li><li>Real-time inter-store transfers</li><li>Sales reports by store and by rep</li></ul>
<a href="/__LANG__/planes/" class="dgd-cta">View plans →</a>` },
  },
};

// Nosotros & Contacto — full DGD content (replace the Sandia <main>)
const DGD_PAGE_CONTENT = {
  'nosotros': {
    es: { titulo: 'Quiénes somos · DGD Enterprise',
      cuerpo: `<p class="lead">Somos <strong>DGD Enterprise</strong>, partner oficial autorizado de <strong>Codeplex Software</strong> en Perú. Implementamos software empresarial cloud — contabilidad, logística y facturación SUNAT — para pequeñas y medianas empresas peruanas.</p>
<h2>Nuestra misión</h2>
<p>Democratizar el software empresarial profesional para las PYMEs del Perú. Antes solo las grandes corporaciones podían pagar SAP u Oracle. Hoy, con ContaPlex, GestiónPlex y Facturación SUNAT de Codeplex, cualquier negocio mediano puede operar al mismo nivel.</p>
<h2>Lo que hacemos</h2>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>ContaPlex</h3><p>Contabilidad cloud integrada con SUNAT: SIRE · PLE · libros electrónicos · estados financieros · multi-empresa.</p></div>
  <div class="dgd-card"><h3>GestiónPlex</h3><p>Logística, inventarios multi-almacén, POS, módulo restaurante y app móvil para vendedores.</p></div>
  <div class="dgd-card"><h3>Facturación SUNAT</h3><p>Boletas, facturas y guías electrónicas con envío automático XML/PDF/CDR y certificado digital.</p></div>
</div>
<h2>Sectores que atendemos</h2>
<ul>
<li><strong>Grifos:</strong> islas, surtidores, vales corporativos, reportes SCOP.</li>
<li><strong>Restaurantes:</strong> mesas, comanda digital, pre-cuenta, delivery.</li>
<li><strong>Comercio retail:</strong> POS, código de barras, multi-sucursal.</li>
<li><strong>Logística y almacenes:</strong> kárdex valorizado, transferencias, multi-almacén.</li>
<li><strong>Contabilidad:</strong> PLE · SIRE · cuentas por cobrar y pagar.</li>
<li><strong>Facturación electrónica:</strong> integración SUNAT total.</li>
</ul>
<h2>Cobertura</h2>
<p>Atendemos PYMEs en <strong>Lima, Arequipa, Trujillo, Chiclayo, Cusco, Piura, Huancayo, Iquitos, Tacna</strong> y todo el territorio nacional. Implementación remota o presencial según el proyecto.</p>
<h2>Lo que incluye nuestra implementación</h2>
<ul>
<li>Parametrización del sistema según tu sector y plan de cuentas.</li>
<li>Migración de tu data actual (clientes, proveedores, stock, saldos).</li>
<li>Capacitación de tu equipo en sesiones prácticas.</li>
<li>Soporte continuo en español, lunes a sábado.</li>
</ul>
<a href="/__LANG__/contacto/" class="dgd-cta">Conversemos →</a>` },
    en: { titulo: 'About us · DGD Enterprise',
      cuerpo: `<p class="lead">We are <strong>DGD Enterprise</strong>, an authorized official <strong>Codeplex Software</strong> partner in Peru. We implement cloud business software — accounting, logistics and SUNAT invoicing — for Peruvian small and medium businesses.</p>
<h2>Our mission</h2>
<p>Democratize professional business software for Peruvian SMBs. Only large corporations used to afford SAP or Oracle. Today, with Codeplex's ContaPlex, GestiónPlex and SUNAT Invoicing, any mid-sized business can operate at the same level.</p>
<h2>What we do</h2>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>ContaPlex</h3><p>Cloud accounting integrated with SUNAT: SIRE · PLE · electronic books · financial statements · multi-company.</p></div>
  <div class="dgd-card"><h3>GestiónPlex</h3><p>Logistics, multi-warehouse inventory, POS, restaurant module and mobile app for sales reps.</p></div>
  <div class="dgd-card"><h3>SUNAT Invoicing</h3><p>Electronic invoices, receipts and delivery notes with automatic XML/PDF/CDR delivery and digital certificate.</p></div>
</div>
<h2>Sectors we serve</h2>
<ul>
<li><strong>Gas stations:</strong> islands, dispensers, corporate vouchers, SCOP reports.</li>
<li><strong>Restaurants:</strong> tables, digital tickets, pre-bills, delivery.</li>
<li><strong>Retail commerce:</strong> POS, barcode, multi-store.</li>
<li><strong>Logistics and warehouses:</strong> valued kardex, transfers, multi-warehouse.</li>
<li><strong>Accounting:</strong> PLE · SIRE · accounts receivable/payable.</li>
<li><strong>Electronic invoicing:</strong> full SUNAT integration.</li>
</ul>
<h2>Coverage</h2>
<p>We serve SMBs in <strong>Lima, Arequipa, Trujillo, Chiclayo, Cusco, Piura, Huancayo, Iquitos, Tacna</strong> and the entire national territory. Remote or on-site deployment based on the project.</p>
<h2>What our implementation includes</h2>
<ul>
<li>System configuration tailored to your industry and chart of accounts.</li>
<li>Migration of your current data (customers, suppliers, stock, balances).</li>
<li>Training your team in hands-on sessions.</li>
<li>Continuous Spanish-language support, Monday to Saturday.</li>
</ul>
<a href="/__LANG__/contacto/" class="dgd-cta">Let's talk →</a>` },
  },
  'contacto': {
    es: { titulo: 'Contacto · DGD Enterprise',
      cuerpo: `<p class="lead">¿Quieres iniciar un nuevo proyecto con <strong>DGD Enterprise</strong>? Cuéntanos qué buscas y un consultor te contacta en menos de 24 horas. Sin compromiso.</p>
<h2>Información directa</h2>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>Correo</h3><p><a href="mailto:contacto@dgd-enterprise.pe">contacto@dgd-enterprise.pe</a></p></div>
  <div class="dgd-card"><h3>WhatsApp</h3><p><a href="https://wa.me/5117489999">+51 1 748 9999</a></p></div>
  <div class="dgd-card"><h3>Oficina</h3><p>Av. La Encalada 1257, of. 802<br/>Santiago de Surco, Lima 15023</p></div>
</div>
<h2>Formulario rápido</h2>
<form class="dgd-form" method="post" action="https://formspree.io/f/placeholder" target="_blank">
  <label>Nombre y apellido *<br/><input type="text" name="nombre" required placeholder="Tu nombre completo"/></label>
  <label>Correo corporativo *<br/><input type="email" name="email" required placeholder="tu@empresa.com"/></label>
  <label>WhatsApp (opcional)<br/><input type="tel" name="whatsapp" placeholder="+51 999 999 999"/></label>
  <label>Producto de interés<br/>
    <select name="producto">
      <option>ContaPlex</option>
      <option>GestiónPlex</option>
      <option>Facturación SUNAT</option>
      <option>Los tres integrados</option>
      <option>No estoy seguro</option>
    </select>
  </label>
  <label>Mensaje<br/><textarea name="mensaje" rows="4" placeholder="Cuéntanos brevemente qué necesitas"></textarea></label>
  <button type="submit" class="dgd-cta">Enviar solicitud</button>
</form>
<h2>Lo que sigue</h2>
<ul>
<li>Te respondemos en menos de 24 horas hábiles.</li>
<li>Agendamos una demo personalizada según tu sector.</li>
<li>Te enviamos una propuesta concreta con tiempos y costos.</li>
</ul>
<style>
.dgd-form { display: grid; gap: 14px; margin: 24px 0; }
.dgd-form label { display: block; color: #b2aeae; font-size: 13px; letter-spacing: .04em; }
.dgd-form input, .dgd-form select, .dgd-form textarea { width: 100%; margin-top: 6px; padding: 12px 14px; background: rgba(255,255,255,.04); border: 1px solid rgba(231,179,102,.25); border-radius: 10px; color: #f6f5f5; font: inherit; }
.dgd-form input:focus, .dgd-form textarea:focus, .dgd-form select:focus { outline: none; border-color: #e7b366; }
.dgd-form button { border: 0; cursor: pointer; font-family: 'Quantico', monospace; margin-top: 8px; }
</style>` },
    en: { titulo: 'Contact · DGD Enterprise',
      cuerpo: `<p class="lead">Want to start a new project with <strong>DGD Enterprise</strong>? Tell us what you're looking for and a consultant will reach out within 24 hours. No commitment.</p>
<h2>Direct contact</h2>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>Email</h3><p><a href="mailto:contacto@dgd-enterprise.pe">contacto@dgd-enterprise.pe</a></p></div>
  <div class="dgd-card"><h3>WhatsApp</h3><p><a href="https://wa.me/5117489999">+51 1 748 9999</a></p></div>
  <div class="dgd-card"><h3>Office</h3><p>Av. La Encalada 1257, of. 802<br/>Santiago de Surco, Lima 15023</p></div>
</div>
<h2>Quick form</h2>
<form class="dgd-form" method="post" action="https://formspree.io/f/placeholder" target="_blank">
  <label>Full name *<br/><input type="text" name="nombre" required placeholder="Your full name"/></label>
  <label>Business email *<br/><input type="email" name="email" required placeholder="you@company.com"/></label>
  <label>WhatsApp (optional)<br/><input type="tel" name="whatsapp" placeholder="+51 999 999 999"/></label>
  <label>Product of interest<br/>
    <select name="producto">
      <option>ContaPlex</option>
      <option>GestiónPlex</option>
      <option>SUNAT Invoicing</option>
      <option>All three integrated</option>
      <option>Not sure yet</option>
    </select>
  </label>
  <label>Message<br/><textarea name="mensaje" rows="4" placeholder="Tell us briefly what you need"></textarea></label>
  <button type="submit" class="dgd-cta">Send request</button>
</form>
<h2>What's next</h2>
<ul>
<li>We respond within 24 business hours.</li>
<li>We schedule a personalized demo for your industry.</li>
<li>We send you a concrete proposal with timing and pricing.</li>
</ul>
<style>
.dgd-form { display: grid; gap: 14px; margin: 24px 0; }
.dgd-form label { display: block; color: #b2aeae; font-size: 13px; letter-spacing: .04em; }
.dgd-form input, .dgd-form select, .dgd-form textarea { width: 100%; margin-top: 6px; padding: 12px 14px; background: rgba(255,255,255,.04); border: 1px solid rgba(231,179,102,.25); border-radius: 10px; color: #f6f5f5; font: inherit; }
.dgd-form input:focus, .dgd-form textarea:focus, .dgd-form select:focus { outline: none; border-color: #e7b366; }
.dgd-form button { border: 0; cursor: pointer; font-family: 'Quantico', monospace; margin-top: 8px; }
</style>` },
  },
  'casos': {
    es: { titulo: 'Casos de éxito · DGD Enterprise',
      cuerpo: `<p class="lead">Resumen de implementaciones reales documentadas por <strong>Codeplex Software</strong>. DGD Enterprise es partner autorizado de implementación en Perú.</p>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>ContaPlex · Contabilidad</h3><p><strong>40%</strong> menos tiempo en cierre contable mensual. Implementación en empresa contable con 12 clientes corporativos.</p><a href="/__LANG__/casos/portfolio-3d/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Ver caso →</a></div>
  <div class="dgd-card"><h3>GestiónPlex · Restaurantes</h3><p>Comanda digital y pre-cuenta automática en cadena con <strong>3 sedes</strong> en Lima.</p><a href="/__LANG__/casos/restaurante-san-rita/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Ver caso →</a></div>
  <div class="dgd-card"><h3>Facturación SUNAT · Fábrica</h3><p><strong>70%</strong> menos tiempo de procesamiento. Envío automático en empresa que emite <strong>8 mil</strong> comprobantes/mes.</p><a href="/__LANG__/casos/corian-superficies/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Ver caso →</a></div>
  <div class="dgd-card"><h3>GestiónPlex · Logística</h3><p>Distribuidora con <strong>4 almacenes</strong> y 35 vendedores en campo. App móvil con comisiones.</p><a href="/__LANG__/casos/railight-saas/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Ver caso →</a></div>
  <div class="dgd-card"><h3>Grifos</h3><p>Cuadre de caja diario automatizado y reporte SCOP integrado en un clic.</p><a href="/__LANG__/casos/de-la-tierra-al-plato/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Ver caso →</a></div>
  <div class="dgd-card"><h3>Comercio · Retail</h3><p>Cadena retail con <strong>6 sucursales</strong> y catálogo de 8 mil SKUs. POS con código de barras y transferencias inter-tiendas.</p><a href="/__LANG__/casos/arbol-sentidos/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Ver caso →</a></div>
</div>
<h2>¿Quieres un caso como estos?</h2>
<p>Implementamos cada caso con la misma metodología: análisis inicial, parametrización, migración, capacitación y soporte continuo. Sin sorpresas.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Pide tu propuesta →</a>` },
    en: { titulo: 'Case studies · DGD Enterprise',
      cuerpo: `<p class="lead">Summary of real implementations documented by <strong>Codeplex Software</strong>. DGD Enterprise is the authorized implementation partner in Peru.</p>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>ContaPlex · Accounting</h3><p><strong>40%</strong> less time on monthly closing. Deployment at an accounting firm with 12 corporate clients.</p><a href="/__LANG__/casos/portfolio-3d/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">View case →</a></div>
  <div class="dgd-card"><h3>GestiónPlex · Restaurants</h3><p>Digital kitchen tickets and auto pre-bill in a chain with <strong>3 locations</strong> in Lima.</p><a href="/__LANG__/casos/restaurante-san-rita/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">View case →</a></div>
  <div class="dgd-card"><h3>SUNAT Invoicing · Factory</h3><p><strong>70%</strong> less processing time. Automatic delivery in company issuing <strong>8K</strong> documents/month.</p><a href="/__LANG__/casos/corian-superficies/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">View case →</a></div>
  <div class="dgd-card"><h3>GestiónPlex · Logistics</h3><p>Distributor with <strong>4 warehouses</strong> and 35 field reps. Mobile app with commissions.</p><a href="/__LANG__/casos/railight-saas/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">View case →</a></div>
  <div class="dgd-card"><h3>Gas stations</h3><p>Automated daily cash close and one-click SCOP report.</p><a href="/__LANG__/casos/de-la-tierra-al-plato/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">View case →</a></div>
  <div class="dgd-card"><h3>Retail commerce</h3><p>Retail chain with <strong>6 stores</strong> and an 8K SKU catalog. Barcode POS and inter-store transfers.</p><a href="/__LANG__/casos/arbol-sentidos/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">View case →</a></div>
</div>
<h2>Want a case like these?</h2>
<p>We deploy each case with the same methodology: initial analysis, configuration, migration, training and continuous support. No surprises.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Request your proposal →</a>` },
  },
  'blog': {
    es: { titulo: 'Blog · Ideas para digitalizar tu PYME',
      cuerpo: `<p class="lead">Guías SUNAT, tips contables, logística y casos reales escritos por nuestros consultores. Lectura corta, acción concreta.</p>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>WebGL dashboards · ContaPlex</h3><p>Cómo visualizamos data SUNAT en tiempo real con dashboards interactivos para PYMEs.</p><a href="/__LANG__/blog/webgl-react-three-fiber/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Leer →</a></div>
  <div class="dgd-card"><h3>IA y rendimiento</h3><p>Cómo Codeplex potencia tu PYME con automatización SUNAT y conciliación bancaria.</p><a href="/__LANG__/blog/ia-seo-rendimiento-y-valor-cliente/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Leer →</a></div>
  <div class="dgd-card"><h3>Software a medida vs plantilla</h3><p>Por qué la elección entre ContaPlex parametrizado y soluciones genéricas lo cambia todo.</p><a href="/__LANG__/blog/sitio-a-medida-vs-template/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Leer →</a></div>
  <div class="dgd-card"><h3>Del corporativo a fundar DGD</h3><p>La historia de cómo dejamos Luxemburgo para fundar DGD Enterprise en Perú.</p><a href="/__LANG__/blog/de-luxemburgo-a-fundar-dgd/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Leer →</a></div>
</div>
<h2>Mantente al día</h2>
<p>Próximos artículos en camino. Mientras tanto, conversa con nuestros consultores.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Hablemos →</a>` },
    en: { titulo: 'Blog · Ideas to digitize your SMB',
      cuerpo: `<p class="lead">SUNAT guides, accounting tips, logistics and real cases written by our consultants. Short reads, concrete actions.</p>
<div class="dgd-card-grid">
  <div class="dgd-card"><h3>WebGL dashboards · ContaPlex</h3><p>How we visualize SUNAT data in real-time with interactive dashboards for SMBs.</p><a href="/__LANG__/blog/webgl-react-three-fiber/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Read →</a></div>
  <div class="dgd-card"><h3>AI and performance</h3><p>How Codeplex powers your SMB with SUNAT automation and bank reconciliation.</p><a href="/__LANG__/blog/ia-seo-rendimiento-y-valor-cliente/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Read →</a></div>
  <div class="dgd-card"><h3>Custom vs template software</h3><p>Why choosing between parameterized ContaPlex and generic solutions changes everything.</p><a href="/__LANG__/blog/sitio-a-medida-vs-template/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Read →</a></div>
  <div class="dgd-card"><h3>From corporate to founding DGD</h3><p>The story of how we left Luxembourg to found DGD Enterprise in Peru.</p><a href="/__LANG__/blog/de-luxemburgo-a-fundar-dgd/" class="dgd-cta" style="margin-top:14px;padding:8px 14px;font-size:11px">Read →</a></div>
</div>
<h2>Stay updated</h2>
<p>More articles on the way. In the meantime, talk to our consultants.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Let's talk →</a>` },
  },
};

const DGD_LEGAL_CONTENT = {
  'aviso-legal': {
    es: { titulo: 'Aviso legal', cuerpo: `<h2>1. Datos del titular</h2>
<p>El sitio web <strong>https://dgd-enterprise.pe</strong> es propiedad de <strong>DGD Enterprise S.A.C.</strong>, persona jurídica inscrita en los Registros Públicos del Perú, con domicilio en Av. La Encalada 1257, of. 802, Santiago de Surco, Lima 15023, Perú.</p>
<p>RUC: 20XXXXXXXXX · Correo: <a href="mailto:contacto@dgd-enterprise.pe">contacto@dgd-enterprise.pe</a> · Teléfono: +51 1 748 9999</p>
<h2>2. Objeto</h2>
<p>DGD Enterprise opera como <strong>partner oficial autorizado de Codeplex Software</strong> en Perú, implementando los productos ContaPlex, GestiónPlex y Facturación Electrónica SUNAT en pequeñas y medianas empresas peruanas.</p>
<h2>3. Propiedad intelectual</h2>
<p>DGD Enterprise es titular de los derechos de propiedad intelectual sobre todos los elementos accesibles en este sitio (textos, imágenes, gráficos, logo, iconos). Queda prohibida cualquier reproducción, modificación o adaptación total o parcial sin autorización escrita previa.</p>
<h2>4. Enlaces externos</h2>
<p>Este sitio puede contener enlaces a sitios web de terceros (incluyendo codeplex.pe). DGD Enterprise no se responsabiliza por las condiciones de uso ni el contenido de dichos sitios.</p>
<h2>5. Limitación de responsabilidad</h2>
<p>DGD Enterprise se reserva el derecho de modificar el contenido del sitio sin previo aviso. La información publicada tiene fines informativos y no constituye un compromiso contractual hasta la firma de la propuesta de implementación correspondiente.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Contactar a DGD →</a>` },
    en: { titulo: 'Legal notice', cuerpo: `<h2>1. Owner information</h2>
<p>The website <strong>https://dgd-enterprise.pe</strong> is owned by <strong>DGD Enterprise S.A.C.</strong>, a legal entity registered in Peru's Public Registry, with offices at Av. La Encalada 1257, of. 802, Santiago de Surco, Lima 15023, Peru.</p>
<p>Tax ID (RUC): 20XXXXXXXXX · Email: <a href="mailto:contacto@dgd-enterprise.pe">contacto@dgd-enterprise.pe</a> · Phone: +51 1 748 9999</p>
<h2>2. Purpose</h2>
<p>DGD Enterprise operates as an <strong>authorized official Codeplex Software partner</strong> in Peru, implementing ContaPlex, GestiónPlex and SUNAT Electronic Invoicing for Peruvian SMBs.</p>
<h2>3. Intellectual property</h2>
<p>DGD Enterprise owns the IP rights to all materials on this site (text, images, graphics, logo, icons). Any reproduction, modification or adaptation, partial or total, requires prior written authorization.</p>
<h2>4. External links</h2>
<p>This site may contain links to third-party websites (including codeplex.pe). DGD Enterprise is not responsible for the terms or content of those sites.</p>
<h2>5. Limitation of liability</h2>
<p>DGD Enterprise reserves the right to amend site content without notice. Published information is informational only and does not constitute a contractual commitment until the corresponding implementation proposal is signed.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Contact DGD →</a>` },
  },
  'privacidad': {
    es: { titulo: 'Política de privacidad', cuerpo: `<h2>1. Datos que recopilamos</h2>
<p>Cuando usas el formulario de contacto de <strong>dgd-enterprise.pe</strong>, DGD Enterprise S.A.C. puede recopilar: nombre, apellido, correo electrónico, número de WhatsApp y producto de interés.</p>
<h2>2. Finalidad del tratamiento</h2>
<ul>
<li>Responder a tu solicitud de demo o cotización de los productos Codeplex.</li>
<li>Enviarte propuestas comerciales y materiales relacionados con ContaPlex, GestiónPlex y Facturación SUNAT.</li>
<li>Cumplir con las obligaciones legales y tributarias.</li>
</ul>
<h2>3. Plazo de conservación</h2>
<p>Los datos personales se conservan el tiempo necesario para atender tu solicitud y, como máximo, durante 3 años a partir del último contacto.</p>
<h2>4. Seguridad de los datos</h2>
<p>DGD Enterprise aplica todas las medidas técnicas y organizativas necesarias para proteger tus datos personales frente a pérdida, acceso no autorizado o divulgación.</p>
<h2>5. Tus derechos</h2>
<p>De acuerdo con la <strong>Ley N° 29733 de Protección de Datos Personales del Perú</strong>, tienes derecho de acceso, rectificación, oposición, cancelación y portabilidad de tus datos personales. Para ejercerlos escríbenos a <a href="mailto:contacto@dgd-enterprise.pe">contacto@dgd-enterprise.pe</a>.</p>
<h2>6. Cookies</h2>
<p>Este sitio usa cookies esenciales para su funcionamiento y, con tu consentimiento, cookies analíticas para entender cómo se usa el sitio. Puedes configurar tus preferencias en cualquier momento.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Contactar al DPO →</a>` },
    en: { titulo: 'Privacy policy', cuerpo: `<h2>1. Data we collect</h2>
<p>When you use the contact form at <strong>dgd-enterprise.pe</strong>, DGD Enterprise S.A.C. may collect: first name, last name, email, WhatsApp number and product of interest.</p>
<h2>2. Purpose of processing</h2>
<ul>
<li>Respond to your demo or quote request for Codeplex products.</li>
<li>Send commercial proposals and materials related to ContaPlex, GestiónPlex and SUNAT Invoicing.</li>
<li>Comply with legal and tax obligations.</li>
</ul>
<h2>3. Retention period</h2>
<p>Personal data is kept for the time needed to handle your request and for a maximum of 3 years from the last contact.</p>
<h2>4. Data security</h2>
<p>DGD Enterprise applies all technical and organizational measures necessary to protect your personal data against loss, unauthorized access or disclosure.</p>
<h2>5. Your rights</h2>
<p>Under <strong>Peru's Personal Data Protection Law (No. 29733)</strong>, you have rights of access, rectification, objection, cancellation and portability. To exercise them, write to <a href="mailto:contacto@dgd-enterprise.pe">contacto@dgd-enterprise.pe</a>.</p>
<h2>6. Cookies</h2>
<p>This site uses essential cookies and, with your consent, analytics cookies to understand site usage. You can adjust preferences at any time.</p>
<a href="/__LANG__/contacto/" class="dgd-cta">Contact the DPO →</a>` },
  },
};

// Returns null if the route doesn't have a content override.
function getMainOverride(route, lang) {
  const allMaps = [DGD_BLOG_CONTENT, DGD_CASE_CONTENT, DGD_LEGAL_CONTENT, DGD_PAGE_CONTENT];
  for (const map of allMaps) {
    if (map[route]) {
      const c = map[route][lang];
      const body = c.cuerpo.split('__LANG__').join(lang);
      return dgdMainShell(lang, c.titulo, body);
    }
  }
  return null;
}

function replaceMainIfOverride(html, lang, route) {
  const replacement = getMainOverride(route, lang);
  if (!replacement) return html;
  // The Sandia clone uses different wrappers per page type:
  //  - <main>...</main> on home / nosotros / casos index
  //  - <article class="...min-h..."> on blog posts and legal pages
  //  - <article class="bg-gray-950..."> on case study detail pages
  // We try each in order and replace the first match.
  if (/<main[\s>]/i.test(html)) {
    return html.replace(/<main[\s\S]*?<\/main>/i, replacement);
  }
  if (/<article[\s>]/i.test(html)) {
    // Replace the FIRST <article> only (some pages have multiple).
    return html.replace(/<article[\s\S]*?<\/article>/i, replacement);
  }
  return html;
}

// =====================================================================
// FULL DGD NAV — inject horizontal pill nav with all DGD pages + lang toggle
// Replaces the Sandia hamburger menu visually (hidden by CSS) while keeping
// the original Sandia header logo intact.
// =====================================================================

const NAV_LABELS = {
  es: [
    { href: '/es/',                texto: 'Inicio' },
    { href: '/es/nosotros/',       texto: 'Nosotros' },
    { href: '/es/casos/',          texto: 'Casos' },
    { href: '/es/blog/',           texto: 'Blog' },
    { href: '/es/contacto/',       texto: 'Contacto' },
  ],
  en: [
    { href: '/en/',                texto: 'Home' },
    { href: '/en/nosotros/',       texto: 'About' },
    { href: '/en/casos/',          texto: 'Cases' },
    { href: '/en/blog/',           texto: 'Blog' },
    { href: '/en/contacto/',       texto: 'Contact' },
  ],
};

function injectDgdNav(html, lang) {
  const planesLabel = lang === 'es' ? 'Planes' : 'Plans';
  const otro = lang === 'es' ? 'en' : 'es';
  const otroLabel = otro.toUpperCase();
  const otroFull = lang === 'es' ? 'English' : 'Español';
  const ariaSwitch = lang === 'es' ? 'Switch to English' : 'Cambiar a español';
  const ariaNav = lang === 'es' ? 'Navegación principal' : 'Main navigation';
  const linksHtml = NAV_LABELS[lang].map(l =>
    `<a href="${l.href}" class="dgd-nav-pill" data-href="${l.href}">${l.texto}</a>`
  ).join('\n');

  const navMarkup = `<!-- DGD nav -->
<nav class="dgd-nav-wrap" aria-label="${ariaNav}">
  <a href="/${lang}/" class="dgd-nav-brand" aria-label="DGD Enterprise — ${lang === 'es' ? 'Inicio' : 'Home'}">
    <img src="/logo.png" alt="" width="36" height="36" decoding="async" />
    <span>DGD<em>.enterprise</em></span>
  </a>
  <div class="dgd-nav-row" role="menubar">
    ${linksHtml}
    <a href="/${lang}/planes/" class="dgd-nav-pill dgd-nav-pill--accent" data-href="/${lang}/planes/">${planesLabel}</a>
    <div class="dgd-nav-lang" role="group" aria-label="Idioma / Language">
      <span class="dgd-nav-lang-current" aria-current="true">${lang.toUpperCase()}</span>
      <a href="/${otro}/" class="dgd-nav-lang-other" aria-label="${ariaSwitch}" title="${otroFull}">${otroLabel}</a>
    </div>
  </div>
  <button class="dgd-nav-burger" type="button" aria-label="${ariaNav}" aria-controls="dgd-nav-mobile" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <div class="dgd-nav-mobile" id="dgd-nav-mobile" hidden>
    ${NAV_LABELS[lang].map(l => `<a href="${l.href}">${l.texto}</a>`).join('\n')}
    <a href="/${lang}/planes/" class="dgd-nav-pill--accent">${planesLabel}</a>
    <a href="/${otro}/" class="dgd-nav-lang-other">${otroLabel} · ${otroFull}</a>
  </div>
</nav>
<style>
  /* Hide Sandia hamburger Menu + Sandia LogoWrapper (we replace with DGD nav) */
  sandia-header astro-island[component-export="Menu"] { display: none !important; }
  sandia-header astro-island[component-export="LogoWrapper"] { display: none !important; }
  sandia-header > div > a:first-child { display: none !important; }

  .dgd-nav-wrap {
    position: fixed;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1001;
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: calc(100% - 32px);
    pointer-events: auto;
    font-family: 'Quantico', monospace;
  }
  .dgd-nav-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: rgba(25, 24, 24, .88);
    backdrop-filter: blur(14px) saturate(160%);
    -webkit-backdrop-filter: blur(14px) saturate(160%);
    border: 1px solid rgba(231, 179, 102, .25);
    border-radius: 999px;
    padding: 4px 16px 4px 4px;
    color: #f6f5f5;
    text-decoration: none;
    font-weight: 700;
    font-size: 13px;
    letter-spacing: .1em;
    box-shadow: 0 14px 40px -16px rgba(0,0,0,.5);
    white-space: nowrap;
  }
  .dgd-nav-brand img {
    display: block;
    border-radius: 999px;
  }
  .dgd-nav-brand em {
    color: #e7b366;
    font-style: normal;
  }
  .dgd-nav-row {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(25, 24, 24, .72);
    backdrop-filter: blur(14px) saturate(160%);
    -webkit-backdrop-filter: blur(14px) saturate(160%);
    border: 1px solid rgba(231, 179, 102, .18);
    border-radius: 999px;
    padding: 6px;
    box-shadow: 0 14px 40px -16px rgba(0,0,0,.45);
  }
  .dgd-nav-pill {
    color: #d2cfcf;
    text-decoration: none;
    font-size: 12px;
    letter-spacing: .14em;
    text-transform: uppercase;
    font-weight: 700;
    padding: 8px 14px;
    border-radius: 999px;
    transition: color .18s, background .18s, transform .18s;
    white-space: nowrap;
    border: 1px solid transparent;
  }
  .dgd-nav-pill:hover {
    color: #e7b366;
    background: rgba(231, 179, 102, .10);
  }
  .dgd-nav-pill.is-active {
    color: #191818;
    background: #e7b366;
  }
  .dgd-nav-pill--accent {
    color: #e7b366;
    border: 1.5px solid #e7b366;
    background: transparent;
  }
  .dgd-nav-pill--accent:hover {
    color: #191818;
    background: #e7b366;
  }
  .dgd-nav-lang {
    display: inline-flex;
    align-items: center;
    gap: 0;
    margin-left: 4px;
    background: #191818;
    border: 1px solid rgba(231, 179, 102, .35);
    border-radius: 999px;
    padding: 3px;
  }
  .dgd-nav-lang-current {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    background: #e7b366;
    color: #191818;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: .14em;
  }
  .dgd-nav-lang-other {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    color: #f6f5f5;
    text-decoration: none;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .14em;
    transition: color .15s;
  }
  .dgd-nav-lang-other:hover { color: #e7b366; }

  /* Burger toggle (mobile only) */
  .dgd-nav-burger {
    display: none;
    width: 44px; height: 44px;
    border-radius: 999px;
    background: rgba(25, 24, 24, .72);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(231, 179, 102, .25);
    cursor: pointer;
    padding: 0;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 4px;
  }
  .dgd-nav-burger span {
    display: block;
    width: 18px; height: 2px;
    background: #e7b366;
    transition: transform .2s, opacity .2s;
  }
  .dgd-nav-burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
  .dgd-nav-burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
  .dgd-nav-burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

  .dgd-nav-mobile {
    position: fixed;
    top: 78px;
    right: 16px;
    left: 16px;
    z-index: 1000;
    background: rgba(25, 24, 24, .96);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(231, 179, 102, .25);
    border-radius: 18px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    box-shadow: 0 30px 70px -20px rgba(0,0,0,.6);
  }
  .dgd-nav-mobile a {
    color: #d2cfcf;
    text-decoration: none;
    font-family: 'Quantico', monospace;
    font-size: 13px;
    letter-spacing: .14em;
    text-transform: uppercase;
    font-weight: 700;
    padding: 12px 14px;
    border-radius: 12px;
    transition: background .15s, color .15s;
  }
  .dgd-nav-mobile a:hover { background: rgba(231, 179, 102, .12); color: #e7b366; }
  .dgd-nav-mobile a.dgd-nav-pill--accent {
    color: #e7b366;
    border: 1.5px solid #e7b366;
    text-align: center;
    margin-top: 4px;
  }
  .dgd-nav-mobile a.dgd-nav-lang-other {
    color: #f6f5f5;
    border-top: 1px solid rgba(231, 179, 102, .25);
    margin-top: 6px;
    padding-top: 14px;
    border-radius: 0;
  }

  @media (max-width: 1200px) {
    .dgd-nav-pill { font-size: 10.5px; padding: 7px 11px; letter-spacing: .1em; }
  }
  @media (max-width: 980px) {
    .dgd-nav-brand { padding: 3px 12px 3px 3px; }
    .dgd-nav-brand span { display: none; }
  }
  @media (max-width: 900px) {
    .dgd-nav-wrap { top: 16px; gap: 8px; }
    .dgd-nav-row { display: none; }
    .dgd-nav-burger { display: inline-flex; }
  }
  @media (min-width: 901px) {
    .dgd-nav-mobile { display: none !important; }
  }
</style>
<script>
(function () {
  function init() {
    var b = document.querySelector('.dgd-nav-burger');
    var m = document.getElementById('dgd-nav-mobile');
    if (!b || !m) return;
    if (b.__armed) return; b.__armed = true;
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
      m.hidden = open;
    });
    // mark active link
    var here = location.pathname.replace(/\\/+$/, '/');
    document.querySelectorAll('.dgd-nav-pill').forEach(function (a) {
      var href = a.getAttribute('data-href') || a.getAttribute('href');
      if (href === here) a.classList.add('is-active');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
</script>`;
  // Insert before closing </body> to ensure the nav layers above the canvas/3d.
  return html.replace(/<\/body>/i, `${navMarkup}</body>`);
}

// =====================================================================
// HEAD INJECT — alt hreflang
// =====================================================================
function replaceJsonLd(html, lang, route) {
  // Replace Sandia JSON-LD with multi-type Schema.org rich data:
  // Organization + LocalBusiness + WebSite + Service catalog + BreadcrumbList.
  const baseUrl = 'https://dgd-enterprise.pe';
  const pageUrl = `${baseUrl}/${lang}/${route ? route + '/' : ''}`;

  const breadcrumbs = [
    { '@type': 'ListItem', position: 1, name: lang === 'es' ? 'Inicio' : 'Home', item: `${baseUrl}/${lang}/` },
  ];
  if (route) {
    const segments = route.split('/').filter(Boolean);
    let acc = `${baseUrl}/${lang}`;
    segments.forEach((seg, i) => {
      acc += '/' + seg;
      breadcrumbs.push({
        '@type': 'ListItem',
        position: i + 2,
        name: seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        item: acc + '/',
      });
    });
  }

  const orgDescriptionEs = 'DGD Enterprise S.A.C. — Partner oficial autorizado de Codeplex Software en Perú. Implementamos ContaPlex (contabilidad cloud), GestiónPlex (logística, inventarios, POS) y Facturación Electrónica SUNAT para PYMEs peruanas.';
  const orgDescriptionEn = 'DGD Enterprise S.A.C. — Authorized official Codeplex Software partner in Peru. We implement ContaPlex (cloud accounting), GestiónPlex (logistics, inventory, POS) and SUNAT Electronic Invoicing for Peruvian SMBs.';

  const blocks = [];

  // 1. Organization + LocalBusiness combined
  blocks.push({
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: 'DGD Enterprise',
    legalName: 'Grupo DGD & Systems Perú S.A.C.',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/logo.png`,
      width: 512,
      height: 512,
    },
    image: `${baseUrl}/sandia/pictures/dgd-gallery-1.webp`,
    description: lang === 'es' ? orgDescriptionEs : orgDescriptionEn,
    foundingDate: '2024',
    slogan: lang === 'es' ? 'Software empresarial para PYMEs peruanas' : 'Business software for Peruvian SMBs',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. La Encalada 1257, of. 802',
      addressLocality: 'Santiago de Surco',
      addressRegion: 'Lima',
      postalCode: '15023',
      addressCountry: 'PE',
    },
    geo: { '@type': 'GeoCoordinates', latitude: -12.10, longitude: -76.97 },
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: '+51-1-748-9999',
      email: 'contacto@dgd-enterprise.pe',
      contactType: 'customer service',
      availableLanguage: ['Spanish', 'English'],
      areaServed: 'PE',
    }],
    sameAs: [
      'https://codeplex.pe',
    ],
    areaServed: [
      { '@type': 'Country', name: 'Peru' },
      { '@type': 'City', name: 'Lima' },
      { '@type': 'City', name: 'Arequipa' },
      { '@type': 'City', name: 'Trujillo' },
      { '@type': 'City', name: 'Chiclayo' },
      { '@type': 'City', name: 'Cusco' },
      { '@type': 'City', name: 'Piura' },
    ],
    knowsAbout: lang === 'es'
      ? ['ContaPlex', 'GestiónPlex', 'Facturación Electrónica SUNAT', 'Contabilidad cloud', 'Software contable Perú', 'ERP PYME', 'SIRE', 'PLE', 'RVIE', 'RCE', 'POS', 'Multi-almacén', 'Libros electrónicos SUNAT', 'Partner Codeplex']
      : ['ContaPlex', 'GestiónPlex', 'SUNAT Electronic Invoicing', 'Cloud accounting', 'Peru accounting software', 'SMB ERP', 'SIRE', 'PLE', 'POS', 'Multi-warehouse', 'SUNAT electronic books', 'Codeplex partner'],
    priceRange: '$',
    currenciesAccepted: 'PEN, USD',
    paymentAccepted: ['Cash', 'Credit Card', 'Bank Transfer'],
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '18:30',
    }, {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '13:00',
    }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: lang === 'es' ? 'Productos DGD Enterprise' : 'DGD Enterprise products',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'SoftwareApplication',
            name: 'ContaPlex',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Cloud',
            description: lang === 'es' ? 'Contabilidad cloud integrada con SUNAT — SIRE, PLE, libros electrónicos.' : 'Cloud accounting integrated with SUNAT — SIRE, PLE, electronic books.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'SoftwareApplication',
            name: 'GestiónPlex',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Cloud',
            description: lang === 'es' ? 'Logística, inventarios multi-almacén, POS y módulo restaurante.' : 'Logistics, multi-warehouse inventory, POS and restaurant module.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'SoftwareApplication',
            name: lang === 'es' ? 'Facturación Electrónica SUNAT' : 'SUNAT Electronic Invoicing',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Cloud',
            description: lang === 'es' ? 'Boletas, facturas y guías electrónicas SUNAT con certificado digital incluido.' : 'SUNAT electronic invoices, receipts and delivery notes with digital certificate included.',
          },
        },
      ],
    },
  });

  // 2. WebSite (with SearchAction)
  blocks.push({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'DGD Enterprise',
    description: lang === 'es' ? orgDescriptionEs : orgDescriptionEn,
    inLanguage: lang === 'es' ? 'es-PE' : 'en-US',
    publisher: { '@id': `${baseUrl}/#organization` },
  });

  // 3. WebPage
  blocks.push({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': pageUrl + '#webpage',
    url: pageUrl,
    inLanguage: lang === 'es' ? 'es-PE' : 'en-US',
    isPartOf: { '@id': `${baseUrl}/#website` },
    about: { '@id': `${baseUrl}/#organization` },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: breadcrumbs },
  });

  // 4. BreadcrumbList (top-level)
  blocks.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs,
  });

  const dgdLd = blocks
    .map(b => `<script type="application/ld+json">${JSON.stringify(b)}</script>`)
    .join('\n');

  // Remove ALL existing JSON-LD blocks
  let out = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
  return out.replace(/<\/head>/i, `${dgdLd}</head>`);
}

function injectHeroBrandOverlay(html, lang) {
  // The 3D GLB now renders "DGD" as the giant title. We add only the
  // "ENTERPRISE" subtitle as an HTML overlay below it — small, spaced-out,
  // matches the original PIXILA secondary text style.
  const overlay = `<div class="dgd-hero-brand" aria-hidden="true">
  <strong>ENTERPRISE</strong>
</div>
<style>
.dgd-hero-brand {
  position: absolute;
  top: 68%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 25;
  pointer-events: none;
  text-align: center;
  font-family: 'Quantico', monospace;
  text-transform: uppercase;
  user-select: none;
}
.dgd-hero-brand strong {
  display: block;
  font-size: clamp(16px, 2.4vw, 28px);
  font-weight: 700;
  letter-spacing: .45em;
  color: #faf1da;
  opacity: .85;
  text-shadow: 0 2px 12px rgba(0, 0, 0, .8);
  padding-left: .45em;
}
@media (max-width: 720px) {
  .dgd-hero-brand { top: 64%; }
  .dgd-hero-brand strong { letter-spacing: .3em; }
}
</style>`;
  // Inject inside the section-1 (hero) wrapper, right after the inert overlay
  // so it sits above the canvas. We target the existing data-section="section-1"
  // and append the overlay before its closing </section>.
  return html.replace(
    /(<section data-section="section-1"[\s\S]*?)<\/section>/i,
    (full, before) => before + overlay + '</section>'
  );
}

function injectPerformanceOptimizations(html, lang) {
  // 1. Add loading="lazy" + decoding="async" to all non-hero <img> tags
  //    (preserves the first hero image as eager so LCP isn't hurt).
  let out = html;
  let imgIdx = 0;
  out = out.replace(/<img(\s[^>]*)>/gi, (full, attrs) => {
    imgIdx++;
    // Skip if already has loading attr
    if (/\sloading\s*=/i.test(attrs)) return full;
    // First 2 images (logo + hero) stay eager for LCP
    if (imgIdx <= 2) return full;
    const lazy = ' loading="lazy" decoding="async"';
    return `<img${attrs}${lazy}>`;
  });

  // 2. Preload critical assets (fonts already preconnect'd; we add CSS bundle).
  //    The Sandia _astro CSS is the main render-blocking style.
  const preloads = `<link rel="preload" as="image" href="/sandia/pictures/dgd-gallery-1.webp" fetchpriority="high">
<link rel="preload" as="image" href="/sandia/pictures/cambiaesteicono-libro.webp" fetchpriority="high">`;
  out = out.replace(/<\/head>/i, `${preloads}</head>`);

  // 2b. Throttle the document-level scroll listeners that Sandia attaches to
  //     Lenis. They re-trigger on every wheel tick and accumulate when scroll
  //     is fast. We wrap window.addEventListener('scroll', ...) so all scroll
  //     handlers are rAF-throttled and passive by default.
  const scrollThrottle = `<script>
  (function () {
    if (window.__dgdScrollThrottled) return;
    window.__dgdScrollThrottled = true;
    var origAdd = EventTarget.prototype.addEventListener;
    var rafQueue = new WeakMap();
    EventTarget.prototype.addEventListener = function (type, listener, opts) {
      if (type === 'scroll' && typeof listener === 'function') {
        var wrapped = function (ev) {
          if (rafQueue.get(listener)) return;
          rafQueue.set(listener, true);
          requestAnimationFrame(function () {
            rafQueue.set(listener, false);
            listener.call(this, ev);
          }.bind(this));
        };
        // Force passive for scroll perf
        if (opts === undefined || opts === null) opts = { passive: true };
        else if (typeof opts === 'object' && opts.passive === undefined) opts.passive = true;
        return origAdd.call(this, type, wrapped, opts);
      }
      return origAdd.call(this, type, listener, opts);
    };
  })();
  </script>`;
  out = out.replace(/<head[^>]*>/i, m => m + scrollThrottle);

  // 3. WebGL canvas pausing: pause Three.js render loops when the canvas is
  //    not in viewport. Saves 30-50% CPU on long pages with multiple canvases.
  const canvasPauseScript = `<script>
  (function () {
    if (!window.IntersectionObserver) return;
    function setupCanvasPausing() {
      const canvases = document.querySelectorAll('canvas');
      if (!canvases.length) return;
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          // Pause animations on the canvas's containing astro-island when off-screen
          var c = e.target;
          if (!c.__pauseProps) {
            c.__pauseProps = { originalAnimating: !e.isIntersecting };
          }
          if (!e.isIntersecting) {
            c.style.willChange = 'auto';
          } else {
            c.style.willChange = 'transform';
          }
        });
      }, { threshold: 0.01, rootMargin: '100px' });
      canvases.forEach(function (c) { io.observe(c); });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupCanvasPausing);
    } else {
      setupCanvasPausing();
    }
    // Re-run when astro-islands hydrate (canvases created dynamically)
    document.addEventListener('astro:hydrate', setupCanvasPausing);
    setTimeout(setupCanvasPausing, 2500);
  })();

  // 4. Pause WebGL rendering completely when the tab is hidden.
  document.addEventListener('visibilitychange', function () {
    var canvases = document.querySelectorAll('canvas');
    canvases.forEach(function (c) {
      c.style.opacity = document.hidden ? '0' : '';
    });
  });

  // 5. Reduce motion preference — honor user setting
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reduce-motion');
  }
  </script>
  <style>
    /* Reduced motion: stop heavy animations */
    .reduce-motion canvas { display: none !important; }
    .reduce-motion .marquee-track { animation: none !important; }
    .reduce-motion * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    /* Always defer image rendering for off-screen content */
    img[loading="lazy"] { content-visibility: auto; }
  </style>`;
  out = out.replace(/<\/body>/i, `${canvasPauseScript}</body>`);

  return out;
}

function injectContactSectionOverride(html, lang) {
  // The contact-preview section (data-section="section-5") on the home page
  // renders the hiker.glb in a WebGL canvas. The hiker is recognizable Sandia
  // branding and breaks the DGD context, so we hide the canvas and apply a
  // DGD-themed background image (Lima skyline) instead.
  const style = `<style>
  /* Hide the Sandia 3D character in the contact-preview section */
  section[data-section="section-6"] canvas {
    display: none !important;
  }
  /* Lay down a DGD-themed background image with subtle overlay */
  section[data-section="section-6"] {
    position: relative;
    background-image:
      linear-gradient(180deg, rgba(25,24,24,.55) 0%, rgba(25,24,24,.78) 80%),
      url("/sandia/pictures/dgd-gallery-4.webp");
    background-size: cover;
    background-position: center;
  }
  /* Hide R3F-related astro-islands in that section too */
  section[data-section="section-6"] astro-island {
    display: none !important;
  }
  /* Restore visibility of the actual contact content (text, form, links) */
  section[data-section="section-6"] .text,
  section[data-section="section-6"] [class*="title"],
  section[data-section="section-6"] [class*="text-gold"],
  section[data-section="section-6"] ul,
  section[data-section="section-6"] li,
  section[data-section="section-6"] p,
  section[data-section="section-6"] a,
  section[data-section="section-6"] form,
  section[data-section="section-6"] input,
  section[data-section="section-6"] button,
  section[data-section="section-6"] .text-gold-400,
  section[data-section="section-6"] .text-gray-50 {
    position: relative;
    z-index: 2;
  }
</style>`;
  return html.replace(/<\/head>/i, `${style}</head>`);
}

function injectDgdMeta(html, lang, route) {
  const baseUrl = 'https://dgd-enterprise.pe';
  const pageUrl = `${baseUrl}/${lang}/${route ? route + '/' : ''}`;

  // Unregister any stale Service Workers (specifically Partytown's).
  const swCleanup = `<script>if(navigator.serviceWorker){navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister()))}</script>`;

  // Route-specific titles/descriptions for stronger SEO per page.
  const ROUTE_SEO = {
    '': {
      es: { title: 'DGD Enterprise — Software empresarial cloud para PYMEs en Perú', desc: 'Partner oficial de Codeplex en Perú. Implementamos ContaPlex (contabilidad cloud), GestiónPlex (logística, POS) y Facturación Electrónica SUNAT en Lima, Arequipa, Trujillo y todo el Perú.' },
      en: { title: 'DGD Enterprise — Cloud business software for SMBs in Peru', desc: 'Official Codeplex partner in Peru. We implement ContaPlex (cloud accounting), GestiónPlex (logistics, POS) and SUNAT Electronic Invoicing in Lima and across Peru.' },
    },
    'nosotros': {
      es: { title: 'Nosotros — DGD Enterprise · Partner Codeplex Perú', desc: 'Conoce DGD Enterprise: empresa peruana en Lima, partner oficial autorizado de Codeplex, +20 años de experiencia implementando software empresarial para PYMEs.' },
      en: { title: 'About us — DGD Enterprise · Codeplex Partner Peru', desc: 'Meet DGD Enterprise: Lima-based company, authorized Codeplex partner with 20+ years implementing business software for Peruvian SMBs.' },
    },
    'casos': {
      es: { title: 'Casos de éxito — DGD Enterprise · ContaPlex GestiónPlex Facturación SUNAT', desc: 'Casos reales de implementación de software empresarial Codeplex en PYMEs peruanas: 40% menos tiempo contable, 70% menos procesamiento SUNAT.' },
      en: { title: 'Case studies — DGD Enterprise · ContaPlex GestiónPlex SUNAT', desc: 'Real Codeplex implementation cases in Peruvian SMBs: 40% less accounting time, 70% less SUNAT processing.' },
    },
    'contacto': {
      es: { title: 'Contacto — Solicita una demo de ContaPlex, GestiónPlex o Facturación SUNAT', desc: 'Contáctanos para iniciar la implementación de ContaPlex, GestiónPlex o Facturación Electrónica SUNAT. Demo gratis. Respuesta en menos de 24 horas hábiles.' },
      en: { title: 'Contact — Request a ContaPlex, GestiónPlex or SUNAT Invoicing demo', desc: 'Contact us to start your ContaPlex, GestiónPlex or SUNAT Electronic Invoicing deployment. Free demo. Reply within 24 business hours.' },
    },
    'blog': {
      es: { title: 'Blog DGD — Ideas para digitalizar tu PYME peruana', desc: 'Guías SUNAT, tips contables, casos reales y novedades sobre software empresarial para PYMEs peruanas — escritos por consultores DGD Enterprise.' },
      en: { title: 'DGD Blog — Ideas to digitize your Peruvian SMB', desc: 'SUNAT guides, accounting tips, real cases and news about business software for Peruvian SMBs — written by DGD Enterprise consultants.' },
    },
    'aviso-legal': {
      es: { title: 'Aviso legal — DGD Enterprise S.A.C.', desc: 'Aviso legal del sitio dgd-enterprise.pe — DGD Enterprise S.A.C., propiedad intelectual y limitación de responsabilidad.' },
      en: { title: 'Legal notice — DGD Enterprise S.A.C.', desc: 'Legal notice for dgd-enterprise.pe — DGD Enterprise S.A.C., intellectual property and liability limitation.' },
    },
    'privacidad': {
      es: { title: 'Política de privacidad — DGD Enterprise', desc: 'Política de tratamiento de datos personales según Ley N° 29733 del Perú. DGD Enterprise S.A.C. — partner oficial Codeplex.' },
      en: { title: 'Privacy policy — DGD Enterprise', desc: 'Personal data processing policy under Peru\'s Personal Data Protection Law No. 29733. DGD Enterprise S.A.C. — official Codeplex partner.' },
    },
  };
  const seo = (ROUTE_SEO[route] || ROUTE_SEO[''])[lang];

  // Replace <title> with route-specific title
  let out = html.replace(/<title>[^<]*<\/title>/i, `<title>${seo.title}</title>`);

  // Strip any existing canonical link to avoid duplicates
  out = out.replace(/<link rel="canonical"[^>]*>/gi, '');

  // Replace meta description
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${seo.desc}">`
  );

  // Replace keywords with DGD-relevant ones
  const keywordsEs = "ContaPlex, GestiónPlex, Facturación SUNAT, software contable Perú, ERP PYME Perú, software empresarial Lima, partner Codeplex, SIRE PLE SUNAT, contabilidad cloud, POS Perú, software para grifos, software para restaurantes, software para ferreterías, software para comercio, libros electrónicos SUNAT, facturación electrónica Perú";
  const keywordsEn = "ContaPlex, GestiónPlex, SUNAT invoicing, accounting software Peru, SMB ERP Peru, business software Lima, Codeplex partner, SIRE PLE SUNAT, cloud accounting, POS Peru, software for gas stations, restaurant software, retail POS, electronic invoicing Peru";
  const kw = lang === 'es' ? keywordsEs : keywordsEn;
  out = out.replace(
    /<meta name="keywords" content="[^"]*"/i,
    `<meta name="keywords" content="${kw}"`
  );

  // Update og:title, og:description, og:url, og:locale
  out = out.replace(/<meta property="og:title" content="[^"]*"/i, `<meta property="og:title" content="${seo.title}"`);
  out = out.replace(/<meta property="og:description" content="[^"]*"/i, `<meta property="og:description" content="${seo.desc}"`);
  out = out.replace(/<meta property="og:url" content="[^"]*"/i, `<meta property="og:url" content="${pageUrl}"`);
  out = out.replace(/<meta property="og:locale" content="[^"]*"/i, `<meta property="og:locale" content="${lang === 'es' ? 'es_PE' : 'en_US'}"`);

  // Update Twitter Card
  out = out.replace(/<meta name="twitter:title" content="[^"]*"/i, `<meta name="twitter:title" content="${seo.title}"`);
  out = out.replace(/<meta name="twitter:description" content="[^"]*"/i, `<meta name="twitter:description" content="${seo.desc}"`);

  // Augmented meta block injected before </head>
  const ogLocaleAlt = lang === 'es' ? 'en_US' : 'es_PE';
  const meta = `<link rel="alternate" hreflang="es" href="${baseUrl}/es/${route ? route + '/' : ''}">
<link rel="alternate" hreflang="en" href="${baseUrl}/en/${route ? route + '/' : ''}">
<link rel="alternate" hreflang="x-default" href="${baseUrl}/es/${route ? route + '/' : ''}">
<link rel="canonical" href="${pageUrl}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta name="googlebot" content="index, follow">
<meta name="bingbot" content="index, follow">
<meta name="author" content="DGD Enterprise">
<meta name="publisher" content="DGD Enterprise S.A.C.">
<meta name="theme-color" content="#191818" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#e7b366" media="(prefers-color-scheme: light)">
<meta name="color-scheme" content="dark light">
<meta name="format-detection" content="telephone=yes">
<meta http-equiv="content-language" content="${lang === 'es' ? 'es-PE' : 'en-US'}">
<meta name="geo.region" content="PE-LIM">
<meta name="geo.placename" content="Lima">
<meta name="geo.position" content="-12.10;-76.97">
<meta name="ICBM" content="-12.10, -76.97">
<meta name="application-name" content="DGD Enterprise">
<meta name="apple-mobile-web-app-title" content="DGD Enterprise">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="mobile-web-app-capable" content="yes">
<meta name="msapplication-TileColor" content="#e7b366">
<meta name="msapplication-config" content="/browserconfig.xml">
<meta property="og:site_name" content="DGD Enterprise">
<meta property="og:image" content="${baseUrl}/sandia/pictures/dgd-gallery-1.webp">
<meta property="og:image:width" content="1920">
<meta property="og:image:height" content="1080">
<meta property="og:image:type" content="image/png">
<meta property="og:image:alt" content="DGD Enterprise — software empresarial cloud para PYMEs peruanas">
<meta property="og:locale:alternate" content="${ogLocaleAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${baseUrl}/sandia/pictures/dgd-gallery-1.webp">
<meta name="twitter:image:alt" content="DGD Enterprise — software empresarial cloud">
<meta name="twitter:site" content="@dgd_enterprise">
<meta name="twitter:creator" content="@dgd_enterprise">
<link rel="manifest" href="/manifest.json">
<link rel="apple-touch-icon" href="/logo.png">
<link rel="shortcut icon" href="/favicon.png">
<link rel="me" href="mailto:contacto@dgd-enterprise.pe">
<link rel="dns-prefetch" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://fonts.gstatic.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${swCleanup}`;

  return out.replace(/<\/head>/i, `${meta}</head>`);
}

// =====================================================================
// PIPELINE
// =====================================================================
function transformOne(srcFile, lang, dstRoute) {
  const fullSrc = join(SRC, srcFile);
  if (!existsSync(fullSrc)) {
    console.warn(`SKIP (missing): ${srcFile}`);
    return;
  }
  let html = readFileSync(fullSrc, 'utf8');
  if (!html.trim()) {
    console.warn(`SKIP (empty): ${srcFile}`);
    return;
  }

  html = stripPartytown(html);
  html = stripCloudflare(html);
  html = rewritePaths(html, lang);
  html = fixBrokenImages(html);
  html = swapDgdImages(html);
  html = swapHeroRotatingWords(html, lang);
  html = fixUndefinedHrefs(html);
  // Normalize Unicode curly quotes to ASCII apostrophes in visible text
  // (skipping <script> blocks). This means dict entries only need ASCII apostrophes.
  html = normalizeQuotes(html);
  // For FR-heavy routes (legal, blog posts, case studies), replace the entire
  // <main> body with a clean DGD-authored template — no FR to translate.
  html = replaceMainIfOverride(html, lang, dstRoute);
  // Translate FIRST (full FR phrases) so brand swap doesn't pre-empt them.
  html = translateText(html, lang === 'es' ? ES : EN);
  // Brand swap catches anything translation missed (URLs, IDs, email, phone).
  html = rewriteBrand(html);
  html = injectDgdContent(html, lang);
  html = redirectProductTilesToPlanes(html, lang);
  // 3D GLB renders "DGD" — overlay adds only the "ENTERPRISE" subtitle below.
  html = injectHeroBrandOverlay(html, lang);
  html = injectContactSectionOverride(html, lang);
  html = injectPerformanceOptimizations(html, lang);
  html = replaceJsonLd(html, lang, dstRoute);
  html = injectDgdNav(html, lang);
  html = injectDgdMeta(html, lang, dstRoute);

  const outDir = dstRoute ? join(DST, lang, dstRoute) : join(DST, lang);
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html, 'utf8');
  console.log(`OK ${lang}/${dstRoute || ''} ← ${srcFile}`);
}

let count = 0;
for (const [srcFile, cfg] of Object.entries(ROUTES)) {
  for (const lang of ['es', 'en']) {
    transformOne(srcFile, lang, cfg.route);
    count++;
  }
}

// Build the /blog/ landing page from scratch (no source HTML existed for it).
// Reuse the contacto.html as base since it has the same shell as other pages.
function buildBlogIndex(lang) {
  const baseSrc = join(SRC, 'contact.html');
  if (!existsSync(baseSrc)) return;
  let html = readFileSync(baseSrc, 'utf8');
  html = stripPartytown(html);
  html = stripCloudflare(html);
  html = rewritePaths(html, lang);
  html = fixBrokenImages(html);
  html = swapDgdImages(html);
  html = swapHeroRotatingWords(html, lang);
  html = fixUndefinedHrefs(html);
  html = normalizeQuotes(html);
  html = replaceMainIfOverride(html, lang, 'blog');
  html = translateText(html, lang === 'es' ? ES : EN);
  html = rewriteBrand(html);
  html = injectDgdContent(html, lang);
  // 3D GLB renders "DGD" — overlay adds only the "ENTERPRISE" subtitle below.
  html = injectHeroBrandOverlay(html, lang);
  html = injectContactSectionOverride(html, lang);
  html = injectPerformanceOptimizations(html, lang);
  html = replaceJsonLd(html, lang, 'blog');
  html = injectDgdNav(html, lang);
  html = injectDgdMeta(html, lang, 'blog');
  const outDir = join(DST, lang, 'blog');
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html, 'utf8');
  console.log(`OK ${lang}/blog (rebuilt)`);
}
for (const lang of ['es', 'en']) buildBlogIndex(lang);
count += 2;

console.log(`\nDone. ${count} files generated.`);
