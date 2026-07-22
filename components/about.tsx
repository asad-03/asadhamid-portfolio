import { siteContent } from "@/lib/content";
import { Marquee } from "@/components/marquee";
import { MediaFallback } from "@/components/media-fallback";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="about section section--blue">
      <div className="container">
        <div className="about__grid">
          <div className="about__content">
            <Reveal className="about__statement">
              <span className="section-kicker">About me</span>
              <h2>{siteContent.about.statement}</h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="about__body">{siteContent.about.body}</p>
            </Reveal>
          </div>

          <div className="about__visuals">
            <Reveal className="about__media">
              <MediaFallback
                src={siteContent.identity.aboutImage}
                fallbackSrc="/placeholders/portrait.svg"
                alt="Ahmad Anwer working on a web development project"
                sizes="(max-width: 820px) 92vw, 42vw"
              />
              <span className="about__media-note">Direct collaboration / No handoffs</span>
            </Reveal>
            <div className="about__stats">
              {siteContent.stats.map((stat, index) => (
                <Reveal className="about__stat" delay={index * 0.05} key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Marquee items={siteContent.technologies} className="about__marquee" speed={36} reverse />
    </section>
  );
}
