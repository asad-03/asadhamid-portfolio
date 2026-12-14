import type { Metadata } from "next";
import Image from "next/image";
import { CardGrid, ContactButtons, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { articleJsonLd, pageMetadata, type Crumb } from "@/lib/site";

const path = "/work/isaak";
const title = "ISAAK Case Study: Shopify Rebuild, Conversion 1.4% to 5.8%";
const description =
  "How a Shopify theme rebuild for Australian furniture brand ISAAK took its store conversion rate from 1.4% to 5.8%, with ad spend roughly unchanged.";
const headline = "Same ad spend. Conversion rate from 1.4% to 5.8%.";
const image = "/projects/project-01.webp";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "ISAAK", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description, type: "article" });

export default function IsaakCaseStudy() {
  return (
    <SubpageShell
      jsonLd={articleJsonLd({ path, headline: title, description, image, datePublished: "2026-12-14", crumbs })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Case study · Shopify rebuild & CRO"
        title={headline}
        lead={
          <p>
            ISAAK is an Australian furniture brand selling a deep catalogue of bedroom and living
            products on Shopify. I rebuilt the store’s theme and the path from browsing to checkout.
            In the months that followed, the share of visitors who placed an order roughly
            quadrupled, on about the same ad spend.
          </p>
        }
        aside={
          <dl className="fact-list" aria-label="Project snapshot">
            <div>
              <dt>Client</dt>
              <dd>ISAAK</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>Shopify, Australia</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>Theme rebuild, speed, product and collection pages, cart and checkout path</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>Development partner to the agency (white-label)</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>2025</dd>
            </div>
          </dl>
        }
      />

      <section className="page-section page-section--deep">
        <div className="container">
          <figure className="case-figure">
            <Image
              src={image}
              alt="ISAAK furniture Shopify storefront"
              width={1600}
              height={1000}
              sizes="(max-width: 1480px) 100vw, 1480px"
              priority
            />
          </figure>
        </div>
      </section>

      <PageSection number="01" title="The result">
        <dl className="stat-row">
          <div>
            <dt>Conversion rate before (Mar–May 2025)</dt>
            <dd>1.4%</dd>
          </div>
          <div>
            <dt>Conversion rate after (Sep–Dec 2025)</dt>
            <dd>5.8%</dd>
          </div>
          <div>
            <dt>Ad spend</dt>
            <dd>≈ Same</dd>
          </div>
        </dl>
        <p>
          Both figures are the store conversion rate in Shopify Analytics. Ad spend stayed roughly
          level across the two periods, so the gain came from more of the same visitors buying, not
          from buying more traffic.
        </p>
        <p>
          This compares two periods rather than a controlled test. September to December includes
          Black Friday and the run-up to Christmas, so part of the lift is likely seasonal. We didn’t
          record before-and-after speed numbers, so none are shown here.
        </p>
      </PageSection>

      <PageSection number="02" title="The problem" tone="deep">
        <p>
          ISAAK sells a large range of bedroom and living furniture, with many similar products to
          browse and compare. The store was getting paid traffic, but at 1.4% most of those visitors
          left without buying.
        </p>
        <p>
          With ad spend fixed, every point of conversion rate was revenue the store was already
          paying for and not collecting.
        </p>
      </PageSection>

      <PageSection number="03" title="What I worked on">
        <CardGrid
          items={[
            {
              title: "Theme rebuild",
              body: "A rebuilt Shopify theme, with templates designed around browsing and buying.",
            },
            {
              title: "Speed and performance",
              body: "Performance work across the theme so pages load and respond faster, especially on phones.",
            },
            {
              title: "Product and collection pages",
              body: "Reworked so a deep furniture catalogue is easier to browse, compare and choose from.",
            },
            {
              title: "Cart and checkout path",
              body: "A shorter, clearer path from Add to Cart through to checkout.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="04" title="If you’re paying for traffic" tone="ink">
        <p>
          When ad spend is fixed, conversion rate is the lever that changes what each click is
          worth. Fixing the pages your ads land on usually costs less than buying more traffic.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, I saw the ISAAK case study and want to look at my store's conversion rate." />
        </div>
      </PageSection>

      <PageSection number="05" title="Related" tone="deep">
        <p>
          See <a href="/shopify-development">Shopify development</a> for the other Shopify work, or
          read <a href="/white-label-development">how white-label development works for agencies</a>.
        </p>
        <div className="page-hero__actions">
          <a className="text-link" href="/work">
            All case studies
          </a>
        </div>
      </PageSection>
    </SubpageShell>
  );
}
