import type { Metadata } from "next";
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
  { path: "/white-label-development", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-17" },
  { path: "/shopify-configurator-development", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-13" },
  { path: "/work", changeFrequency: "monthly", priority: 0.7, lastModified: "2026-12-17" },
  { path: "/work/otto-tiles", changeFrequency: "yearly", priority: 0.6, lastModified: "2026-12-13" },
  { path: "/work/isaak", changeFrequency: "yearly", priority: 0.6, lastModified: "2026-12-14" },
  { path: "/work/priority1", changeFrequency: "yearly", priority: 0.6, lastModified: "2026-12-17" },
  { path: "/work/aldan-american", changeFrequency: "yearly", priority: 0.6, lastModified: "2026-12-17" },
  { path: "/work/increlex", changeFrequency: "yearly", priority: 0.6, lastModified: "2026-12-17" },
  { path: "/shopify-development", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-14" },
  { path: "/wordpress-woocommerce-development", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-17" },
  { path: "/about", changeFrequency: "yearly", priority: 0.5, lastModified: "2026-12-14" },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5, lastModified: "2026-12-14" },
];

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

/** Metadata for an inner page: its own title, description, canonical and share card. */
export function pageMetadata({
  path,
  title,
  description,
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: siteContent.metadata.siteName,
      type,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: readonly Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function serviceJsonLd({
  path,
  name,
  description,
  serviceType,
  crumbs,
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  crumbs: readonly Crumb[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${absoluteUrl(path)}#service`,
        name,
        description,
        serviceType,
        url: absoluteUrl(path),
        provider: { "@id": `${siteUrl}/#person` },
        areaServed: "Worldwide",
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}

export function articleJsonLd({
  path,
  headline,
  description,
  image,
  datePublished,
  crumbs,
}: {
  path: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  crumbs: readonly Crumb[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${absoluteUrl(path)}#article`,
        headline,
        description,
        image: absoluteUrl(image),
        datePublished,
        dateModified: datePublished,
        mainEntityOfPage: absoluteUrl(path),
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}

export function collectionJsonLd({
  path,
  name,
  description,
  crumbs,
}: {
  path: string;
  name: string;
  description: string;
  crumbs: readonly Crumb[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl(path)}#page`,
        name,
        description,
        url: absoluteUrl(path),
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}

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

/** A simple page (About, Contact) with its breadcrumb trail. */
export function webPageJsonLd({
  path,
  type,
  name,
  description,
  crumbs,
}: {
  path: string;
  type: "AboutPage" | "ContactPage";
  name: string;
  description: string;
  crumbs: readonly Crumb[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${absoluteUrl(path)}#page`,
        name,
        description,
        url: absoluteUrl(path),
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };
}
