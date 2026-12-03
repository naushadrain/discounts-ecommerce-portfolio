import { Fragment } from "react";
import { TechnologyLink } from "@/components/sections/engineering/technology-link";
import Image from "next/image";
import { Tabs } from "@base-ui/react/tabs";
import { HomeLink } from "@/components/sections/home/home-ui";
import { Band } from "@/components/sections/services/service-ui";
import { RelatedLinks, Tags } from "@/components/sections/products/catalog-ui";
import { publishedProjects } from "@/data/projects";
import { products } from "@/data/products";
import type { ProjectProfile } from "@/types/project";
import { routes } from "@/constants";
import { ProjectGallery, DevicePreview } from "./project-gallery";
import { ProjectHero, ProjectCard, projectQuote } from "./showcase";

function Points({items}: {items?: readonly string[]}) {
  return items?.length ? <ul className="enterprise-points">{items.map(v => <li key={v}>{v}</li>)}</ul> : null;
}
function PublicLink({href, label}: {href?: string; label: string}) {
  if (!href || !URL.canParse(href)) return null;
  const url = new URL(href);
  return url.protocol === "https:" && !url.username && !url.password ? <HomeLink href={url.href}>{label}</HomeLink> : null;
}
export function ProjectDetail({p}: {p: ProjectProfile}) {
  const concept = p.projectType === "Solution Concept";
  const images = [...p.desktopScreenshots ?? [], ...p.mobileScreenshots ?? [], ...p.gallery ?? []];
  const facts = [["Industry",p.industry],["Classification",p.projectType],["Status",p.projectStatus],["Role",p.projectRole],
    ["Duration",p.projectDuration],["Started",p.startDate],["Completed",p.completionDate],["Team size",p.teamSize],["Country",p.country],["Client",p.clientDisclosurePermission && p.clientName]];
  const related = publishedProjects.filter(other => other.slug !== p.slug && p.relatedProjectSlugs?.includes(other.slug));
  const solutions = products.filter(other => p.relatedProductSlugs?.includes(other.slug));
  const metrics = p.verifiedMetrics?.filter(m => m.source && m.context);
  const testimonial = p.testimonial;
  return <div className="service-page work-page"><ProjectHero project={p}/>
    <Band id="overview" label={p.category} title="Project Overview"><div className="service-split"><div>
      <p className="service-lead">{p.overview ?? p.shortDescription}</p>{p.projectScope && <p>{p.projectScope}</p>}
      <Points items={p.projectObjectives}/></div>
      <dl className="work-facts">{facts.filter(([,v]) => v).map(([k,v]) => <div key={String(k)}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      {p.clientDisclosurePermission && p.clientLogo && <Image {...p.clientLogo} alt={p.clientLogo.alt}/>}
      <div className="service-actions"><PublicLink href={p.liveWebsiteUrl} label="View live project"/><PublicLink href={p.demoUrl} label="View demo"/>
        <PublicLink href={p.repositoryUrl} label="Public repository"/><PublicLink href={p.appStoreUrl} label="App Store"/><PublicLink href={p.playStoreUrl} label="Google Play"/></div>
    </Band>
    {(p.businessChallenges?.length || p.proposedSolution || p.implementedSolution) && <Band id="solution" label="Design decisions" title={concept ? "Target Business Challenges" : "The Challenge"} tone="service-tint">
      <div className="service-split"><Points items={p.businessChallenges}/><div><h3>{concept ? "Proposed Solution" : "The Solution"}</h3><p className="service-lead">{concept ? p.proposedSolution : p.implementedSolution ?? p.proposedSolution}</p></div></div></Band>}
    {images.length > 0 && <Band id="gallery" label="Interface gallery" title="Explore the Workspaces"><ProjectGallery images={images} concept={concept}/></Band>}
    {!!p.modules?.length && <Band id="modules" label="Features & modules" title="Inside the Software" tone="service-tint">
      <Tabs.Root defaultValue={p.modules[0].title}><Tabs.List aria-label="Project modules" className="module-selector">{p.modules.map(m => <Tabs.Tab key={m.title} value={m.title}>{m.title}</Tabs.Tab>)}</Tabs.List>
        {p.modules.map(m => <Tabs.Panel keepMounted className="module-panel" value={m.title} key={m.title}><div><h3>{m.title}</h3><p>{m.description ?? p.shortDescription}</p><Points items={m.items}/></div>
          {m.screenshot ? <DevicePreview image={m.screenshot}/> : <figure className="module-preview"><figcaption><strong>{m.title}</strong><span>Illustrative Software Concept</span></figcaption><ul className="work-register">{m.items.slice(0,4).map((item,i) => <li key={item}><strong>{item}</strong><span>{["In review","Assigned","Ready","Pending"][i]}</span></li>)}</ul></figure>}
        </Tabs.Panel>)}</Tabs.Root>
    </Band>}
    {!!p.workflows?.length && <Band id="workflow" label="Business workflow" title="Follow the Handoffs"><ol className="service-process">{p.workflows.map(v => <li key={v}>{v}</li>)}</ol>
      {!!p.userRoles?.length && <><h3 className="mt-6">People involved</h3><Tags items={p.userRoles}/></>}</Band>}
    {!!p.architecture?.length && <Band id="architecture" label="Technical architecture" title={concept ? "Proposed System Architecture" : "System Architecture"} tone="service-dark">
      <ol className="work-diagram">{p.architecture.map(v => <li key={v}>{v}</li>)}</ol>
      <div className="service-split mt-6"><div><h3 className="text-white">{concept ? "Technology options" : "Technology stack"}</h3><p>{p.technologies?.map((name,i)=><Fragment key={name}>{i>0 && " · "}<TechnologyLink name={name}/></Fragment>)}</p></div>
      {!!p.integrations?.length && <div><h3 className="text-white">Integration points</h3><p>{p.integrations.join(" · ")}</p></div>}</div></Band>}
    {!!p.developmentProcess?.length && <Band id="process" label="Development process" title={concept ? "Proposed Development Approach" : "Our Approach"}>
      <ol className="service-process">{p.developmentProcess.map(v => <li key={v}>{v}</li>)}</ol>
      <div className="service-split mt-6">{!!p.deliverables?.length && <div><h3>{concept ? "Proposed deliverables" : "Deliverables"}</h3><Points items={p.deliverables}/></div>}
      {concept && !!p.intendedBenefits?.length && <div><h3>Intended benefits</h3><Points items={p.intendedBenefits}/></div>}</div></Band>}
    {!concept && (!!p.outcomes?.length || !!metrics?.length) && <Band id="results" label="Outcomes" title="Verified Results"><Points items={p.outcomes}/>
      {metrics?.map(m => <p key={m.label}><strong>{m.label} · {m.value}</strong> {m.context} ({m.source})</p>)}</Band>}
    {!concept && testimonial?.permission && <Band id="testimonial" label="Client perspective" title="Client Testimonial"><blockquote>{testimonial.text}</blockquote>
      <p>{[testimonial.name,testimonial.designation,testimonial.organization].filter(Boolean).join(", ")}</p>{testimonial.photo && <Image {...testimonial.photo} alt={testimonial.photo.alt}/>}</Band>}
    <Band id="related" label="Explore further" title="Related Projects and Capabilities" tone="service-tint">
      <div className="work-grid">{related.map(other => <ProjectCard key={other.slug} p={other}/>)}</div>
      <RelatedLinks industrySlugs={p.relatedIndustrySlugs ?? []} serviceSlugs={p.relatedServiceSlugs ?? []}/>
      <div className="service-actions">{solutions.map(s => <HomeLink key={s.slug} href={routes.products+"/"+s.slug}>{s.title}</HomeLink>)}
      {p.relatedIndustrySlugs?.includes("healthcare") && <HomeLink href={routes.healthcare}>Healthcare solutions</HomeLink>}</div>
      <div className="service-consult"><div><h3>Have a Similar Project in Mind?</h3><p>Discuss your business requirements with our team and explore a software development approach tailored to your organization.</p></div>
        <div className="service-actions"><HomeLink href={projectQuote(p)} variant="primary">Build a Similar Solution</HomeLink><HomeLink href={routes.contact}>Contact Our Team</HomeLink></div></div>
    </Band></div>;
}
