// Structured data (schema.org JSON-LD) so search engines understand who Worklancer is
// and can show rich results (FAQs, breadcrumbs, articles).
import { SITE, SOCIALS } from '../utils/config';

export const BRAND = 'Worklancer';
export const siteUrl = (path = '') => `${SITE.url.replace(/\/$/, '')}${path === '/' ? '' : path}`;
const ORG_ID = () => `${siteUrl()}/#organization`;

export function organization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID(),
    name: BRAND,
    alternateName: 'Worklancer Software House',
    description: 'Software house and digital agency building websites, custom software, mobile apps, e-commerce stores and AI automation for growing businesses.',
    url: siteUrl('/'),
    logo: siteUrl('/worklancer-logo.png'),
    image: siteUrl('/og-image.jpg'),
    email: SITE.email,
    telephone: `+${SITE.whatsapp}`,
    address: { '@type': 'PostalAddress', addressCountry: 'PK' },
    areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
    sameAs: SOCIALS.map((s) => s.url),
    knowsAbout: ['Web development', 'Custom software development', 'Mobile app development', 'UI/UX design', 'Search engine optimization', 'E-commerce development', 'AI automation', 'CRM development and integration'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: `+${SITE.whatsapp}`, availableLanguage: ['English', 'Urdu'] },
  };
}

// A video on the page, so Google can show it in search results (thumbnail, length).
export function videoObject({ name, description, src, poster, seconds, uploadDate }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: siteUrl(poster),
    contentUrl: siteUrl(src),
    uploadDate,
    duration: `PT${seconds}S`,
    publisher: { '@id': ORG_ID() },
  };
}

export function website() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl()}/#website`, name: BRAND, url: siteUrl('/'), publisher: { '@id': ORG_ID() }, inLanguage: 'en' };
}

// items: [['Home', '/'], ['Services', '/services'], ...]
export function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteUrl(path) })),
  };
}

export function faqPage(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema({ name, description, path, offers = [] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: siteUrl(path),
    provider: { '@id': ORG_ID() },
    areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide' }],
    ...(offers.length && {
      hasOfferCatalog: { '@type': 'OfferCatalog', name, itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })) },
    }),
  };
}

export function blogPosting(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    articleSection: post.category,
    author: { '@type': 'Organization', name: post.author || BRAND },
    publisher: { '@id': ORG_ID() },
    mainEntityOfPage: siteUrl(`/blog/${post.slug}`),
    image: siteUrl(post.image || '/og-image.jpg'),
    inLanguage: 'en',
  };
}

// Team page: each person with their job title, linked to the organization.
export function teamPage(people) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `Our Team | ${BRAND}`,
    url: siteUrl('/team'),
    about: { '@id': ORG_ID() },
    mainEntity: people.map((p) => ({
      '@type': 'Person',
      name: p.name,
      jobTitle: p.role,
      worksFor: { '@id': ORG_ID() },
      ...(p.photo && { image: siteUrl(p.photo) }),
      ...(p.linkedin && { sameAs: [p.linkedin] }),
    })),
  };
}
