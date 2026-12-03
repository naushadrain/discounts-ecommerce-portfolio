import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeLink } from "@/components/sections/home/home-ui";
import { Band } from "@/components/sections/services/service-ui";
import { publishedProjects } from "@/data/projects";
import { categories, type ProjectProfile } from "@/types/project";
import { site } from "@/config/site";
import { routes } from "@/constants";
import { ProjectFilter } from "./project-filter";

export const projectPath = (p: ProjectProfile) => routes.portfolio + "/" + p.slug;
export const projectQuote = (p: ProjectProfile) => routes.quote + "?project=" + encodeURIComponent(p.slug);

export function ProjectHero({ project, studies = false }: { project?: ProjectProfile; studies?: boolean }) {
  const label = studies ? "Case Studies" : "Portfolio";
  const name = project?.title ?? label;
  const path = project ? projectPath(project) : studies ? routes.caseStudies : routes.portfolio;
  const absolute = (path: string) => site.url ? new URL(path, site.url).href : path;
  const crumbs = [{name:"Home", path:"/"}, ...(project ? [{name:"Portfolio", path:"/portfolio/"}] : []), {name, path:path + "/"}];
  const graph = [{"@type":"BreadcrumbList",itemListElement:crumbs.map((c,i) => ({"@type":"ListItem",position:i+1,name:c.name,item:absolute(c.path)}))},
    ...(project ? [{"@type":"CreativeWork",name,description:project.shortDescription,genre:project.projectType,url:absolute(path+"/")}] : [])];
  const headline = project?.title ?? (studies ? "Understanding the Challenges. Engineering the Solutions." : "Ideas Transformed Into Meaningful Digital Experiences.");
  const description = project?.shortDescription ?? (studies ? "Explore detailed project stories, technical decisions, software architecture and development approaches behind our digital solutions." : "Explore our software projects, digital experiences and technology concepts designed around real-world business challenges. From healthcare platforms and mobile applications to enterprise systems and digital commerce, discover how technology can support modern organizations.");
  const cover = project?.heroImage ?? project?.coverImage;
  return <section className="work-hero"><Container wide>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>
    <Breadcrumb current={name} parent={project && {label:"Portfolio",href:routes.portfolio}}/>
    <div className="work-hero-grid"><header><p className="service-label">{project ? project.projectType : studies ? "Behind the technology" : "Our work. Our expertise."}</p>
      <h1>{headline}</h1><p className="service-lead">{description}</p>
      <div className="service-actions"><HomeLink variant="primary" href={project ? projectQuote(project) : "#portfolio-projects"}>{project ? "Build a Similar Solution" : studies ? "Explore Walkthroughs" : "Explore Our Work"}</HomeLink>
        <HomeLink variant="outline" href={project ? "#overview" : routes.quote}>{project ? "Project Overview" : "Start Your Project"}</HomeLink></div>
    </header>{(cover || !project) && <figure className="work-cover">
      <Image src={cover?.src ?? "/images/projects/overview.svg"} alt={cover?.alt ?? "A hospital operations dashboard and a mobile commerce interface"} width={cover?.width ?? 800} height={cover?.height ?? 520} sizes="(min-width: 992px) 50vw, 94vw" loading="eager"/>
      <figcaption>{project?.category ?? "Enterprise & mobile interfaces"}<span>{!project || project.projectType==="Solution Concept" ? "Illustrative Software Concept" : project.projectType}</span></figcaption>
    </figure>}</div></Container></section>;
}

export function ProjectCard({ p, editorial = false, studies = false }: {p: ProjectProfile; editorial?: boolean; studies?: boolean}) {
  const img = p.coverImage;
  return <article className={"work-card" + (editorial ? " work-editorial" : "")}>
    {img && <div className="work-art"><Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 768px) 42vw, 92vw"/></div>}
    <div className="work-copy"><p className="work-meta">{p.category} · {p.projectType}</p><h3><Link href={projectPath(p)}>{p.title}</Link></h3>
    <p>{studies ? p.businessChallenges?.[0] ?? p.shortDescription : p.shortDescription}</p>
    {studies && <p>{p.proposedSolution ?? p.implementedSolution}</p>}
    {editorial && <p>{p.modules?.slice(0,3).map(m => m.title).join(" · ")}</p>}
    <p className="work-meta">{p.technologies?.slice(0,3).join(" / ")}</p>
    <Link className="enterprise-link" aria-label={"Explore " + p.title} href={projectPath(p)}>{studies ? p.projectType === "Solution Concept" ? "Read technical walkthrough" : "Read case study" : "Explore project"} →</Link></div>
  </article>;
}

export function PortfolioListing({studies = false}: {studies?: boolean}) {
  const verified = publishedProjects.filter(p => p.projectType === "Completed Client Project");
  const featured = (studies ? verified : publishedProjects).filter(p => p.isFeatured);
  const entries = publishedProjects.map(p => ({
    slug:p.slug, groups:studies ? [p.industry ?? p.category] : [p.category,...p.additionalCategories ?? []],
    technologies:p.technologies ?? [], keywords:[p.title,p.category,p.industry,p.overview,p.shortDescription,...p.features ?? [],...p.workflows ?? [],...p.technologies ?? []].join(" ").toLowerCase(),
    card:<ProjectCard p={p} studies={studies}/>,
  }));
  return <div className="service-page work-page"><ProjectHero studies={studies}/>
    {featured.length > 0 && <Band id="featured-projects" label="Selected work" title={studies ? "Featured Case Studies" : "Technology in Action"}>
      <div className="work-featured">{featured.map(p => <ProjectCard key={p.slug} p={p} editorial studies={studies}/>)}</div></Band>}
    <Band id="portfolio-projects" label={studies ? "Technical walkthroughs" : "Explore our portfolio"} title={studies ? "Inside the Design Decisions" : "Digital Solutions Across Industries"} tone="service-tint">
      {studies && !verified.length && <p className="service-lead mb-6">These walkthroughs explore proposed workflows, interfaces and architecture. Each entry is a solution concept.</p>}
      <ProjectFilter entries={entries} byIndustry={studies} options={studies ? [...new Set(entries.flatMap(e => e.groups))].sort() : categories}/>
    </Band></div>;
}
