// Generate sitemap-index.xml + sitemap-0.xml for DGD Enterprise
// covering all bilingual routes with hreflang alternates.
import { writeFileSync } from 'node:fs';

const SITE = 'https://dgd-enterprise.pe';
const TODAY = new Date().toISOString().split('T')[0];

const ROUTES = [
  { path: '', priority: 1.0, changefreq: 'weekly' },
  { path: 'nosotros/', priority: 0.8, changefreq: 'monthly' },
  { path: 'casos/', priority: 0.8, changefreq: 'monthly' },
  { path: 'casos/portfolio-3d/', priority: 0.6, changefreq: 'yearly' },
  { path: 'casos/restaurante-san-rita/', priority: 0.6, changefreq: 'yearly' },
  { path: 'casos/corian-superficies/', priority: 0.6, changefreq: 'yearly' },
  { path: 'casos/railight-saas/', priority: 0.6, changefreq: 'yearly' },
  { path: 'casos/de-la-tierra-al-plato/', priority: 0.6, changefreq: 'yearly' },
  { path: 'casos/arbol-sentidos/', priority: 0.6, changefreq: 'yearly' },
  { path: 'blog/', priority: 0.7, changefreq: 'weekly' },
  { path: 'blog/de-luxemburgo-a-fundar-dgd/', priority: 0.5, changefreq: 'yearly' },
  { path: 'blog/ia-seo-rendimiento-y-valor-cliente/', priority: 0.5, changefreq: 'yearly' },
  { path: 'blog/sitio-a-medida-vs-template/', priority: 0.5, changefreq: 'yearly' },
  { path: 'blog/webgl-react-three-fiber/', priority: 0.5, changefreq: 'yearly' },
  { path: 'contacto/', priority: 0.9, changefreq: 'monthly' },
  { path: 'planes/', priority: 0.9, changefreq: 'monthly' },
  { path: 'aviso-legal/', priority: 0.3, changefreq: 'yearly' },
  { path: 'privacidad/', priority: 0.3, changefreq: 'yearly' },
];

const urls = [];
for (const r of ROUTES) {
  for (const lang of ['es', 'en']) {
    const loc = `${SITE}/${lang}/${r.path}`;
    const altEs = `${SITE}/es/${r.path}`;
    const altEn = `${SITE}/en/${r.path}`;
    urls.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${altEs}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${altEn}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${altEs}"/>
  </url>`);
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE}/sitemap-0.xml</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
</sitemapindex>
`;

writeFileSync('C:/dgd-v2/public/sitemap-0.xml', sitemap, 'utf8');
writeFileSync('C:/dgd-v2/public/sitemap-index.xml', index, 'utf8');
console.log('Generated sitemap-index.xml + sitemap-0.xml');
console.log(`Total URLs: ${urls.length} (${ROUTES.length} routes × 2 locales)`);
