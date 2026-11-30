import { siteInfo } from "@/data/siteData";

const BASE_URL = "https://yadadritoursandtravels.com";

interface DetailSchemaInput {
  pagePath: string;
  sectionLabel: string;
  sectionPath: string;
  itemName: string;
  serviceType: string;
  description: string;
  imagePath: string;
  areaServed: string[];
  faqs: Array<{ question: string; answer: string }>;
}

/**
 * Builds a unified Schema.org JSON-LD graph (`BreadcrumbList`, `Service`, `FAQPage`)
 * for every destination, package, service, and fleet detail page.
 */
export function buildDetailPageJsonLd({
  pagePath,
  sectionLabel,
  sectionPath,
  itemName,
  serviceType,
  description,
  imagePath,
  areaServed,
  faqs,
}: DetailSchemaInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BASE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: sectionLabel,
            item: `${BASE_URL}${sectionPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: itemName,
            item: `${BASE_URL}${pagePath}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: itemName,
        serviceType,
        description,
        url: `${BASE_URL}${pagePath}`,
        image: `${BASE_URL}${imagePath}`,
        provider: {
          "@type": ["TravelAgency", "LocalBusiness"],
          name: siteInfo.fullBrand,
          telephone: "+91-63013-48083",
          url: BASE_URL,
        },
        areaServed: areaServed.map((place) => ({
          "@type": "Place",
          name: place,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

interface CollectionSchemaInput {
  pagePath: string;
  pageName: string;
  description: string;
  items: Array<{ name: string; path: string }>;
}

/**
 * Builds `BreadcrumbList` + `CollectionPage` (`ItemList`) JSON-LD for hub pages.
 */
export function buildCollectionPageJsonLd({
  pagePath,
  pageName,
  description,
  items,
}: CollectionSchemaInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${BASE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageName,
            item: `${BASE_URL}${pagePath}`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: pageName,
        description,
        url: `${BASE_URL}${pagePath}`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            url: `${BASE_URL}${item.path}`,
          })),
        },
      },
    ],
  };
}

/**
 * Builds `BreadcrumbList` (and optional `FAQPage`) JSON-LD for top-level pages.
 */
export function buildPageJsonLd({
  pagePath,
  pageName,
  faqs,
}: {
  pagePath: string;
  pageName: string;
  faqs?: Array<{ question: string; answer: string }>;
}): Record<string, unknown> {
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BASE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: pageName,
          item: `${BASE_URL}${pagePath}`,
        },
      ],
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
