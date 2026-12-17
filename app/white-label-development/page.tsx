import type { Metadata } from "next";
import { ContactButtons, CardGrid, Faq, PageSection, StepList } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { pageMetadata, serviceJsonLd, type Crumb } from "@/lib/site";

const path = "/white-label-development";
const title = "White-Label Shopify, WordPress & Webflow Development for Agencies";
const description =
  "Your agency keeps the client and the credit. I build Shopify, WordPress and Webflow sites under your brand, from Figma to launch. Projects from $1,500.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "White-label development", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

const handOffs = [
  {
    title: "Shopify builds and themes",
    body: "Custom themes, section systems, app integrations and speed work, built from your designs.",
    href: "/shopify-development",
  },
  {
    title: "WordPress and WooCommerce",
    body: "Custom themes with ACF, WooCommerce stores, and HubSpot or form integrations.",
    href: "/wordpress-woocommerce-development",
  },
  {
    title: "Webflow",
    body: "Responsive Webflow builds with clean CMS structure and interactions, from your Figma file.",
  },
  {
    title: "Configurators and pricing calculators",
    body: "Made-to-order products where the price depends on the options and has to hold through cart and checkout.",
    href: "/shopify-configurator-development",
  },
  {
    title: "Ongoing support and retainers",
    body: "Monthly capacity for fixes, new sections and the busy months when your pipeline outruns your team.",
  },
];

const steps = [
  {
    title: "Brief and Figma file",
    body: "You send the design, the scope and the deadline. I come back with questions and a fixed quote before anything starts.",
  },
  {
    title: "Access on your tools and accounts",
    body: "I work in your client's store or install, your repository and your project tool. Nothing runs through accounts of mine.",
  },
  {
    title: "Build, with updates in your channel",
    body: "Progress lands in your Slack, email or project tool, written so you can forward it to the client as your own.",
  },
  {
    title: "QA on every breakpoint",
    body: "Desktop, tablet and mobile checked against the design, plus forms, checkout and the edge cases the design doesn't show.",
  },
  {
    title: "Handoff your team can run",
    body: "Clean code and short notes on how things are set up, so your team or the client can maintain it after launch.",
  },
];

const proof = [
  {
    meta: "Shopify · Custom app",
    title: "Otto Tiles & Design",
    body: "Built as the agency's development partner: one Shopify app for trade applications, approval and tiered trade pricing across UK, US and Türkiye stores.",
    href: "/work/otto-tiles",
  },
  {
    meta: "WordPress · From Figma",
    title: "INCRELEX",
    body: "Built as the agency's development partner: patient and healthcare professional sites from Figma, through MLR review, with Salesforce registration.",
    href: "/work/increlex",
  },
  {
    meta: "Shopify · Configurators",
    title: "Eight pricing and configurator builds",
    body: "Sticker, print, engraving, awards and tile stores where the price depends on the customer's choices.",
    href: "/shopify-configurator-development",
  },
  {
    meta: "Shopify · WordPress",
    title: "All case studies",
    body: "Storefronts, WooCommerce builds and WordPress sites for brands and the agencies behind them.",
    href: "/work",
  },
];

const faq = [
  {
    question: "Will my client know you're involved?",
    answer:
      "No, unless you want them to. I work under your agency's name, in your tools and accounts, and I don't contact your client unless you ask me to.",
  },
  {
    question: "Do you sign an NDA?",
    answer: "Yes. Send yours over before the brief and I'll sign it.",
  },
  {
    question: "Can you work in our project tools?",
    answer:
      "Yes. I work in whatever your team already uses, whether that's Slack, Asana, ClickUp, Jira, Basecamp or plain email.",
  },
  {
    question: "What do you need to start?",
    answer:
      "The design file (Figma is ideal), the scope, the deadline and access to the store, site or repository. For a fixed quote, the design and scope are enough.",
  },
  {
    question: "How do you handle revisions and bugs after launch?",
    answer:
      "Anything that doesn't match the agreed design or scope gets fixed at no extra cost. New requests after launch are quoted separately or covered by a monthly retainer.",
  },
  {
    question: "What does a project usually cost?",
    answer:
      "Projects start from $1,500. The final price depends on the number of templates, custom functionality and integrations. You get a fixed quote before work starts.",
  },
];

