import type { Metadata } from "next";
import Image from "next/image";
import { CardGrid, ContactButtons, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { articleJsonLd, pageMetadata, type Crumb } from "@/lib/site";

const path = "/work/aldan-american";
const title = "Aldan American: WooCommerce Store Upgrades – Case Study";
const description =
  "How we standardized technical specs across 100–500 suspension parts and improved mobile browsing, cart and checkout on Aldan American's WooCommerce store.";
const headline = "Aldan American: WooCommerce storefront enhancements";
const image = "/projects/project-05.webp";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Aldan American", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description, type: "article" });

export default function AldanAmericanCaseStudy() {
  return (
    <SubpageShell
      jsonLd={articleJsonLd({ path, headline: title, description, image, datePublished: "2026-12-17", crumbs })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Case study · WooCommerce"
        title={headline}
        lead={
          <p>
            We extended Aldan American’s{" "}
            <a href="/wordpress-woocommerce-development">WooCommerce store</a> so shoppers could
            browse suspension parts on mobile, compare technical specs and move cleanly from product
            page to checkout.
          </p>
        }
        aside={
          <dl className="fact-list" aria-label="Project snapshot">
            <div>
              <dt>Client</dt>
              <dd>Aldan American, through an agency partner</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>
                <a href="/white-label-development">White-label partner</a> for feature design and
                development
              </dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>WordPress and WooCommerce</dd>
            </div>
            <div>
              <dt>Catalogue</dt>
              <dd>About 100–500 SKUs</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Under one month, with one developer</dd>
            </div>
          </dl>
        }
      />

      <section className="page-section page-section--deep">
        <div className="container">
          <figure className="case-figure">
            <Image
              src={image}
              alt="Aldan American WooCommerce storefront for suspension parts"
              width={1600}
              height={1000}
              sizes="(max-width: 1480px) 100vw, 1480px"
              priority
            />
          </figure>
        </div>
      </section>

      <PageSection number="01" title="One spec table for every product">
        <p>
          The hardest part was showing specs consistently when each product carried a different set
          of technical data. We standardized the product data and built a reusable spec table that
          pulls from WooCommerce attributes and custom fields. It shows only the rows a product has
          data for.
        </p>
        <p>
          Shoppers see the same layout on every product page, and the store team manages specs in
          the product fields they already use.
        </p>
      </PageSection>

      <PageSection number="02" title="Browsing, cart and checkout" tone="deep">
        <CardGrid
          items={[
            {
              title: "Catalogue and navigation",
              body: "Refined filters, reorganized categories and navigation, and better browsing on mobile.",
            },
            {
              title: "Cart and checkout",
              body: "Updated within the existing theme, so the design carries through from catalogue to purchase.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="03" title="Ongoing support">
        <p>
          After the initial handoff, the agency brought us back for more Aldan American work. We
          now provide ongoing support for the store.
        </p>
      </PageSection>

      <PageSection number="04" title="Agency with a WooCommerce store?" tone="ink">
        <p>
          If your agency has a WooCommerce store that needs extra development hands, we can build
          under your brand.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, I saw the Aldan American case study and need help with a WooCommerce store." />
        </div>
      </PageSection>

      <PageSection number="05" title="Related" tone="deep">
        <p>
          See <a href="/wordpress-woocommerce-development">WordPress and WooCommerce development</a>,
          or read <a href="/white-label-development">how white-label development works for agencies</a>.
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
