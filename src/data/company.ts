export const companyAddress = {
  lines: [
    'Aravinnovations Limited',
    'IH-00-01-03-OF-05',
    'Level 3',
    'Innovation One',
    'Dubai International Financial Centre',
    'Dubai – UAE',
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
    streetAddress: companyAddress.lines.slice(1, -1).join(', '),
    addressLocality: companyAddress.locality,
    addressRegion: companyAddress.region,
    addressCountry: companyAddress.country,
  },
};
