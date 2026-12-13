import type { Metadata } from "next";
import { PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { WorkIndex } from "@/components/subpage/work-index";
import { siteContent } from "@/lib/content";
import { collectionJsonLd, pageMetadata, type Crumb } from "@/lib/site";

const path = "/work";
const title = "Shopify, WordPress & Configurator Case Studies – Asad Hamid";
const description =
  "Shopify, WordPress and WooCommerce builds for brands and the agencies behind them, including custom apps, trade pricing and product configurators.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

/** Live client sites, for projects whose case study isn't written yet. */
const liveSites: Record<string, string> = {
  isaak: "https://isaak.com.au/",
  "amanda-jean-nyc": "https://amandajeannyc.com/",
  increlex: "https://increlex.com/",
  "otto-tiles": "https://ottotiles.com/",
  "aldan-american": "https://aldanamerican.com/",
  priority1: "https://www.priority1.com/",
};

export default function WorkPage() {
  return (
    <SubpageShell jsonLd={collectionJsonLd({ path, name: title, description, crumbs })}>
      <PageHero
        crumbs={crumbs}
        kicker="Case studies"
        title="Work shipped for brands and the agencies behind them."
        lead={
          <p>
            Shopify, WordPress and WooCommerce projects, from storefronts to custom apps and
            pricing logic. Projects shown here are direct clients or shared with permission. Other
            agency work stays private.
          </p>
        }
      />

      <section className="page-section">
        <div className="container">
          <WorkIndex projects={siteContent.projects} liveSites={liveSites} />
        </div>
      </section>

      <PageSection number="—" title="Looking for something specific?" tone="deep">
        <p>
          For made-to-order stores, see the{" "}
          <a href="/shopify-configurator-development">custom Shopify configurators and pricing calculators</a>{" "}
          page. Agencies can read <a href="/white-label-development">how white-label development works</a>.
        </p>
      </PageSection>
    </SubpageShell>
  );
}
