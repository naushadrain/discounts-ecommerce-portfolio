import Image from "next/image";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { HomeLink } from "@/components/sections/home/home-ui";
import { EnterpriseHero, ProductCard, RelatedLinks, Tags, quoteFor } from "@/components/sections/products/catalog-ui";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { routes } from "@/constants";
import type { IndustryProfile } from "@/types/enterprise";

export function IndustryDetail({ industry: i }: { industry:IndustryProfile }) {
  const recommended = i.relatedProductSlugs.flatMap(slug=>products.filter(p=>p.slug===slug));
  const work = projects.filter(p=>i.relatedProjectIds.includes(p.id));
  return <div className="service-page enterprise-page"><EnterpriseHero kind="industries" entry={i}/>
    <Band id="context" label="Industry overview" title={"Designing for " + i.title}>
      <div className="service-split"><div><h3>Target organizations</h3><Tags items={i.targetOrganizations}/>
        {i.slug==="healthcare" && <HomeLink href={routes.healthcare}>Explore Healthcare & Telemedicine Solutions</HomeLink>}</div>
        <div className="service-note"><h3>Operational challenges</h3><ul className="service-rules">{i.businessChallenges.map(v=><li key={v}>{v}</li>)}</ul></div></div>
    </Band>
    <Band id="use-cases" label="Digital solutions" title="Workflows to Explore" tone="service-tint">
      <div className="service-split"><div><h3>Software use cases</h3><ul className="service-rules">{i.useCases.map(v=><li key={v}>{v}</li>)}</ul></div><div><h3>Potential capabilities</h3><Tags items={i.digitalSolutions}/></div></div>
    </Band>
    <Band id="recommendations" label="Solution recommendations" title={"Software for " + i.shortTitle}>
      <div className="service-grid">{recommended.map(p=><ProductCard key={p.slug} product={p} industry={i.slug}/>)}</div>
    </Band>
    <Band id="implementation" label="Technology & delivery" title="Plan the Integration Before the Rollout" tone="service-dark">
      <div className="service-split"><div><h3 className="text-white">Integration requirements</h3><ul className="service-rules">{i.integrationRequirements.map(v=><li key={v}>{v}</li>)}</ul></div>
        <div><h3 className="text-white">Intended benefits</h3><ul className="service-rules">{i.benefits.map(v=><li key={v}>{v}</li>)}</ul></div></div>
      <p className="service-lead mt-5">Technology options to assess include {i.technologies.join(", ").toLowerCase()}. Confirm data ownership, interface access and operating responsibilities before choosing the architecture.</p>
    </Band>
    <Band id="approach" label="Development approach" title="From One Workflow to a Pilot">
      <ol className="service-process"><li>Observe the work<p>Review the current process with {i.targetOrganizations[0].toLowerCase()} and identify the owner of each handoff.</p></li><li>Prototype a use case<p>{i.useCases[0]}.</p></li><li>Validate the exchange<p>Use representative records to check {i.integrationRequirements[0].toLowerCase()} before a wider rollout.</p></li></ol>
    </Band>
    {work.length>0 && <Band id="projects" label="Verified work" title="Industry Case Studies"><div className="service-grid">{work.map(p=><article key={p.id}>{p.image && <Image {...p.image} alt={p.image.alt}/>}<h3>{p.title}</h3><p>{p.description}</p><HomeLink href={routes.portfolio+"/"+p.slug}>Read case study</HomeLink></article>)}</div></Band>}
    <ServiceFaq items={i.faqs}/>
    <Band id="related" label="Explore further" title="Related Industries and Services" tone="service-tint">
      <RelatedLinks industrySlugs={i.relatedIndustrySlugs.filter(slug=>slug!==i.slug)} serviceSlugs={i.relatedServiceSlugs}/>
      <div className="service-consult"><h3>Planning a project in {i.shortTitle}?</h3><HomeLink href={quoteFor(i.slug)} variant="primary">Discuss Your Industry Requirements</HomeLink></div>
    </Band></div>;
}
