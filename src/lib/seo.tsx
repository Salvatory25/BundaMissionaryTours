import { Helmet } from 'react-helmet-async';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  type SupportedLanguage,
} from '@/lib/i18n';

export interface BreadcrumbSchemaItem {
  name: string;
  /** Path without language prefix, e.g. "/" or "/safaris" */
  path?: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  lang: SupportedLanguage;
  /** Path without language prefix, e.g. "/safaris" or "/destinations/serengeti" */
  canonicalPath: string;
  image?: string;
  imageAlt?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbSchemaItem[];
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://bundamissionarytours.vercel.app';

const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&h=630&q=85';

const GSC_VERIFICATION = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;

const OG_LOCALE_MAP: Record<SupportedLanguage, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  de: 'de_DE',
};

export function buildTravelAgencySchema(siteUrl = SITE_URL): Record<string, unknown> {
  return {
    '@type': 'TravelAgency',
    '@id': `${siteUrl}/#organization`,
    name: 'Bunda Missionary Tours',
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/assets/bunda-logo.png`,
    },
    image: DEFAULT_OG_IMAGE,
    description:
      'Zanzibar-based Tanzania safari, Mount Kilimanjaro trekking, and tailor-made Zanzibar holiday operator.',
    telephone: '+255678012692',
    priceRange: '$$-$$$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Zanzibar',
      addressRegion: 'Zanzibar',
      addressCountry: 'TZ',
    },
    areaServed: [
      { '@type': 'Country', name: 'Tanzania' },
      { '@type': 'Place', name: 'Zanzibar' },
      { '@type': 'Place', name: 'Serengeti National Park' },
      { '@type': 'Place', name: 'Ngorongoro Conservation Area' },
      { '@type': 'Place', name: 'Mount Kilimanjaro' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+255678012692',
      contactType: 'customer service',
      availableLanguage: ['English', 'French', 'German'],
    },
  };
}

export function buildWebsiteSchema(siteUrl = SITE_URL): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: 'Bunda Missionary Tours',
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: ['en', 'fr', 'de'],
  };
}

export function buildFaqSchema(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function SeoHead({
  title,
  description,
  lang,
  canonicalPath,
  image,
  imageAlt,
  ogType = 'website',
  noIndex = false,
  breadcrumbs,
  structuredData,
}: SeoHeadProps) {
  const normalizedPath =
    canonicalPath === '/'
      ? ''
      : canonicalPath.startsWith('/')
        ? canonicalPath
        : `/${canonicalPath}`;

  const canonicalUrl = `${SITE_URL}/${lang}${normalizedPath}`;
  const fullTitle = title.includes('Bunda Missionary Tours')
    ? title
    : `${title} | Bunda Missionary Tours`;
  const ogImage = image || DEFAULT_OG_IMAGE;
  const ogImageAlt = imageAlt || fullTitle;

  const graphNodes: Record<string, unknown>[] = [];

  if (structuredData) {
    if (Array.isArray(structuredData)) {
      graphNodes.push(...structuredData);
    } else {
      graphNodes.push(structuredData);
    }
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => {
        const crumbNorm =
          !crumb.path || crumb.path === '/'
            ? ''
            : crumb.path.startsWith('/')
              ? crumb.path
              : `/${crumb.path}`;
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          ...(crumb.path !== undefined
            ? { item: `${SITE_URL}/${lang}${crumbNorm}` }
            : {}),
        };
      }),
    });
  }

  const jsonLdPayload =
    graphNodes.length === 1
      ? { '@context': 'https://schema.org', ...graphNodes[0] }
      : graphNodes.length > 1
        ? { '@context': 'https://schema.org', '@graph': graphNodes }
        : null;

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      {GSC_VERIFICATION && (
        <meta name="google-site-verification" content={GSC_VERIFICATION} />
      )}
      <link rel="canonical" href={canonicalUrl} />

      {!noIndex &&
        SUPPORTED_LANGUAGES.map((code) => (
          <link
            key={code}
            rel="alternate"
            hrefLang={code}
            href={`${SITE_URL}/${code}${normalizedPath}`}
          />
        ))}
      {!noIndex && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`${SITE_URL}/${DEFAULT_LANGUAGE}${normalizedPath}`}
        />
      )}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Bunda Missionary Tours" />
      <meta property="og:locale" content={OG_LOCALE_MAP[lang]} />
      {SUPPORTED_LANGUAGES.filter((c) => c !== lang).map((alt) => (
        <meta key={alt} property="og:locale:alternate" content={OG_LOCALE_MAP[alt]} />
      ))}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={ogImageAlt} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {jsonLdPayload && (
        <script type="application/ld+json">{JSON.stringify(jsonLdPayload)}</script>
      )}
    </Helmet>
  );
}
