import { HomeLink } from "@/components/sections/home/home-ui";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { routes } from "@/constants";
import { healthcareSolutions } from "@/data/healthcare-solutions";
import { services } from "@/data/services";
import type { HealthcareSolution } from "@/types/healthcare";
import { Consultation, HealthcareHero, HealthcareProjects, HealthcareSchema, NetworkDiagram, solutionUrl } from "./healthcare-ui";

function Tags({items}: {items: readonly string[]}) {
  return <ul className="service-tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function SolutionDetail({solution: s}: {solution: HealthcareSolution}) {
  const related = healthcareSolutions.filter(other => other.slug !== s.slug && s.relatedSolutionSlugs.includes(other.slug));
  const relatedServices = services.filter(service => s.relatedServiceSlugs.includes(service.slug));
  return <div className="service-page care-page"><HealthcareSchema solution={s}/><HealthcareHero solution={s}/>
    <Band id="solution-overview" label={s.category} title={"Planning " + s.shortTitle}>
      <div className="service-split"><div><p className="service-lead">{s.overview}</p><p className="service-caption">Organizations to design for</p><Tags items={s.targetAudience}/></div>
        <aside className="service-note"><h3>Workflow challenges</h3><ul className="service-rules">{s.businessChallenges.map(c => <li key={c}>{c}</li>)}</ul></aside></div>
    </Band>
    <Band id="solution-modules" label="Features & modules" title="What the Solution Could Include" tone="service-tint">
      <Tags items={s.features}/><div className="care-modules">{s.modules.map(m => <article key={m.title}><h3>{m.title}</h3><ul>{m.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
    </Band>
    <Band id="solution-workflow" label="Conceptual workflow" title={s.shortTitle + " Step by Step"}>
      <ol className="service-process">{s.workflows.map(step => <li key={step}>{step}</li>)}</ol>
      <div className="service-split service-subsection"><div><h3>User roles</h3><Tags items={s.userRoles}/></div><div><h3>Application interfaces</h3><Tags items={s.interfaces}/></div></div>
      {s.slug === "hospital-management" && <NetworkDiagram name="Authorized encounter reference" groups={[["Care departments", ["OPD and IPD","Ward coordination","Clinical records"]],["Diagnostic services",["Laboratory orders","Radiology workflows"]],["Operational teams",["Pharmacy","Admissions and discharge","Billing"]]]}/>}
    </Band>
    <Band id="solution-integrations" label="Integration planning" title="Interfaces and Technology Options" tone="service-tint">
      <div className="service-split"><div><h3>Potential connections</h3><Tags items={s.integrations}/></div><div><h3>Architecture to evaluate</h3><Tags items={s.technologies}/></div></div>
      <p className="service-lead mt-6">Confirm interface availability, data ownership and access permissions with each system owner during discovery.</p>
    </Band>
    <Band id="solution-privacy" label={s.slug === "healthcare-ai" ? "Responsible AI" : "Responsible design"} title={"Privacy and Oversight for " + s.shortTitle} tone="service-dark">
      <div className="service-split"><p className="service-lead">{s.securityConsiderations}</p><div><h3 className="text-white">Intended operational benefits</h3><ul className="service-rules">{s.benefits.map(b => <li key={b}>{b}</li>)}</ul></div></div>
    </Band>
    <Band id="solution-delivery" label="Project delivery" title="From Discovery to Handover">
      <ol className="service-process">{s.developmentProcess.map(step => <li key={step}>{step}</li>)}</ol>
      <p className="service-caption">Potential deliverables</p><Tags items={s.deliverables}/>
    </Band>
    <HealthcareProjects solution={s}/><ServiceFaq items={s.faqs}/>
    <Band id="related-solutions" label="Explore further" title="Related Solutions and Services" tone="service-tint">
      <div className="service-split"><div><h3>Healthcare solutions</h3><ul>{related.map(other => <li key={other.slug}><HomeLink href={solutionUrl(other.slug)}>{other.title}</HomeLink></li>)}</ul></div>
        <div><h3>Development services</h3><ul>{relatedServices.map(service => <li key={service.slug}><HomeLink href={routes.services + "/" + service.slug}>{service.title}</HomeLink></li>)}</ul></div></div>
    </Band>
    <Consultation solution={s}/>
  </div>;
}
