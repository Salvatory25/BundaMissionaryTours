import { Helmet } from 'react-helmet-async';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  type SupportedLanguage,
} from '@/lib/i18n';

interface SeoHeadProps {
  title: string;
  description: string;
  lang: SupportedLanguage;
  /** Path without language prefix, e.g. "/safaris" or "/destinations/serengeti" */
  canonicalPath: string;
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://bundamissionarytours.com';

export function SeoHead({
  title,
  description,
  lang,
  canonicalPath,
  image,
  noIndex = false,
  structuredData,
}: SeoHeadProps) {
  const normalizedPath = canonicalPath === '/' ? '' : canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_URL}/${lang}${normalizedPath}`;
  const fullTitle = title.includes('Bunda Missionary Tours')
    ? title
    : `${title} | Bunda Missionary Tours`;

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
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

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Bunda Missionary Tours" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      {image && <meta property="og:image" content={image} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}
