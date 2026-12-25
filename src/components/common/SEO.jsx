import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY_INFO } from '../../constants/companyData';

export default function SEO({
  title = 'Aarpu | Award-Winning Minimal Aluminium Doors & Windows',
  description = 'Aarpu manufactures ultra-minimal aluminium sliding doors, invisible frames, casement windows and glass curtain walls for luxury architectural villas and towers.',
  keywords = 'Aarpu, aluminium doors, minimal sliding doors, invisible frame, architectural glass, luxury windows, curtain wall, Orama minimal frames, zero threshold sliding door',
  canonicalUrl,
  type = 'website',
  ogImage,
  additionalSchema,
}) {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://aarpu.com';

  const resolvedCanonical =
    canonicalUrl ||
    (typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : origin);

  const resolvedOgImage = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `${origin}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`
    : `${origin}/og-aarpu.png`;

  const resolvedLogoUrl = `${origin}/aarpu-logo.png`;

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    url: resolvedCanonical,
    logo: resolvedLogoUrl,
    image: resolvedOgImage,
    description,
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '61A, 6TH Cross, Trumalappa Layout, Attur',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560064',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY_INFO.phone,
      contactType: 'customer service',
      availableLanguage: ['English'],
    },
  };

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={resolvedCanonical} />

      {/* Open Graph / WhatsApp / Social Media Meta Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={resolvedCanonical} />
      <meta property="og:site_name" content={COMPANY_INFO.name} />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:image:secure_url" content={resolvedOgImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Aarpu Architectural Aluminium Logo" />

      {/* Twitter / X Cards Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedOgImage} />
      <meta name="twitter:image:alt" content="Aarpu Architectural Aluminium Logo" />

      {/* Schema.org JSON-LD Markup */}
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      {additionalSchema && (
        <script type="application/ld+json">{JSON.stringify(additionalSchema)}</script>
      )}
    </Helmet>
  );
}
