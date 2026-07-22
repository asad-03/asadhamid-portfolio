import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { CustomCursor } from "@/components/custom-cursor";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { SiteHeader } from "@/components/site-header";
import { Testimonials } from "@/components/testimonials";
import { siteContent } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <SiteHeader />
      <main>
        <Hero />
        <Marquee items={siteContent.technologies} className="credibility-marquee" speed={24} />
        <Projects />
        <Services />
        <Process />
        <Testimonials />
        <About />
      </main>
      <Contact />
    </>
  );
}
