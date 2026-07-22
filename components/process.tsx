import { siteContent } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function Process() {
  return (
    <section className="process section">
      <div className="container">
        <Reveal className="process__intro">
          <span className="section-kicker">The working rhythm</span>
          <h2>Clear enough for the team.<br />Detailed enough for the build.</h2>
        </Reveal>

        <div className="process__steps">
          {siteContent.process.map((step, index) => (
            <Reveal className="process-step" delay={index * 0.06} key={step.number}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
