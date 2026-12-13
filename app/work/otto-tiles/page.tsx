import type { Metadata } from "next";
import Image from "next/image";
import { CardGrid, ContactButtons, PageSection, StepList } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { articleJsonLd, pageMetadata, type Crumb } from "@/lib/site";

const path = "/work/otto-tiles";
const title = "Otto Tiles Case Study: Shopify Trade Accounts & Pricing";
const description =
  "How one custom Shopify app lets Otto Tiles approve trade accounts, set tiers and apply trade pricing at checkout across its UK, US and Türkiye stores.";
const headline = "Trade pricing that holds at checkout, in three territories.";
const image = "/projects/project-04.webp";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Otto Tiles", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description, type: "article" });

const buyerSteps = [
  {
    title: "Apply for a trade account",
    body: "The trader fills in one application with their business details and uploads supporting documents.",
  },
  {
    title: "Get approved and assigned a tier",
    body: "Otto's team reviews the application and documents in Shopify Admin, approves the account and sets its trade tier.",
  },
  {
    title: "Log in and see trade prices",
    body: "Approved traders see their trade pricing on the storefront, across the store they buy from.",
  },
  {
    title: "Choose tiles with the calculator",
    body: "When a tile selection in the calculator changes the price, the app recalculates the eligible trade discount on the new price.",
  },
  {
    title: "Check out at the right price",
    body: "The discount is applied at checkout, so the price the trader saw is the price they pay.",
  },
];

export default function OttoTilesCaseStudy() {
  return (
    <SubpageShell
      jsonLd={articleJsonLd({ path, headline: title, description, image, datePublished: "2026-12-13", crumbs })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Case study · Shopify custom app"
        title={headline}
        lead={
          <p>
            Otto Tiles & Design sells specialist tiles through three Shopify stores. Trade
            customers needed their own pricing, approved by Otto’s team and applied correctly all
            the way to checkout. One custom app now runs the whole trade programme.
          </p>
        }
        aside={
          <dl className="fact-list" aria-label="Project snapshot">
            <div>
              <dt>Client</dt>
              <dd>Otto Tiles & Design</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Shopify, three stores (UK, US, Türkiye)</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>Custom app, trade accounts, trade pricing, calculator integration</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>Development partner to the agency (white-label)</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>2026</dd>
            </div>
          </dl>
        }
      />

      <section className="page-section page-section--deep">
        <div className="container">
          <figure className="case-figure">
            <Image
              src={image}
              alt="Otto Tiles & Design Shopify storefront"
              width={1600}
              height={1000}
              sizes="(max-width: 1480px) 100vw, 1480px"
              priority
            />
          </figure>
        </div>
      </section>

      <PageSection number="01" title="The problem">
        <p>
          Otto needed one place to collect trade applications, business details and supporting
          documents, then review them, approve accounts and assign trade tiers.
        </p>
        <p>
          Separate apps covered parts of that process, but nothing connected account approval to
          what traders actually paid: storefront pricing, checkout discounts, sample allowances
          and VIP upgrades all lived in different places.
        </p>
      </PageSection>

      <PageSection number="02" title="What made it hard" tone="deep">
        <ul className="bullet-list">
          <li>
            <strong>Three stores, three sets of rules.</strong> The UK, US and Türkiye stores each
            needed to manage their own trade rules and settings.
          </li>
          <li>
            <strong>An existing tile calculator.</strong> Prices change as traders choose tiles,
            so the trade discount had to follow the calculated price, not a fixed list price.
          </li>
          <li>
            <strong>Pricing that holds at checkout.</strong> Showing a trade price on the product
            page isn’t enough if the discount isn’t applied when the trader pays.
          </li>
          <li>
            <strong>More than pricing.</strong> Sample allowances and VIP upgrades had to follow
            the same account status, without manual tracking.
          </li>
        </ul>
      </PageSection>

      <PageSection number="03" title="What I built">
        <CardGrid
          items={[
            {
              title: "Trade applications",
              body: "One application form for business details and supporting documents.",
            },
            {
              title: "Review in Shopify Admin",
              body: "Otto's team reviews applications and documents together, approves accounts and assigns tiers.",
            },
            {
              title: "Trade pricing",
              body: "Approved traders see their trade prices on the storefront once they log in.",
            },
            {
              title: "Calculator integration",
              body: "Works with Otto's existing tile calculator and recalculates the discount when the price changes.",
            },
            {
              title: "Checkout discounts",
              body: "The eligible trade discount is applied at checkout.",
            },
            {
              title: "Samples and VIP upgrades",
              body: "Tracks sample usage and handles eligible VIP upgrades automatically.",
            },
            {
              title: "Trader dashboard",
              body: "An account summary, trade benefits and a way to book a call with the Otto team.",
            },
            {
              title: "Per-store settings",
              body: "Each of the three stores manages its own trade rules and settings.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="04" title="How it works for the trader" tone="ink">
        <StepList steps={buyerSteps} />
      </PageSection>

      <PageSection number="05" title="What changed">
        <p>
          Otto’s team now reviews trade applications and documents together in Shopify Admin
          instead of across separate apps. Approved traders have their own dashboard for their
          account summary and trade benefits, and can book a call with the team from it.
        </p>
        <p>
          Sample usage is tracked and eligible VIP upgrades happen automatically, so neither needs
          manual follow-up. We haven’t measured time saved or order growth, so there are no figures
          here.
        </p>
      </PageSection>

      <PageSection number="06" title="Related" tone="deep">
        <p>
          Otto Tiles is one of eight builds where the price depends on the customer’s choices. See{" "}
          <a href="/shopify-configurator-development">custom Shopify configurators and pricing calculators</a>{" "}
          for the others, or read{" "}
          <a href="/white-label-development">how white-label development works for agencies</a>.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, I saw the Otto Tiles case study and have a similar project." />
          <a className="text-link" href="/work">
            All case studies
          </a>
        </div>
      </PageSection>
    </SubpageShell>
  );
}
