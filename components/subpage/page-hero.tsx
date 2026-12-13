import type { ReactNode } from "react";
import type { Crumb } from "@/lib/site";

export function PageHero({
  crumbs,
  kicker,
  title,
  lead,
  actions,
  aside,
}: {
  crumbs: readonly Crumb[];
  kicker: string;
  title: string;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            {crumbs.map((crumb, index) => (
              <li key={crumb.path}>
                {index < crumbs.length - 1 ? (
                  <a href={crumb.path}>{crumb.name}</a>
                ) : (
                  <span aria-current="page">{crumb.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={aside ? "page-hero__grid page-hero__grid--aside" : "page-hero__grid"}>
          <div>
            <span className="section-kicker">{kicker}</span>
            <h1 className="page-hero__title">{title}</h1>
            <div className="page-hero__lead">{lead}</div>
            {actions ? <div className="page-hero__actions">{actions}</div> : null}
          </div>
          {aside ? <div className="page-hero__aside">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
