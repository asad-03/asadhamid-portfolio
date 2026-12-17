import type { Metadata } from "next";
import Image from "next/image";
import { ContactButtons, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { articleJsonLd, pageMetadata, type Crumb } from "@/lib/site";

const path = "/work/increlex";
const title = "INCRELEX: Patient and HCP WordPress Sites – Case Study";
const description =
  "Two WordPress sites built from Figma for the INCRELEX launch, with a mobile-friendly safety panel, Salesforce registration and accurate conversion tracking.";
const headline = "INCRELEX: patient and healthcare professional websites";
const image = "/projects/project-03.webp";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "INCRELEX", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description, type: "article" });

export default function IncrelexCaseStudy() {
  return (
    <SubpageShell
      jsonLd={articleJsonLd({ path, headline: title, description, image, datePublished: "2026-12-17", crumbs })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Case study · WordPress, white-label"
        title={headline}
        lead={
          <p>
            We built two <a href="/wordpress-woocommerce-development">WordPress</a> websites{" "}
            <a href="/white-label-development">from scratch</a> for the INCRELEX launch. One serves
            patients and caregivers. The other gives healthcare professionals a dedicated home for
            prescribing information, dosing resources and educational content.
          </p>
        }
        aside={
          <dl className="fact-list" aria-label="Project snapshot">
            <div>
              <dt>Client</dt>
              <dd>INCRELEX, through an agency partner</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>White-label development partner</dd>
            </div>
            <div>
              <dt>Design</dt>
              <dd>Agency-provided Figma designs</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>WordPress and Elementor</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>About 1–2 months from kickoff to launch, with a team of 2–3 developers</dd>
            </div>
          </dl>
        }
      />

      <section className="page-section page-section--deep">
        <div className="container">
          <figure className="case-figure">
            <Image
              src={image}
              alt="INCRELEX patient and caregiver website"
              width={1600}
              height={1000}
              sizes="(max-width: 1480px) 100vw, 1480px"
              priority
            />
          </figure>
        </div>
      </section>

      <PageSection number="01" title="Two sites for two audiences">
        <p>
          The patient and caregiver site brings together educational content, an email signup and
          access to Eton Cares support programs. A link leads to the separate healthcare
          professional site, which holds prescribing and dosing resources, downloadable materials
          and the Meet the Increlexperts video series.
        </p>
        <p>
          We built the agency’s Figma designs as responsive Elementor pages. The agency and brand
          reviewed the build, and both sites went through medical, legal and regulatory (MLR)
          review, with feedback managed in Ziflow. Our QA covered contrast, readability, and
          keyboard and screen-reader behavior.
        </p>
      </PageSection>

      <PageSection number="02" title="Safety information that stays readable on mobile" tone="deep">
        <p>
          Both sites use a sticky, expandable Important Safety Information panel. On the HCP site,
          Elementor’s vertical centering pushed the first lines of the expanded text out of view.
        </p>
        <p>
          We aligned the content to the top, kept the panel scrollable and fixed the mobile expand
          control, so visitors can open the tray and read it from the first line.
        </p>
      </PageSection>

      <PageSection number="03" title="Registration and conversion tracking">
        <p>
          The Eton Cares Peer Connect registration was the most technical part of the build. We
          connected the WordPress form to Salesforce through a custom AJAX integration, mapped the
          registration and consent fields, and handled validation and response states.
        </p>
        <p>
          Conversion tracking fires only on a successful registration, so a button click or failed
          submission never counts as a lead. The patient email signup runs through a separate
          ActiveCampaign integration.
        </p>
      </PageSection>

      <PageSection number="04" title="Launch and ongoing support" tone="deep">
        <p>
          After launch, the agency’s feedback singled out how closely the sites matched the Figma
          designs and how well they worked on mobile. The agency brought us back for more INCRELEX
          work and onto other Eton projects, and we now work with them on an ongoing basis.
        </p>
        <p>
          Follow-up work has covered layout refinements, resource updates, and analytics for form
          completions, phone clicks, downloads and video engagement.
        </p>
      </PageSection>

      <PageSection number="05" title="Figma designs that need to ship as drawn?" tone="ink">
        <p>
          If your agency has Figma designs that need to ship exactly as drawn, we can build them
          under your brand.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, I saw the INCRELEX case study and have designs I'd like built." />
        </div>
      </PageSection>

      <PageSection number="06" title="Related">
        <p>
          Read <a href="/white-label-development">how white-label development works for agencies</a>,
          or see <a href="/wordpress-woocommerce-development">WordPress and WooCommerce development</a>.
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
