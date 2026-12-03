import Link from "next/link";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { HomeLink } from "@/components/sections/home/home-ui";
import { technologyCategories } from "@/data/technology-categories";
import { technologyCatalog } from "@/data/technologies";
import { publishedProjects } from "@/data/projects";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { selection } from "@/data/engineering-practices";
import { routes } from "@/constants";
import type { TechnologyCategory } from "@/types/technology";
import { EngineeringHero, Diagram, Finish, ToolCard } from "./engineering-ui";
import { TechnologySearch } from "./technology-search";

export function StackLanding() {
  const entries = technologyCatalog.map(t=>({slug:t.slug,category:t.category,keywords:[t.title,t.slug,t.category,t.description,...t.useCases].join(" ").toLowerCase(),card:<ToolCard tool={t}/>}));
  return <div className="service-page engineering"><EngineeringHero path={routes.technologies} name="Technologies" label="Our technology ecosystem" title="Modern Technologies. Powerful Engineering. Scalable Solutions." description="We approach software development through carefully selected technologies, maintainable architecture and practical engineering decisions tailored to each project's business requirements."
    href="#technology-stack" cta="Explore Our Technology Stack" secondary="Discuss Your Technical Requirements" anchor={routes.quote} visual="Full-stack reference architecture" steps={["Web and mobile interfaces","Application API and business rules","Persistent data and storage","Deployment and observability"]} tools={["nextjs","laravel","postgresql","docker"]}/>
    <Band id="technology-stack" label="Tools that power digital solutions" title="The Right Technology for the Right Solution">
      <TechnologySearch entries={entries}/></Band>
    <Band id="categories" label="Technology categories" title="Explore the Engineering Layers" tone="service-tint"><ul className="eng-directories">{technologyCategories.map(c=><li key={c.slug}><Link href={routes.technologies+"/"+c.slug}>{c.title} <span aria-hidden="true">↗</span></Link><p>{c.overview}</p></li>)}</ul></Band>
    <Band id="selection" label="Selection methodology" title={selection.title}><p className="service-lead">{selection.description}</p><Diagram title="Stack selection sequence" steps={selection.steps}/></Band>
    <Finish questions={[["How do you choose a stack?","Start with the critical user journey, integration constraints and maintenance owner. Compare a small set of options against those requirements."],["Which tools are in use on this website?","The catalog identifies tools evidenced by this repository. Other entries describe options to assess for a particular scope."]]} href={routes.quote} links={[["Software architecture",routes.architecture],["Development process",routes.process],["Quality assurance",routes.quality]]}/></div>;
}

export function CategoryDetail({c}: {c:TechnologyCategory}) {
  const tools=technologyCatalog.filter(t=>t.category===c.title);
  const service=services.find(s=>s.slug===c.relatedService);
  const product=products.find(p=>p.slug===c.relatedProduct);
  const work=publishedProjects.filter(p=>p.projectType==="Completed Client Project" && p.technologies?.some(t=>tools.some(tool=>tool.title===t)));
  const quote=routes.quote+"?technology="+c.slug;
  return <div className="service-page engineering"><EngineeringHero name={c.title} path={routes.technologies+"/"+c.slug} category label="Technology selection" title={c.headline} description={c.overview} cta="Discuss Your Requirements" href={quote}
    visual={c.title+" reference workflow"} steps={c.architecture} tools={tools.slice(0,3).map(t=>t.slug)}/>
    <Band id="tools" label={c.title} title="Tools and Their Applications"><ul className="service-grid">{tools.map(t=><li key={t.slug}><ToolCard tool={t}/></li>)}</ul></Band>
    <Band id="approach" label="Engineering approach" title="Choosing an Implementation" tone="service-tint"><div className="service-split"><div><h3>Selection considerations</h3><p className="service-lead">{c.selection}</p></div><div><h3>Business use cases</h3><ul className="enterprise-points">{c.useCases.map(s=><li key={s}>{s}</li>)}</ul></div></div>
    <Diagram title="From discovery to validation" steps={c.developmentApproach}/></Band>
    <ServiceFaq items={c.faqs}/><Band id="related" label="Related capabilities" title="Plan a Project With This Stack"><nav className="eng-links" aria-label="Related capabilities">
      {service && <Link href={routes.services+"/"+service.slug}>{service.title}</Link>}{product && <Link href={routes.products+"/"+product.slug}>{product.title}</Link>}
      <Link href={routes.portfolio}>Explore the portfolio</Link>{work.map(p=><Link key={p.slug} href={routes.portfolio+"/"+p.slug}>{p.title}</Link>)}</nav><HomeLink href={quote} variant="primary">Discuss {c.title}</HomeLink></Band></div>;
}
