import { siteContent } from "@/lib/content";

/** Canonical origin. Vercel redirects the bare domain to www, so www is canonical. */
export const siteUrl = "https://www.asadhamid.co";

export type SitePage = {
  /** Path from the site root, starting with "/". */
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  /** Date the page's content last changed, as YYYY-MM-DD. */
  lastModified: string;
};

/**
 * Every indexable page on the site. The sitemap is generated from this list,
 * so add each new page here when it goes live.
 */
export const sitePages: readonly SitePage[] = [
  { path: "/", changeFrequency: "monthly", priority: 1, lastModified: "2026-12-13" },
];

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Asad Hamid — white-label Shopify, WordPress and Webflow development for agencies",
} as const;

/** Person and WebSite structured data for the homepage. */
export function homepageJsonLd() {
  const { identity, contact, metadata } = siteContent;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: identity.name,
        url: `${siteUrl}/`,
        image: absoluteUrl(identity.portrait),
        jobTitle: "White-label Shopify, WordPress and Webflow developer",
        email: `mailto:${contact.email}`,
        sameAs: [contact.linkedin],
        knowsAbout: [
          "Shopify development",
          "WordPress development",
          "WooCommerce",
          "Webflow",
          "Shopify product configurators",
          "Pricing calculators",
          "White-label web development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: metadata.siteName,
        description: metadata.description,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}
