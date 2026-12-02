import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Network } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeIcon, HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
import { technologies } from "@/data/technologies";
import type { HealthcareSolution } from "@/types/healthcare";

export const solutionUrl = (slug: string) => routes.products + "/" + slug;
export const consultationUrl = (s?: HealthcareSolution) => routes.quote + (s ? "?solution=" + s.slug : "?industry=healthcare");

export function Preview({ src, alt, caption, eager = false }: { src: string; alt: string; caption: string; eager?: boolean }) {
  return <figure className="care-preview"><Image src={src} width={520} height={306} alt={alt} loading={eager ? "eager" : "lazy"} sizes="(min-width: 992px) 500px, 92vw"/>
    <figcaption><strong>{caption}</strong><span>Illustrative Software Concept</span></figcaption></figure>;
}

export function HealthcareHero({ solution }: { solution?: HealthcareSolution }) {
  return <section className="care-hero"><Container>
    <Breadcrumb current={solution?.title ?? "Healthcare Technology"} parent={solution && {label: "Healthcare Technology", href: routes.healthcare}}/>
    <div className="care-hero-grid"><div><p className="service-label">{solution?.solutionStatus ?? "Digital Healthcare Innovation"}</p>
      <h1>{solution?.headline ?? <>Building Technology for a <em>Healthier, Connected World.</em></>}</h1>
      <p className="service-lead">{solution?.heroDescription ?? `${site.name} develops digital healthcare solutions designed to connect patients, doctors, hospitals, pharmacies and healthcare organizations through modern software platforms.`}</p>
      {!solution && <p className="mt-3 max-w-prose text-muted-foreground">From telemedicine and patient applications to hospital management and healthcare automation, we help organizations explore technology that supports accessible, efficient and connected care.</p>}
      <div className="service-actions"><HomeLink href={consultationUrl(solution)} variant="primary">{solution ? "Discuss This Solution" : "Build Your Healthcare Solution"}</HomeLink>
        <HomeLink href={solution ? "#solution-overview" : "#healthcare-solutions"} variant="outline">{solution ? "Explore the Workflow" : "Explore Healthcare Solutions"}</HomeLink></div>
    </div><Preview src={solution?.heroImage ?? "/images/healthcare/healthcare-hero.svg"} alt={solution?.heroImageAlt ?? "A clinician consultation workspace and patient mobile interface share a visit pathway"} caption={solution?.shortTitle ?? "Connected care workspace"} eager/></div>
    {!solution && <ul className="service-indicators">{["Patient-Centered Design", "Connected Healthcare Systems", "Privacy-Conscious Development", "Scalable Software Architecture"].map(item => <li key={item}><Check aria-hidden="true" size={16}/>{item}</li>)}</ul>}
  </Container></section>;
}

export function SolutionCard({ solution }: { solution: HealthcareSolution }) {
  return <article className={"care-card" + (solution.isFeatured ? " care-featured" : "")}>
    <Preview src={solution.heroImage} alt={solution.heroImageAlt} caption={solution.shortTitle}/>
    <div><p className="care-kicker"><HomeIcon name={solution.iconKey} size={18}/>{solution.solutionStatus}</p>
      <h3>{solution.title}</h3><p>{solution.shortDescription}</p><ul>{solution.features.slice(0,3).map(f => <li key={f}>{f}</li>)}</ul>
      <Link className="care-link" href={solutionUrl(solution.slug)} aria-label={"Explore " + solution.title}>Explore Solution <ArrowRight aria-hidden="true" size={16}/></Link></div>
  </article>;
}

export function NetworkDiagram({ name, groups }: { name: string; groups: readonly (readonly [string, readonly string[]])[] }) {
  return <figure className="care-network"><figcaption><Network aria-hidden="true"/><strong>{name}</strong><span>Conceptual connections</span></figcaption>
    <ul>{groups.map(([group, items]) => <li key={group}><strong>{group}</strong><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></li>)}</ul></figure>;
}

export function Consultation({ solution }: { solution?: HealthcareSolution }) {
  return <section className="care-consult"><Container><div className="service-consult"><div><h2>{solution ? "Discuss " + solution.shortTitle : "Let’s Build the Future of Healthcare Together."}</h2><p>Discuss your healthcare software requirements and a development approach tailored to your organization.</p></div>
    <div className="service-actions"><HomeLink href={consultationUrl(solution)} variant="primary">Request Healthcare Consultation</HomeLink><HomeLink href={routes.contact}>Contact Our Team</HomeLink></div></div></Container></section>;
}

export function HealthcareProjects({ solution }: { solution?: HealthcareSolution }) {
  const verified = projects.filter(p => solution ? solution.relatedProjectIds.includes(p.id) : p.category === "Healthcare");
  if (!verified.length) return null;
  return <section className="service-band"><Container><h2>Healthcare case studies</h2><div className="service-grid">{verified.map(p => <article className="service-card" key={p.id}>
    {p.image && <Image {...p.image} alt={p.image.alt} sizes="360px"/>}<p>{p.category}</p><h3>{p.title}</h3><p>{p.description}</p>
    <ul>{[...(p.modules ?? []), ...p.technologySlugs.map(s => technologies.find(t => t.slug === s)?.title ?? s)].map(item => <li key={item}>{item}</li>)}</ul>
    <HomeLink href={routes.portfolio + "/" + p.slug}>Read case study</HomeLink></article>)}</div></Container></section>;
}

export function HealthcareSchema({ solution }: { solution?: HealthcareSolution }) {
  const url = (path: string) => site.url ? new URL(path, site.url).href : path;
  const crumbs = [{name: "Home", path: "/"}, {name: "Healthcare Technology", path: "/healthcare/"}];
  if (solution) crumbs.push({ name: solution.title, path: solutionUrl(solution.slug) + "/" });
  const graph = [
    { "@type": "BreadcrumbList", itemListElement: crumbs.map((c,i) => ({ "@type": "ListItem", position: i+1, name:c.name, item:url(c.path) })) },
    { "@type": "Service", name: solution?.seoTitle ?? "Healthcare software development", description: solution?.seoDescription ?? "Custom software development for healthcare workflows.", url: url(crumbs[crumbs.length-1].path), provider: { "@type": "Organization", name: site.name, "@id": site.url && site.url.href + "#organization" } },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
