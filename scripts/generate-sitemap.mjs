import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SITE_URL = (
  process.env.VITE_SITE_URL || 'https://bundamissionarytours.vercel.app'
).replace(/\/$/, '');

const LANGUAGES = ['en', 'fr', 'de'];
const TODAY = new Date().toISOString().split('T')[0];

const STATIC_ROUTES = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  { path: '/safaris', changefreq: 'weekly', priority: '0.95' },
  { path: '/zanzibar', changefreq: 'weekly', priority: '0.9' },
  { path: '/kilimanjaro', changefreq: 'weekly', priority: '0.9' },
  { path: '/destinations', changefreq: 'weekly', priority: '0.9' },
  { path: '/tailor-made', changefreq: 'monthly', priority: '0.9' },
  { path: '/cultural-experiences', changefreq: 'monthly', priority: '0.8' },
  { path: '/booking', changefreq: 'monthly', priority: '0.85' },
  { path: '/about', changefreq: 'monthly', priority: '0.75' },
  { path: '/gallery', changefreq: 'monthly', priority: '0.7' },
  { path: '/journal', changefreq: 'weekly', priority: '0.75' },
  { path: '/travel-info', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
];

const TOUR_SLUGS = [
  'grand-serengeti-ngorongoro-zanzibar-signature',
  'kilimanjaro-foothills-savannah-zanzibar-retreat',
  'honeymoon-savannah-and-indian-ocean-escape',
  'northern-circuit-classic-wildlife-safari',
  'zanzibar-island-spice-and-coast',
  'kilimanjaro-lemosho-scenic-ascent',
  'family-safari-crater-and-zanzibar-shores',
  'fly-in-serengeti-ngorongoro-zanzibar-express',
  'cultural-savannah-and-swahili-coast-immersion',
];

const DESTINATION_SLUGS = [
  'zanzibar-archipelago',
  'serengeti-national-park',
  'ngorongoro-crater',
  'mount-kilimanjaro',
];

const ALL_PATHS = [
  ...STATIC_ROUTES,
  ...TOUR_SLUGS.map((slug) => ({
    path: `/safaris/${slug}`,
    changefreq: 'weekly',
    priority: '0.85',
  })),
  ...DESTINATION_SLUGS.map((slug) => ({
    path: `/destinations/${slug}`,
    changefreq: 'monthly',
    priority: '0.85',
  })),
];

function buildAlternates(path) {
  const lines = LANGUAGES.map(
    (lang) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}/${lang}${path}" />`
  );
  lines.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/en${path}" />`
  );
  return lines.join('\n');
}

const urlEntries = ALL_PATHS.flatMap(({ path, changefreq, priority }) =>
  LANGUAGES.map((lang) => {
    const loc = `${SITE_URL}/${lang}${path}`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${TODAY}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      buildAlternates(path),
      '  </url>',
    ].join('\n');
  })
);

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urlEntries,
  '</urlset>',
  '',
].join('\n');

const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /admin',
  'Disallow: /admin/',
  'Disallow: /proposal',
  'Disallow: /proposal/',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  '',
].join('\n');

writeFileSync(resolve(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf8');
writeFileSync(resolve(process.cwd(), 'public', 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `Generated public/sitemap.xml (${urlEntries.length} multilingual URLs) and public/robots.txt for ${SITE_URL}`
);
