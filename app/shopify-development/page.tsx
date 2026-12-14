import type { Metadata } from "next";
import { CardGrid, ContactButtons, Faq, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { pageMetadata, serviceJsonLd, type Crumb } from "@/lib/site";

const path = "/shopify-development";
const title = "Shopify Developer for Agencies & Brands – Custom Themes, Speed, CRO";
const description =
  "Custom Shopify themes, section systems, app integrations and speed work, for agencies that need a build partner and brands that need a store that sells.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Shopify development", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

const faq = [
  {
    question: "Do you work on Shopify Plus?",
    answer: "Yes. I work on standard Shopify and Shopify Plus stores.",
  },
  {
    question: "Can you build from our Figma designs?",
    answer:
      "Yes, that's the usual starting point. Designs are built as they were drawn, including spacing, states and mobile layouts.",
  },
  {
    question: "Can you work on an existing theme instead of starting over?",
    answer:
      "Yes. Many projects are new sections, fixes or speed work on a theme that's already live. I'll tell you honestly if a rebuild would be cheaper than patching.",
  },
  {
    question: "Do you work white-label for agencies?",
    answer:
      "Yes. I build under your agency's name, in your accounts and tools. See how white-label development works for the details.",
  },
  {
    question: "What does a Shopify project cost?",
    answer:
      "Projects start from $1,500. The price depends on the number of templates, custom sections and integrations. You get a fixed quote before work starts.",
  },
];

export default function ShopifyDevelopmentPage() {
  return (
    <SubpageShell
      jsonLd={serviceJsonLd({
        path,
        name: "Shopify development",
        description,
        serviceType: "Shopify theme and app development",
        crumbs,
      })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Shopify development"
        title="Shopify stores built the way they were designed."
        lead={
          <p>
            Custom themes, section systems, app integrations and speed work for Shopify and
            Shopify Plus. I work directly with brands and as the build partner behind agencies.
          </p>
        }
        actions={<ContactButtons message="Hi Asad, I'd like to talk about a Shopify project." />}
      />

      <PageSection number="01" title="What I build">
        <CardGrid
          items={[
            {
              title: "Custom themes",
              body: "Online Store 2.0 themes built from your designs, so the store looks like the brand and not like a template.",
            },
            {
              title: "Section systems",
              body: "Reusable sections your team can rearrange in the theme editor without calling a developer.",
            },
            {
              title: "Product experiences",
              body: "Product pages, collection filters and bundles built around how customers actually shop.",
            },
            {
              title: "App integrations",
              body: "Reviews, subscriptions, search, email and custom apps wired into the theme cleanly.",
            },
            {
              title: "Speed work",
              body: "Fewer scripts, lighter images and faster templates, because slow stores lose sales.",
            },
            {
              title: "Ongoing support",
              body: "Fixes, new sections and seasonal changes on a monthly retainer or as needed.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="02" title="How agencies use me" tone="deep">
        <p>
          Agencies hand me Shopify builds when their own team is full, when they don’t have a
          Shopify developer, or when a project needs custom functionality. I work under the
          agency’s brand and the client only sees the agency.
        </p>
        <p>
          Read <a href="/white-label-development">how white-label development works</a>, or see{" "}
          <a href="/shopify-configurator-development">custom configurators and pricing calculators</a>{" "}
          for made-to-order stores.
        </p>
      </PageSection>

      <PageSection number="03" title="Shopify projects">
        <CardGrid
          items={[
            {
              meta: "Case study",
              title: "Otto Tiles & Design",
              body: "A custom app for trade applications, approval, tiers and trade pricing at checkout across UK, US and Türkiye stores.",
              href: "/work/otto-tiles",
            },
            {
              meta: "Case study",
              title: "ISAAK",
              body: "A theme rebuild for an Australian furniture brand that took conversion from 1.4% to 5.8% on roughly the same ad spend.",
              href: "/work/isaak",
            },
            {
              meta: "Shopify theme · Email",
              title: "Amanda Jean NYC",
              body: "A fashion storefront built around product discovery and campaign-led merchandising.",
            },
          ]}
        />
        <p>
          <a href="/work">See all case studies</a>
        </p>
      </PageSection>

      <PageSection number="04" title="Questions" tone="deep">
        <Faq items={faq} />
      </PageSection>

      <PageSection number="05" title="Start a Shopify project">
        <p>
          Send the store link or the designs and a few lines on what you need. You’ll get questions
          or a fixed quote back.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, here's the Shopify project I'd like help with:" />
        </div>
      </PageSection>
    </SubpageShell>
  );
}