export default function WhiteLabelDevelopmentPage() {
  return (
    <SubpageShell
      jsonLd={serviceJsonLd({
        path,
        name: "White-label Shopify, WordPress and Webflow development",
        description,
        serviceType: "White-label web development",
        crumbs,
      })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="White-label development for agencies"
        title="You keep the client. I build the site."
        lead={
          <p>
            White-label development means I build under your agency’s name. Your client sees your
            team, your process and your launch. I handle the Shopify, WordPress or Webflow build
            behind it, from Figma file to handoff.
          </p>
        }
        actions={
          <>
            <ContactButtons message="Hi Asad, I run an agency and want to discuss a white-label build." />
            <a className="text-link" href="/work">
              See the work
            </a>
          </>
        }
      />

      <PageSection number="01" title="Who this is for">
        <p>
          Design and marketing agencies that sell websites but don’t have developers in-house, or
          have more work this month than their team can take on. Agencies usually bring me in for
          one of three reasons:
        </p>
        <ul className="bullet-list">
          <li>
            <strong>No development team.</strong> You design and sell the site, and need someone
            reliable to build it.
          </li>
          <li>
            <strong>Overflow.</strong> Your developers are booked, and you’d rather not turn work
            away or hire ahead of demand.
          </li>
          <li>
            <strong>A specialist build.</strong> A custom app, a product configurator or pricing
            logic that’s outside what your team usually does.
          </li>
        </ul>
      </PageSection>

      <PageSection number="02" title="What you can hand off" tone="deep">
        <CardGrid items={handOffs} />
      </PageSection>

      <PageSection number="03" title="How it works">
        <StepList steps={steps} />
      </PageSection>

      <PageSection number="04" title="What stays invisible" tone="ink">
        <ul className="bullet-list">
          <li>An NDA if you want one, signed before the brief.</li>
          <li>Work happens in your accounts, your Slack and your email.</li>
          <li>
            No developer credit in the footer or the code. A project only appears in my portfolio
            if you agree to it.
          </li>
          <li>No contact with your client unless you ask for it.</li>
        </ul>
      </PageSection>

      <PageSection number="05" title="Proof">
        <CardGrid items={proof} />
        <p className="note-line">
          Projects shown here are direct clients or shared with permission. Other agency work stays
          private.
        </p>
      </PageSection>

      <PageSection number="06" title="Hours and communication" tone="deep">
        <p>
          I work from Lahore, which is 9 to 10 hours ahead of US Eastern time. A day of progress is
          usually waiting when your team starts, and the end of my day overlaps with your morning
          for live calls.
        </p>
        <p>
          Updates arrive in your channel in plain language: what’s done, what’s next and anything I
          need from you.
        </p>
      </PageSection>

      <PageSection number="07" title="Ways to work together">
        <div className="price-callout">
          <strong>From $1,500</strong>
          <span>per project, with a fixed quote before work starts</span>
        </div>
        <CardGrid
          items={[
            {
              title: "Per project",
              body: "A fixed quote for a defined build: a new store, a site or a custom feature.",
            },
            {
              title: "Monthly retainer",
              body: "A set amount of development each month for ongoing client work and support.",
            },
            {
              title: "Overflow capacity",
              body: "Extra hands for the months your team is fully booked, without hiring ahead of the work.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="08" title="Questions agencies ask" tone="deep">
        <Faq items={faq} />
      </PageSection>

      <PageSection number="09" title="Send a brief">
        <p>
          Send the Figma file and a few lines on scope and timing. You’ll get questions or a fixed
          quote back, usually before your next working day starts.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, I'd like to send you a brief for a white-label build." />
        </div>
      </PageSection>
    </SubpageShell>
  );
}
