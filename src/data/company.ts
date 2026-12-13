export const companyAddress = {
  lines: [
    'IH-00-01-03-OF-05',
    'Level 3',
    'Innovation One',
    'Dubai International Financial Centre',
  ],
  locality: 'Dubai',
  region: 'Dubai',
  country: 'AE',
} as const;

export const companyStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Astrav',
  address: {
    '@type': 'PostalAddress',
    streetAddress: companyAddress.lines.join(', '),
    addressLocality: companyAddress.locality,
    addressRegion: companyAddress.region,
    addressCountry: companyAddress.country,
  },
};
