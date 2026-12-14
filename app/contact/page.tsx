import type { Metadata } from "next";
import { PageSection } from "@/components/subpage/blocks";
import { BriefForm } from "@/components/subpage/brief-form";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { siteContent } from "@/lib/content";
import { pageMetadata, webPageJsonLd, type Crumb } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/utils";

const path = "/contact";
const title = "Contact Asad Hamid – Send a Shopify or WordPress Brief";
const description =
  "Send a brief for a Shopify, WordPress or Webflow project, or a white-label build for your agency. Based in Lahore, with hours that overlap US mornings.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

export default function ContactPage() {
  const { contact } = siteContent;

  return (
    <SubpageShell jsonLd={webPageJsonLd({ path, type: "ContactPage", name: title, description, crumbs })}>
      <PageHero
        crumbs={crumbs}
        kicker="Contact"
        title="Send a brief."
        lead={
          <p>
            A few lines on the project is enough to start. You&apos;ll get questions or a fixed
            quote back. Projects start from $1,500.
          </p>
        }
        aside={
          <dl className="fact-list" aria-label="Contact details">
            <div>
              <dt>WhatsApp / Call</dt>
              <dd>
                <a href={buildWhatsAppUrl(contact.whatsappPhone, contact.whatsappMessage)} target="_blank" rel="noreferrer">
                  {contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  Asad Hamid
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Lahore (PKT, UTC+5). My evening overlaps with US Eastern mornings.</dd>
            </div>
          </dl>
        }
      />

      <PageSection number="01" title="Your brief" tone="deep">
        <BriefForm />
      </PageSection>

      <PageSection number="02" title="Before you send">
        <ul className="bullet-list">
          <li>
            Agencies: see <a href="/white-label-development">how white-label development works</a>,
            including NDAs and working in your tools.
          </li>
          <li>
            Made-to-order products: see{" "}
            <a href="/shopify-configurator-development">Shopify configurators and pricing calculators</a>.
          </li>
          <li>
            Want to see past work first? Browse <a href="/work">the case studies</a>.
          </li>
        </ul>
      </PageSection>
    </SubpageShell>
  );
}
