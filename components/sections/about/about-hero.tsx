import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { company } from "@/data/company";

function ArchitectureVisual() {
  return (
    <figure className="architecture-visual">
      <svg viewBox="0 0 460 294" role="img" aria-label="Exploded diagram of application, integration and infrastructure layers">
        <defs>
          <linearGradient id="plate" x2="1" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="var(--brand-orange)" /><stop offset="1" stopColor="var(--brand-red)" />
          </linearGradient>
          <pattern id="blueprint" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke="white" strokeOpacity=".08" fill="none" />
          </pattern>
        </defs>
        <rect width="460" height="294" fill="url(#blueprint)" />
        <g fill="none" stroke="var(--brand-on-dark-muted)" strokeOpacity=".5" strokeDasharray="4 5">
          <path d="M74 110v88m145-153v94m145-29v88m-145-23v90"/>
        </g>
        {[90, 46, 0].map((y, i) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="m74 109 145-65 145 65v11l-145 65-145-65z" fill="var(--brand-navy-deep)" stroke="var(--brand-highlight)" strokeOpacity=".65"/>
            <path d="m74 109 145-65 145 65-145 65z" fill={i === 2 ? "url(#plate)" : "var(--brand-navy-raised)"} stroke="var(--brand-highlight)" />
            <g transform="matrix(1 .45 -1 .45 219 57)" fill="none" stroke="white" strokeOpacity=".75">
              {i === 2 ? <>
                <rect width="114" height="114" rx="5"/><path d="M0 20h114M15 35h26v64H15zm40 0h43v22H55zm0 35h43m-43 11h32m-32 11h38"/>
              </> : <path d="M5 32h55v40h46M5 56h30v42h38M83 4v31h27"/>}
            </g>
          </g>
        ))}
        <g fill="var(--brand-highlight)"><circle cx="74" cy="109" r="3"/><circle cx="364" cy="155" r="3"/><circle cx="219" cy="265" r="3"/></g>
      </svg>
      <figcaption>Application architecture <span>Concept illustration</span></figcaption>
    </figure>
  );
}

export function AboutHero() {
  return (
    <section id="about-hero" className="about-hero" aria-labelledby="about-title">
      <Container>
        <Breadcrumb current="About Us" />
        <div className="about-hero-grid">
          <div>
            <p className="about-label">Get to know {company.name}</p>
            <h1 id="about-title">Driven by Innovation.<br/>Built on Technology.<br/><span>Focused on Your Success.</span></h1>
            <p className="about-intro">We bring technology, creativity and business expertise together to build meaningful digital solutions that transform healthcare, empower businesses and create better digital experiences.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <HomeLink href={routes.quote} variant="primary">Work With Us</HomeLink>
              <HomeLink href={routes.services} variant="outline">Explore Our Services</HomeLink>
            </div>
          </div>
          <ArchitectureVisual />
        </div>
      </Container>
    </section>
  );
}
