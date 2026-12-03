import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceSectionNav } from "./service-section-nav";
import { HomeIcon, HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { industries } from "@/data/navigation-destinations";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { TechnologyLink } from "@/components/sections/engineering/technology-link";
import { technologies } from "@/data/technologies";
import type { ServiceProfile } from "@/types/service";
import { Band, EngagementBand, HealthcareBand, ServiceCard, ServiceFaq, ServiceHero, ServiceSchema, TrustBand, quotePath } from "./service-ui";

function ServiceOverview({ service }: { service: ServiceProfile }) {
  return <Band id="overview" label="Service overview" title={service.shortTitle + " in Practice"}>
    <div className="service-split"><div><p className="service-lead">{service.overview}</p><p className="service-caption">Applications to consider</p>
      <ul className="service-tags">{service.solutionTypes.map(name => <li key={name}>{name}</li>)}</ul></div>
      <aside className="service-note"><h3>Where teams need help</h3><ul className="service-rules">{service.businessChallenges.map(text => <li key={text}>{text}</li>)}</ul></aside>
    </div>
  </Band>;
}

function ServiceCapabilities({ service }: { service: ServiceProfile }) {
  return <Band id="capabilities" label="Scope & deliverables" title="What the Work Can Include" tone="service-tint">
    <div className="service-columns">{service.features.map(item => <article key={item.title}><span className="service-icon"><HomeIcon name={service.iconKey}/></span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
    <div className="service-split service-subsection"><div><h3>Capabilities to scope</h3><ul className="service-checks">{service.capabilities.map(text => <li key={text}><Check size={16} aria-hidden="true"/>{text}</li>)}</ul></div>
      <div className="service-note"><h3>Project deliverables</h3><p>Agree on the handover package during planning.</p><ul className="service-rules">{service.deliverables.map(text => <li key={text}>{text}</li>)}</ul></div></div>
  </Band>;
}

function ServiceProjects({ service }: { service: ServiceProfile }) {
  const matches = projects.filter(project => service.relatedProjectIds.includes(project.id));
  if (!matches.length) return null;
  return <Band id="projects" label="Selected work" title="Related Case Studies"><div className="service-grid">{matches.map(project =>
    <article key={project.id} className="service-card">{project.image && <Image {...project.image} alt={project.image.alt} sizes="360px"/>}
      {project.industry && <p>{project.industry}</p>}<h3>{project.title}</h3><p>{project.description}</p>
      <ul className="service-tags">{project.technologySlugs.map(slug => <li key={slug}>{technologies.find(t => t.slug === slug)?.title ?? slug}</li>)}</ul>
      <HomeLink href={routes.portfolio + "/" + project.slug}>Read case study</HomeLink></article>)}</div></Band>;
}

export function ServiceDetail({ service }: { service: ServiceProfile }) {
  const related = service.relatedServiceSlugs.flatMap(slug => services.filter(s => s.slug === slug && slug !== service.slug));
  return <div className="service-page">
    <ServiceSchema service={service}/><ServiceHero service={service}/>
    <ServiceSectionNav/>
    <ServiceOverview service={service}/><ServiceCapabilities service={service}/>
    <Band id="technologies" label="Tools & practices" title="Options for Your Project">
      <p className="service-lead">The final selection depends on your existing systems, team and delivery requirements.</p>
      <ul className="service-tags">{service.technologies.map(name => {
        const verified = technologies.find(t => t.title.toLowerCase() === name.toLowerCase());
        return <li key={name}>
          {verified?.logo && <Image {...verified.logo} alt="" sizes="24px" className="mr-2 inline size-6 object-contain"/>}
          <TechnologyLink name={verified?.title ?? name}/>{verified && <small> · {verified.category}</small>}
        </li>;
      })}</ul>
    </Band>
    <Band id="industries" label="Industry applications" title="Where This Service Can Help" tone="service-tint">
      <div className="service-industry-list">{service.industries.map(item => <article key={item.slug}><h3><Link href={routes.industries + "/" + item.slug}>{industries.find(([slug]) => slug === item.slug)?.[1]} <ArrowUpRight size={18} aria-hidden="true"/></Link></h3><p>{item.description}</p></article>)}</div>
    </Band>
    <HealthcareBand service={service}/>
    <Band id="process" label="Delivery process" title={"How We Approach " + service.shortTitle}><ol className="service-process">{service.developmentProcess.map(stage => <li key={stage}>{stage}</li>)}</ol></Band>
    <Band id="benefits" label="Business benefits" title="What the Work Is Designed to Improve" tone="service-tint">
      <ul className="service-outcomes">{service.benefits.map(text => <li key={text}><Check aria-hidden="true"/>{text}</li>)}</ul>
    </Band>
    <TrustBand service={service}/><ServiceProjects service={service}/><EngagementBand service={service}/><ServiceFaq items={service.faqs}/>
    <Band id="related" label="Explore further" title="Related Services" tone="service-tint"><div className="service-grid">{related.map(s => <ServiceCard key={s.slug} service={s} compact/>)}</div>
      <div className="service-consult"><div><h3>Planning a {service.shortTitle} project?</h3><p>Discuss your requirements and explore a suitable delivery approach.</p></div>
        <div className="service-actions"><HomeLink href={quotePath(service)} variant="primary">Request a Consultation</HomeLink><HomeLink href={routes.contact}>Contact Us</HomeLink></div></div>
    </Band>
  </div>;
}
