import type { Metadata } from "next";
import { CardGrid, ContactButtons, Faq, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { pageMetadata, serviceJsonLd, type Crumb } from "@/lib/site";

const path = "/wordpress-woocommerce-development";
const title = "White-Label WordPress & WooCommerce Development";
const description =
  "Custom WordPress themes, ACF, WooCommerce stores and HubSpot or form integrations, built white-label for agencies or directly for brands.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "WordPress & WooCommerce development", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

const faq = [
  {
    question: "Do you use page builders like Elementor?",
    answer:
      "When the project calls for it, yes. For sites the client will edit often, a custom theme with ACF fields is usually easier to keep tidy and fast.",
  },
  {
    question: "Can you take over an existing WordPress site?",
    answer:
      "Yes. I can fix, extend or speed up a site that's already live, and I'll tell you if a rebuild would be the better option.",
  },
  {
    question: "Do you connect forms to HubSpot or other CRMs?",
    answer:
      "Yes. Priority1, for example, uses Feathery form journeys connected to HubSpot so leads arrive structured and ready for sales.",
  },
  {
    question: "Do you work white-label for agencies?",
    answer:
      "Yes. I build under your agency's name, in your accounts and tools, and don't contact your client unless you ask.",
  },
  {
    question: "What does a WordPress project cost?",
    answer:
      "Projects start from $1,500. The price depends on the number of templates, WooCommerce needs and integrations. You get a fixed quote before work starts.",
  },
];

export default function WordPressDevelopmentPage() {
  return (
    <SubpageShell
      jsonLd={serviceJsonLd({
        path,
        name: "WordPress and WooCommerce development",
        description,
        serviceType: "WordPress and WooCommerce development",
        crumbs,
      })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="WordPress & WooCommerce"
        title="WordPress sites your client can actually run."
        lead={
          <p>
            Custom WordPress themes with a tidy editing experience, WooCommerce stores and
            integrations with the tools your client’s team already uses. Built white-label for
            agencies or directly for brands.
          </p>
        }
        actions={<ContactButtons message="Hi Asad, I'd like to talk about a WordPress project." />}
      />

      <PageSection number="01" title="What I build">
        <CardGrid
          items={[
            {
              title: "Custom themes",
              body: "Built from your designs, with no bloated multipurpose theme underneath.",
            },
            {
              title: "ACF and custom fields",
              body: "Content structured so editors fill in fields instead of fighting a layout.",
            },
            {
              title: "WooCommerce",
              body: "Stores for technical and spec-heavy products, with a clear buying flow on mobile.",
            },
            {
              title: "Performance",
              body: "Lean front ends, sensible plugins and image handling that keep pages fast.",
            },
            {
              title: "HubSpot and form integrations",
              body: "Forms and lead journeys connected to HubSpot and other CRMs.",
            },
            {
              title: "Ongoing support",
              body: "Updates, fixes and new pages on a monthly retainer or as needed.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="02" title="WordPress projects" tone="deep">
        <CardGrid
          items={[
            {
              meta: "Case study · WooCommerce",
              title: "Aldan American",
              body: "One reusable spec table across 100–500 suspension parts, plus better mobile browsing, cart and checkout.",
              href: "/work/aldan-american",
            },
            {
              meta: "Case study · WordPress · HubSpot",
              title: "Priority1",
              body: "Instant freight quotes on WordPress, with HubSpot and n8n routing every request to the right salesperson.",
              href: "/work/priority1",
            },
            {
              meta: "Case study · WordPress · Elementor",
              title: "INCRELEX",
              body: "Patient and healthcare professional sites built from Figma, with Salesforce registration and accurate conversion tracking.",
              href: "/work/increlex",
            },
          ]}
        />
        <p>
          <a href="/work">See all case studies</a>
        </p>
      </PageSection>

      <PageSection number="03" title="For agencies">
        <p>
          If your agency designs and sells WordPress sites but needs someone dependable to build
          them, I can work under your brand. Read{" "}
          <a href="/white-label-development">how white-label development works</a>.
        </p>
      </PageSection>

      <PageSection number="04" title="Questions" tone="deep">
        <Faq items={faq} />
      </PageSection>

      <PageSection number="05" title="Start a WordPress project">
        <p>
          Send the designs or the current site and a few lines on what you need. You’ll get
          questions or a fixed quote back.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, here's the WordPress project I'd like help with:" />
        </div>
      </PageSection>
    </SubpageShell>
  );
}
