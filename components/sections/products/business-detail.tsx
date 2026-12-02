import Image from "next/image";
import { Tabs } from "@base-ui/react/tabs";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { HomeLink } from "@/components/sections/home/home-ui";
import { products } from "@/data/products";
import type { BusinessSolution } from "@/types/enterprise";
import { EnterpriseHero, ProductCard, RelatedLinks, Tags, quoteFor } from "./catalog-ui";

function ModuleExplorer({ solution }: {solution: BusinessSolution}) {
  return <Band id="modules" label="Module explorer" title={"Inside " + solution.shortTitle} tone="service-tint">
    <Tabs.Root defaultValue={solution.modules[0].title}>
      <Tabs.List className="module-selector" aria-label={solution.shortTitle + " modules"}>
        {solution.modules.map(m => <Tabs.Tab key={m.title} value={m.title}>{m.title}</Tabs.Tab>)}
      </Tabs.List>
      {solution.modules.map(m => <Tabs.Panel keepMounted key={m.title} value={m.title} className="module-panel">
        <div><h3>{m.title}</h3><p className="service-lead">{m.description}</p><ul className="enterprise-points">{m.items.map(item => <li key={item}>{item}</li>)}</ul></div>
        <figure className="module-preview"><figcaption><strong>{m.title} workspace</strong><span>Illustrative Software Concept</span></figcaption>
          <table><caption className="sr-only">{m.title} sample configuration</caption><thead><tr><th scope="col">Record or task</th><th scope="col">Sample state</th></tr></thead>
            <tbody>{m.items.slice(0,4).map((item,i) => <tr key={item}><th scope="row">{item}</th><td>{["Assigned","Awaiting review","Recorded","Reviewed"][i]}</td></tr>)}</tbody>
          </table></figure>
      </Tabs.Panel>)}
    </Tabs.Root>
  </Band>;
}

export function BusinessDetail({ solution: p }: {solution:BusinessSolution}) {
  const related = products.filter(other => other.slug !== p.slug && p.relatedProductSlugs.includes(other.slug));
  return <div className="service-page enterprise-page"><EnterpriseHero kind="products" entry={p}/>
    <Band id="overview" label={p.category} title={"Planning " + p.shortTitle}>
      <div className="service-split"><div><p className="service-lead">{p.overview}</p><p className="service-caption">Target organizations</p><Tags items={p.targetAudience}/></div>
        <aside className="service-note"><h3>Business challenges</h3><ul className="service-rules">{p.businessChallenges.map(c=><li key={c}>{c}</li>)}</ul></aside></div>
    </Band>
    <ModuleExplorer solution={p}/>
    <Band id="workflow" label="Business workflow" title={p.shortTitle + " Step by Step"}>
      <ol className="service-process">{p.workflows.map(s=><li key={s}>{s}</li>)}</ol>
      <div className="service-split service-subsection"><div><h3>Supported roles</h3><Tags items={p.userRoles}/></div><div><h3>Intended benefits</h3><ul className="enterprise-points">{p.benefits.map(s=><li key={s}>{s}</li>)}</ul></div></div>
    </Band>
    {p.gallery.length>0 && <Band id="gallery" label="Interfaces" title="Additional Interface Concepts"><div className="service-grid">{p.gallery.map(img=><figure key={img.src}><Image {...img} alt={img.alt} width={520} height={302}/><figcaption>Illustrative Software Concept</figcaption></figure>)}</div></Band>}
    <Band id="architecture" label="Deployment & customization" title="Define the System Boundaries" tone="service-dark">
      <p className="service-lead">Assess the deployment options with the project owner before agreeing on hosting, maintenance and support responsibilities.</p>
      <dl className="enterprise-spec">{[["Deployment options",p.deploymentOptions],["Integrations",p.integrations],["Technology options",p.technologies],["Configuration",p.customizationOptions]] .map(([title,items]) => <div key={String(title)}><dt>{title}</dt><dd>{Array.isArray(items) ? items.join(" · ") : items}</dd></div>)}</dl>
      <h3 className="mt-6 text-white">Security and data management</h3><p className="service-lead">{p.securityConsiderations} Agree on authentication, audit logging, secure API communication, retention, backup recovery and access testing during planning.</p>
    </Band>
    <Band id="delivery" label="Development approach" title="Scope the First Release">
      <ol className="service-process">{p.deliverables.map((outcome,i)=><li key={outcome}>{["Discovery","Design review","Pilot and handover"][i]}<p>{outcome}</p></li>)}</ol>
    </Band>
    <ServiceFaq items={p.faqs}/>
    <Band id="related" label="Explore further" title="Related Software and Services" tone="service-tint">
      <div className="service-grid">{related.map(other=><ProductCard key={other.slug} product={other}/>)}</div>
      <RelatedLinks industrySlugs={p.relatedIndustrySlugs} serviceSlugs={p.relatedServiceSlugs}/>
      <div className="service-consult"><h3>Discuss your {p.shortTitle} requirements</h3><HomeLink href={quoteFor(undefined,p.slug)} variant="primary">Request a Consultation</HomeLink></div>
    </Band></div>;
}
