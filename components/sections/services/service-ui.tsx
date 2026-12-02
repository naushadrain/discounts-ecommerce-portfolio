import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, Plus } from "lucide-react";
import { Accordion } from "@base-ui/react/accordion";
import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeIcon, HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { site } from "@/config/site";
import { engagementModels, principles } from "@/data/homepage";
import type { ServiceProfile } from "@/types/service";

export const servicePath = (service: ServiceProfile) => routes.services + "/" + service.slug;
export const quotePath = (service?: ServiceProfile) => service ? routes.quote + "?service=" + service.slug : routes.quote;

export function Band({ id, label, title, children, tone = "" }: {
  id: string; label: string; title: string; children: ReactNode; tone?: string;
}) {
  return <section id={id} aria-labelledby={id + "-title"} className={"service-band " + tone}>
    <Container><header className="service-heading"><p className="service-label">{label}</p><h2 id={id + "-title"}>{title}</h2></header>{children}</Container>
  </section>;
}

export function ServiceHero({ service }: { service?: ServiceProfile }) {
  const image = service?.heroImage ?? "/images/services/services.svg";
  return <section className="service-hero">
    <Container>
      <Breadcrumb current={service?.title ?? "Services"} parent={service && { label: "Services", href: routes.services }}/>
      <div className="service-hero-grid">
        <div><p className="service-label">{service?.eyebrow ?? "Our technology expertise"}</p>
          <h1>{service?.headline ?? <>Technology That Moves Your <em>Business Forward.</em></>}</h1>
          <p className="service-lead">{service?.heroDescription ?? `From concept to deployment, ${site.name} designs and develops digital solutions that help organizations simplify operations, improve user experiences and adapt to evolving business requirements.`}</p>
          <div className="service-actions"><HomeLink href={quotePath(service)} variant="primary">Discuss Your Project</HomeLink>
            <HomeLink href={service ? "#overview" : "#our-services"} variant="outline">{service ? "Explore Service Overview" : "Explore Our Services"}</HomeLink></div>
        </div>
        <figure className="service-visual"><Image src={image} alt={service?.heroImageAlt ?? "Web and mobile applications connected to cloud infrastructure and business systems"} width={520} height={306} loading="eager" sizes="(min-width: 992px) 490px, 92vw"/>
          <figcaption><span>{service?.shortTitle ?? "Connected digital systems"}</span><span>Concept illustration</span></figcaption>
        </figure>
      </div>
      <ul className="service-indicators">{(service?.features.map(f => f.title) ?? ["End-to-End Development", "Healthcare Technology Focus", "Scalable Digital Solutions"]).map(item => <li key={item}><Check aria-hidden="true" size={16}/>{item}</li>)}</ul>
    </Container>
  </section>;
}

export function ServiceCard({ service, compact = false }: { service: ServiceProfile; compact?: boolean }) {
  return <article className={"service-card" + (service.isFeatured && !compact ? " service-featured" : "")}>
    <div className="service-card-top"><span className="service-icon"><HomeIcon name={service.iconKey}/></span><span>{service.category}</span></div>
    <h3>{service.title}</h3><p>{service.shortDescription}</p>
    {!compact && <ul>{service.capabilities.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>}
    <Link href={servicePath(service)} aria-label={"Explore " + service.title}>Explore Service <ArrowRight aria-hidden="true" size={16}/></Link>
  </article>;
}

export function ServiceFaq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return <Band id="faqs" label="Questions & answers" title="Frequently Asked Questions">
    <Accordion.Root className="service-faq">{items.map(({ question, answer }) => (
      <Accordion.Item key={question} value={question}><Accordion.Header><Accordion.Trigger className="group">
        {question}<Plus size={18} aria-hidden="true" className="shrink-0 group-aria-expanded:rotate-45"/>
      </Accordion.Trigger></Accordion.Header><Accordion.Panel keepMounted><p>{answer}</p></Accordion.Panel></Accordion.Item>
    ))}</Accordion.Root>
  </Band>;
}

export function HealthcareBand({ service }: { service?: ServiceProfile }) {
  return <Band id="healthcare-applications" label="Healthcare technology" title={service?.healthcareHeading ?? "Connecting Care Teams, Patients and Operations"} tone="service-dark">
    <div className="service-split"><div><p className="service-lead">{service ? "Potential applications to scope with care teams and system owners." : "Plan the whole care journey, from booking and virtual consultations to pharmacy fulfillment and clinical administration."}</p>
      <HomeLink href={routes.healthcare} variant="dark">Explore Healthcare Solutions</HomeLink></div>
      <ul className="service-rules">{(service?.healthcareApplications ?? ["Telemedicine and patient portals", "Hospital and laboratory management", "Pharmacy ordering and inventory", "Mobile applications for care teams"]).map(item => <li key={item}>{item}</li>)}</ul></div>
  </Band>;
}

export function TrustBand({ service }: { service?: ServiceProfile }) {
  const items = [...principles, { title: "End-to-End Development", description: "Link discovery, delivery and handover in a single project plan." }, { title: "Flexible Engagement", description: "Agree on responsibilities and review points to suit the work." }];
  return <Band id="our-approach" label={"Why " + site.name} title={service ? "A Partnership Built Around " + service.shortTitle : "From Business Requirements to Long-Term Support"}>
    <div className="service-trust">{items.map(({ title, description }) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>
    <HomeLink href={routes.about + "#why-choose-us"}>About our approach</HomeLink>
  </Band>;
}

export function EngagementBand({ service }: { service?: ServiceProfile }) {
  const supportDescriptions: Record<string, string> = {
    "Scheduled maintenance": "Set aside review windows for updates and backup verification.",
    "Project-based support": "Agree on a defined fix, upgrade or migration.",
    "Ongoing technical support": "Define ownership, coverage and escalation for recurring needs.",
    "Dedicated support arrangements": "Plan continuity for a sustained maintenance workload.",
  };
  return <Band id="engagement" label="Working together" title="Choose an Engagement Model">
    <dl className="service-models">{(service?.engagementModels ?? engagementModels.map(m => m.title)).map(model =>
      <div key={model}><dt>{model}</dt><dd>{engagementModels.find(m => m.title === model)?.description ?? supportDescriptions[model]}</dd></div>)}</dl>
    <HomeLink href={quotePath(service)}>Discuss project scope <ArrowUpRight size={16} aria-hidden="true"/></HomeLink>
  </Band>;
}

export function ServiceSchema({ service }: { service?: ServiceProfile }) {
  const origin = site.url?.href;
  const url = (path: string) => site.url ? new URL(path, site.url).href : path;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }];
  if (service) crumbs.push({ name: service.title, path: servicePath(service) + "/" });
  const graph = [
    { "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: url(c.path) })) },
    ...(service ? [{ "@type": "Service", name: service.title, description: service.overview, url: url(servicePath(service) + "/"), provider: { "@type": "Organization", name: site.name, "@id": origin && origin + "#organization" } }] : []),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}/>;
}
