import type { Metadata } from "next";
import { CardGrid, ContactButtons, Faq, PageSection, StepList } from "@/components/subpage/blocks";
import { PageHero } from "@/components/subpage/page-hero";
import { SubpageShell } from "@/components/subpage/subpage-shell";
import { siteContent } from "@/lib/content";
import { pageMetadata, serviceJsonLd, type Crumb } from "@/lib/site";

const path = "/shopify-configurator-development";
const title = "Custom Shopify Product Configurators & Pricing Calculators";
const description =
  "When a pricing app can't handle your options, I build custom Shopify configurators with pricing that holds through cart and checkout.";

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Shopify configurators", path },
];

export const metadata: Metadata = pageMetadata({ path, title, description });

const caseStudyLinks: Record<string, string> = {
  "Otto Tiles & Design": "/work/otto-tiles",
};

const steps = [
  {
    title: "Map the pricing rules",
    body: "Every option, size, quantity break and exception, written down and agreed before any code. This is where most configurator projects go wrong.",
  },
  {
    title: "Build the option logic",
    body: "Option sets, dependencies between choices and the live price, built into your theme rather than bolted on.",
  },
  {
    title: "Carry the price through",
    body: "The price the customer sees is the price in the cart and at checkout, including discounts and trade pricing.",
  },
  {
    title: "Test it on a phone",
    body: "Long option lists, small screens and slow connections, checked before launch, not after the first complaint.",
  },
  {
    title: "Hand it over",
    body: "Notes on where the rules live and how to change a price, so your team can update it without a developer.",
  },
];

const faq = [
  {
    question: "Should I use a Shopify app or a custom build?",
    answer:
      "Start with an app if it handles your options and pricing correctly in cart and checkout. A custom build makes sense when the app gets the price wrong, breaks on mobile, can't handle trade or regional pricing, or needs workarounds your team has to maintain by hand.",
  },
  {
    question: "Can you work with the calculator or app we already have?",
    answer:
      "Often, yes. On Otto Tiles, the custom app worked alongside the existing tile calculator and recalculated the trade discount whenever the price changed.",
  },
  {
    question: "Will the price be right at checkout?",
    answer:
      "That's the main point of the build. The calculated price and any discounts are carried into the cart and applied at checkout, not only shown on the product page.",
  },
  {
    question: "Can agencies hand these builds off?",
    answer:
      "Yes. Configurator builds are one of the most common specialist jobs agencies pass to me, and they're delivered white-label like any other project.",
  },
  {
    question: "What does a configurator build cost?",
    answer:
      "Projects start from $1,500. The price depends on how many options and rules there are, and whether trade, regional or quantity pricing is involved. You get a fixed quote before work starts.",
  },
];

export default function ConfiguratorDevelopmentPage() {
  const builds = siteContent.specialism.items.map((item) => ({
    title: item.name,
    body: item.description,
    href: caseStudyLinks[item.name],
    meta: caseStudyLinks[item.name] ? "Case study" : undefined,
  }));

  return (
    <SubpageShell
      jsonLd={serviceJsonLd({
        path,
        name: "Custom Shopify product configurators and pricing calculators",
        description,
        serviceType: "Shopify product configurator development",
        crumbs,
      })}
    >
      <PageHero
        crumbs={crumbs}
        kicker="Shopify configurators and pricing calculators"
        title="When the price depends on the choices."
        lead={
          <>
            <p>
              Made-to-order products don’t have a price until the customer has made five or six
              decisions. Size, material, finish, quantity: each one moves the number, and the maths
              has to hold up on a phone, in the cart and at checkout.
            </p>
            <p>
              When a pricing app can’t do that, I build the configurator into your Shopify store.
            </p>
          </>
        }
        actions={
          <ContactButtons message="Hi Asad, I need help with a Shopify configurator or pricing calculator." />
        }
      />

      <PageSection number="01" title="Who it's for">
        <p>Stores that sell products built to order, where the price is calculated, not listed:</p>
        <ul className="bullet-list">
          <li>Print, stickers and labels</li>
          <li>Signage and display</li>
          <li>Tiles and building materials</li>
          <li>Awards, trophies and engraving</li>
          <li>Any made-to-order product with options that change the price</li>
        </ul>
      </PageSection>

      <PageSection number="02" title="Signs you've outgrown your pricing app" tone="deep">
        <ul className="bullet-list">
          <li>The price on the product page isn’t the price in the cart.</li>
          <li>Option layouts break or become unusable on mobile.</li>
          <li>You need trade, wholesale or regional pricing the app can’t handle.</li>
          <li>Quantity breaks only half work, or need manual fixes.</li>
          <li>Your team corrects orders by hand after checkout.</li>
        </ul>
      </PageSection>

      <PageSection number="03" title="What I build">
        <CardGrid
          items={[
            {
              title: "Pricing logic",
              body: "Per-option prices, area and size calculations, quantity breaks and setup fees.",
            },
            {
              title: "Option sets",
              body: "Choices that depend on each other, so customers only see options that make sense.",
            },
            {
              title: "Live price",
              body: "The total updates as the customer chooses, with no surprises later.",
            },
            {
              title: "Cart and checkout",
              body: "The calculated price and discounts carried through to the order.",
            },
            {
              title: "Trade and regional pricing",
              body: "Approved trade accounts, tiers and separate rules for each store or region.",
            },
            {
              title: "Mobile layouts",
              body: "Long option lists that still work on a small screen.",
            },
          ]}
        />
      </PageSection>

      <PageSection number="04" title="Eight builds, same problem" tone="ink">
        <p>{siteContent.specialism.footnote}</p>
        <CardGrid items={builds} />
      </PageSection>

      <PageSection number="05" title="How a project runs">
        <StepList steps={steps} />
        <p>
          Agencies can hand these builds off too. See{" "}
          <a href="/white-label-development">how white-label development works</a>, or browse{" "}
          <a href="/work">all case studies</a>.
        </p>
      </PageSection>

      <PageSection number="06" title="Questions" tone="deep">
        <Faq items={faq} />
      </PageSection>

      <PageSection number="07" title="Tell me about your product">
        <p>
          Send a link to the product and a short list of the options and pricing rules. I’ll tell
          you whether an app can handle it or whether it needs a custom build, and what that would
          cost.
        </p>
        <div className="page-hero__actions">
          <ContactButtons message="Hi Asad, here's the product I need a configurator for:" />
        </div>
      </PageSection>
    </SubpageShell>
  );
}
