import type { Metadata } from "next";
import Image from "next/image";
import { ContactButtons, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { articleJsonLd, pageMetadata, type Crumb } from "@/lib/site";

const path = "/work/priority1";
const title = "Priority1: Instant Freight Quotes on WordPress – Case Study";
const description =
  "How we added instant LTL, truckload and expedited freight quotes to Priority1's WordPress site, with HubSpot and n8n routing every request to sales.";
const headline = "Priority1: instant freight quotes and sales automation";
const image = "/projects/project-06.webp";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Priority1", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description, type: "article" });

export default function Priority1CaseStudy() {
  return (
    <SubpageShell
      jsonLd={articleJsonLd({ path, headline: title, description, image, datePublished: "2026-12-17", crumbs })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Case study · WordPress, quoting & sales automation"
        title={headline}
        lead={
          <p>
            Priority1 wanted freight quoting to be less manual, and wanted sales to get full
            shipment details from the first contact. We extended its existing{" "}
            <a href="/wordpress-woocommerce-development">WordPress site</a> with instant online
            quotes, service-specific landing pages and automated lead routing.
          </p>
        }
        aside={
          <dl className="fact-list" aria-label="Project snapshot">
            <div>
              <dt>Client</dt>
              <dd>Priority1 (direct engagement)</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>
                Full-stack development and form design, working from Priority1’s Figma designs and
                layouts we designed within the existing site
              </dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>WordPress, Feathery, HubSpot, n8n and the Priority1 freight rate API</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>First live quotes in about 1–2 months, with a core team of 2–3</dd>
            </div>
          </dl>
        }
      />

      <section className="page-section page-section--deep">
        <div className="container">
          <figure className="case-figure">
            <Image
              src={image}
              alt="Priority1 freight quote landing page"
              width={1600}
              height={1000}
              sizes="(max-width: 1480px) 100vw, 1480px"
              priority
            />
          </figure>
        </div>
      </section>

      <PageSection number="01" title="From manual requests to instant quotes">
        <p>
          Customers used to call or email sales, or fill in a basic form and wait for a follow-up.
          We built multi-step Feathery quote flows for less-than-truckload (LTL), full truckload and
          expedited freight. Each service follows its own sequence, and the fields adapt to the
          shipment details and the pickup or delivery services chosen.
        </p>
      </PageSection>

      <PageSection number="02" title="Turning rate data into quotes customers can use" tone="deep">
        <p>
          The hardest part was presenting very different API responses as clear quotes. Truckload
          shows rates across seven pickup dates. Expedited shows the lowest available rate with its
          transit time. When the API returns no live rate, the customer can request a manual quote
          instead, so no request is lost.
        </p>
      </PageSection>

      <PageSection number="03" title="Complete requests, routed to the right person">
        <p>
          Every completed quote sends structured shipment details into HubSpot, and n8n routes it
          to the right sales queue or owner. We also built custom-quote pages for services such as
          dedicated trucking and drayage. Agents and freight brokers have their own application and
          onboarding flows for submitting documents.
        </p>
      </PageSection>

      <PageSection number="04" title="Results" tone="deep">
        <ul className="bullet-list">
          <li>About 10–25% more online quote submissions after rollout (estimated)</li>
          <li>About 5–15 minutes of manual sales work saved per quote request (estimated)</li>
          <li>
            Sales now gets complete shipment details with every request, and more quotes convert
            into customers
          </li>
        </ul>
      </PageSection>

      <PageSection number="05" title="Ongoing support">
        <p>
          We still support Priority1. Since the first rollout we have added service-specific
          landing pages and refined HubSpot lead capture as the quote flows grow.
        </p>
      </PageSection>

      <PageSection number="06" title="Need quotes or CRM routing?" tone="ink">
        <p>
          Need quotes, multi-step forms or CRM routing built into your WordPress site? Send a few
          lines on how leads reach you today.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, I saw the Priority1 case study and want to talk about quotes or forms on my WordPress site." />
        </div>
      </PageSection>

      <PageSection number="07" title="Related" tone="deep">
        <p>
          See <a href="/wordpress-woocommerce-development">WordPress and WooCommerce development</a>{" "}
          for the other WordPress work.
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
