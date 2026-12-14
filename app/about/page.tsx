import type { Metadata } from "next";
import Image from "next/image";
import { ContactButtons, PageSection } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { siteContent } from "@/lib/content";
import { pageMetadata, webPageJsonLd, type Crumb } from "@/lib/site";

const path = "/about";
const title = "About Asad Hamid – Shopify & WordPress Developer in Lahore";
const description =
  "Asad Hamid is a Shopify, WordPress and Webflow developer in Lahore who builds for agencies and brands as part of a small two-person studio.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

export default function AboutPage() {
  const { identity, about, stats, contact } = siteContent;

  return (
    <SubpageShell jsonLd={webPageJsonLd({ path, type: "AboutPage", name: title, description, crumbs })}>
      <PageHero
        crumbs={crumbs}
        kicker="About"
        title="Good development gets out of the way."
        lead={
          <>
            <p>
              I&apos;m Asad Hamid, a Shopify, WordPress and Webflow developer based in Lahore. I build
              stores and sites for brands, and I&apos;m the build partner behind agencies that need
              development done under their own name.
            </p>
            <p>{about.primary}</p>
          </>
        }
        actions={
          <a
            className="text-link"
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Asad Hamid on LinkedIn
          </a>
        }
        aside={
          <div className="about-portrait">
            <Image
              src={identity.portrait}
              alt="Portrait of Asad Hamid"
              width={560}
              height={700}
              sizes="(max-width: 920px) 70vw, 22rem"
            />
          </div>
        }
      />

      <PageSection number="01" title="A small studio, on purpose" tone="deep">
        <p>
          I work with one partner as a two-person studio. You talk to the person building your
          project, and when a job needs two pairs of hands, it gets them without a handoff to a
          team you&apos;ve never met.
        </p>
        <p>
          So when this site says &ldquo;I&rdquo;, it means the person you&apos;ll work with. When it
          says &ldquo;we&rdquo;, it means the work the two of us have shipped together.
        </p>
      </PageSection>

      <PageSection number="02" title="Between us">
        <dl className="stat-row">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p>
          Shopify and WordPress builds for brands, plus white-label work for agencies. Projects
          shown on this site are direct clients or shared with permission.
        </p>
      </PageSection>

      <PageSection number="03" title="Working across time zones" tone="ink">
        <p>
          Lahore is 9 to 10 hours ahead of US Eastern time. A day of progress is usually waiting
          when your team starts, and the end of my day overlaps with your morning for live calls.
        </p>
      </PageSection>

      <PageSection number="04" title="What I work on">
        <ul className="bullet-list">
          <li>
            <a href="/white-label-development">White-label development for agencies</a>
          </li>
          <li>
            <a href="/shopify-development">Shopify themes, apps and speed work</a>
          </li>
          <li>
            <a href="/wordpress-woocommerce-development">WordPress and WooCommerce</a>
          </li>
          <li>
            <a href="/shopify-configurator-development">Shopify configurators and pricing calculators</a>
          </li>
        </ul>
        <div className="page-hero__actions">
          <ContactButtons />
          <a className="text-link" href="/contact">
            Contact options
          </a>
        </div>
      </PageSection>
    </SubpageShell>
  );
}
