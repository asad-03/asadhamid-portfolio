import { About } from "@/components/about";
import { Agencies } from "@/components/agencies";
import { Contact } from "@/components/contact";
import { CustomCursor } from "@/components/custom-cursor";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { MotionProvider } from "@/components/motion/motion-provider";
import { LayoutReadiness } from "@/components/motion/layout-readiness";
import { PageLoader } from "@/components/motion/page-loader";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Specialism } from "@/components/specialism";
import { SiteHeader } from "@/components/site-header";
import { Testimonials } from "@/components/testimonials";
import { siteContent } from "@/lib/content";
import { homepageJsonLd } from "@/lib/site";

export default function HomePage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd()).replace(/</g, "\\u003c") }}
      />
      <LayoutReadiness />
      <PageLoader />
      <CustomCursor />
      <SiteHeader />
      <main>
        <Hero />
        <Marquee items={siteContent.technologies} className="credibility-marquee" speed={24} />
        <Projects />
        <Specialism />
        <Agencies />
        <Services />
        <Process />
        <Testimonials />
        <About />
      </main>
      <Contact />
    </MotionProvider>
  );
}
