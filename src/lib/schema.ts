// Structured data (schema.org JSON-LD) for search engines. Replaces what Yoast
// generated on the WordPress site.
import { site, offices, type OfficeKey } from '../data/site';

const base = site.url;
const ORG_ID = `${base}/#organization`;
const SITE_ID = `${base}/#website`;
const officeId = (key: OfficeKey) => `${base}/#office-${key}`;

const hours = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '18:00',
};

const postalAddress = (o: (typeof offices)[number]) => ({
  '@type': 'PostalAddress',
  streetAddress: o.street,
  addressLocality: o.city,
  addressRegion: 'ID',
  postalCode: o.postalCode,
  addressCountry: 'US',
});

const main = offices.find((o) => o.key === 'sun-valley')!;

interface PageInfo {
  url: string;        // absolute canonical URL
  title: string;      // <title>
  description: string;
  name: string;       // short page name for breadcrumbs
  isHome: boolean;
  office?: OfficeKey; // city pages
}

export function buildSchema(page: PageInfo) {
  const logo = {
    '@type': 'ImageObject',
    '@id': `${base}/#logo`,
    url: `${base}/logo.png`,
    contentUrl: `${base}/logo.png`,
    width: 1200,
    height: 400,
    caption: site.name,
  };

  const organization = {
    '@type': ['LegalService', 'Organization'],
    '@id': ORG_ID,
    name: site.name,
    legalName: site.legalName,
        url: `${base}/`,
    logo,
    image: { '@id': `${base}/#logo` },
    telephone: site.phoneSchema,
    email: site.email,
    address: postalAddress(main),
    openingHoursSpecification: hours,
    areaServed: [
      { '@type': 'State', name: 'Idaho' },
      { '@type': 'State', name: 'Washington' },
    ],
    knowsAbout: ['Business litigation', 'Commercial transactions', 'Mergers and acquisitions', 'Intellectual property'],
    founder: { '@type': 'Person', name: 'John M. Kohl III', jobTitle: 'Attorney' },
    department: offices
      .filter((o) => o.key !== main.key)
      .map((o) => ({
        '@type': 'LegalService',
        '@id': officeId(o.key),
        name: `${site.name} (${o.name})`,
        url: `${base}${o.href}`,
        telephone: site.phoneSchema,
        address: postalAddress(o),
        image: { '@id': `${base}/#logo` },
        parentOrganization: { '@id': ORG_ID },
      })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${base}/`,
    name: site.name,
    description: site.tagline,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };

  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` }];
  if (!page.isHome) crumbs.push({ '@type': 'ListItem', position: 2, name: page.name, item: page.url });

  const webpage = {
    '@type': 'WebPage',
    '@id': page.url,
    url: page.url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': page.office && page.office !== main.key ? officeId(page.office) : ORG_ID },
    breadcrumb: { '@id': `${page.url}#breadcrumb` },
    inLanguage: 'en-US',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      webpage,
      { '@type': 'BreadcrumbList', '@id': `${page.url}#breadcrumb`, itemListElement: crumbs },
      website,
      organization,
    ],
  };
}
