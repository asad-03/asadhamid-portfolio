import { siteContent } from "@/lib/content";
import { ArrowUpRightIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export function Services() {
  return (
    <section id="services" className="services section section--ink">
      <div className="container">
        <Reveal className="section-heading section-heading--split section-heading--light">
          <div>
            <span className="section-kicker">What I build</span>
            <h2>Platform expertise without platform-shaped thinking.</h2>
          </div>
          <p>
            The right implementation should fit the business, the internal team, and the customer—not merely the theme or plugin that came first.
          </p>
        </Reveal>

        <div className="services__list">
          {siteContent.services.map((service, index) => (
            <Reveal className="service" delay={index * 0.06} key={service.number}>
              <span className="service__number">{service.number}</span>
              <div className="service__body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </div>
              <ArrowUpRightIcon className="service__icon" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
