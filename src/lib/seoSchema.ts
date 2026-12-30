import { ORG_ID, SITE_URL, WEBSITE_ID } from "@/lib/seoConfig";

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
 * Builds a unified Schema.org JSON-LD graph (`WebPage`, `BreadcrumbList`, `Service`, `FAQPage`)
 * linked to the canonical organization and website nodes for every detail page.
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
  const pageUrl = `${SITE_URL}${pagePath}`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: itemName,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: `${SITE_URL}${imagePath}`,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: sectionLabel,
            item: `${SITE_URL}${sectionPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: itemName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: itemName,
        serviceType,
        description,
        url: pageUrl,
        image: `${SITE_URL}${imagePath}`,
        provider: { "@id": ORG_ID },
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
  const pageUrl = `${SITE_URL}${pagePath}`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: pageName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        name: pageName,
        description,
        url: pageUrl,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            url: `${SITE_URL}${item.path}`,
          })),
        },
      },
    ],
  };
}

/**
 * Builds `WebPage` + `BreadcrumbList` (and optional `FAQPage`) JSON-LD for top-level pages.
 */
export function buildPageJsonLd({
  pagePath,
  pageName,
  description,
  faqs,
}: {
  pagePath: string;
  pageName: string;
  description?: string;
  faqs?: Array<{ question: string; answer: string }>;
}): Record<string, unknown> {
  const pageUrl = `${SITE_URL}${pagePath}`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageName,
      ...(description ? { description } : {}),
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": breadcrumbId },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: pageName,
          item: pageUrl,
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
