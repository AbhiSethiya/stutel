import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  keywords?: string;
  structuredData?: string;
}

const DEFAULT_TITLE = 'Stutel Indore | Premium Student Housing & PGs in Indore';
const DEFAULT_DESCRIPTION = 'Find the best student accommodation, hostels, and PGs in Indore. Verified listings near major universities like IIT Indore, IIM Indore, and DAVV. Book your perfect stay today.';
const DEFAULT_KEYWORDS = 'student accommodation Indore, PG in Indore, hostels Indore, student living, Stutel, near IIT Indore, near IIM Indore, Bhanwarkuan, Vijay Nagar';
const DEFAULT_OG_IMAGE = 'https://stutel.vercel.app/images/og-image.jpg'; // Placeholder for site-wide OG image
const SITE_URL = 'https://stutel.vercel.app';

export function SEO({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  keywords,
  structuredData
}: SEOProps) {
  const fullTitle = title ? `${title} | Stutel Indore` : DEFAULT_TITLE;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const metaKeywords = keywords || DEFAULT_KEYWORDS;
  const metaImage = ogImage || DEFAULT_OG_IMAGE;
  const url = canonical ? `${SITE_URL}${canonical}` : `${SITE_URL}${window.location.pathname}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <link rel="canonical" href={url} />
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="google-site-verification" content="Vx2xA153TJu-zPj9Lrh9QdszuTQbyhI01pC4BMsOA2I" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:site_name" content="Stutel Indore" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />
      <meta name="twitter:site" content="@StutelIndore" />

      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {structuredData}
        </script>
      )}
    </Helmet>
  );
}
