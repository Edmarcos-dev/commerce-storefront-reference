import { useEffect } from 'react';
import { ServicePageContent } from '../data/servicePages';
import { BUSINESS_INFO, ServiceItem } from '../data/shopData';
import { buildAbsoluteUrl, HOME_SEO } from '../utils/seo';

interface SeoHeadProps {
  activePage?: ServicePageContent;
  activeService?: ServiceItem;
}

function upsertMetaTag(
  selector: string,
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${buildAbsoluteUrl('/')}#autorepair`,
    name: BUSINESS_INFO.name,
    url: buildAbsoluteUrl('/'),
    image: buildAbsoluteUrl(HOME_SEO.ogImagePath),
    logo: buildAbsoluteUrl(BUSINESS_INFO.logoUrl),
    description:
      'Honest diagnostics. Built to keep you moving. ASE-certified independent auto repair shop in Denver, Colorado specializing in SUVs, trucks, and AWD/4WD vehicles.',
    slogan: BUSINESS_INFO.tagline,
    foundingDate: '2016',
    telephone: '+1-303-555-0148',
    email: BUSINESS_INFO.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1420 S Broadway',
      addressLocality: 'Denver',
      addressRegion: 'CO',
      postalCode: '80210',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 39.6913,
      longitude: -104.9876,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:30',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '14:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Denver' },
      { '@type': 'Neighborhood', name: 'South Broadway' },
      { '@type': 'Neighborhood', name: 'Wash Park' },
      { '@type': 'Neighborhood', name: 'Platt Park' },
      { '@type': 'Neighborhood', name: 'Baker' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Automotive Repair Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Engine & Diagnostics',
            url: buildAbsoluteUrl('/services/engine-diagnostics-denver'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Brake & Suspension',
            url: buildAbsoluteUrl('/services/brake-suspension-denver'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Oil & Preventive Care',
            url: buildAbsoluteUrl('/services/oil-change-preventive-care-denver'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AC & Heating',
            url: buildAbsoluteUrl('/services/ac-heating-repair-denver'),
          },
        },
      ],
    },
  };
}

export function buildServiceJsonLd(page: ServicePageContent, service: ServiceItem) {
  const pageUrl = buildAbsoluteUrl(page.path);
  const imagePath = service.image || HOME_SEO.ogImagePath;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `${service.title} in Denver, CO`,
        serviceType: service.title,
        description: page.seoDescription,
        url: pageUrl,
        image: buildAbsoluteUrl(imagePath),
        areaServed: {
          '@type': 'City',
          name: 'Denver',
        },
        provider: {
          '@type': 'AutoRepair',
          '@id': `${buildAbsoluteUrl('/')}#autorepair`,
          name: BUSINESS_INFO.name,
          telephone: '+1-303-555-0148',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '1420 S Broadway',
            addressLocality: 'Denver',
            addressRegion: 'CO',
            postalCode: '80210',
            addressCountry: 'US',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: buildAbsoluteUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: buildAbsoluteUrl('/#services'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function SeoHead({ activePage, activeService }: SeoHeadProps) {
  useEffect(() => {
    const isServiceView = Boolean(activePage && activeService);
    const title = isServiceView && activePage ? activePage.seoTitle : HOME_SEO.title;
    const description =
      isServiceView && activePage ? activePage.seoDescription : HOME_SEO.description;
    const canonicalUrl =
      isServiceView && activePage
        ? buildAbsoluteUrl(activePage.path)
        : buildAbsoluteUrl(HOME_SEO.path);
    const imageUrl =
      isServiceView && activeService?.image
        ? buildAbsoluteUrl(activeService.image)
        : buildAbsoluteUrl(HOME_SEO.ogImagePath);

    document.title = title;
    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    const schema =
      isServiceView && activePage && activeService
        ? buildServiceJsonLd(activePage, activeService)
        : buildHomeJsonLd();

    let scriptTag = document.getElementById('route-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'route-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(schema);
  }, [activePage, activeService]);

  return null;
}
