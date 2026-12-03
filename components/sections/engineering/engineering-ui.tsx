import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeLink } from "@/components/sections/home/home-ui";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { routes } from "@/constants";
import { site } from "@/config/site";
import { technologyCatalog } from "@/data/technologies";
import type { StackTechnology } from "@/types/technology";

export function Diagram({title,steps}: {title:string;steps:readonly string[]}) {
  return <figure className="eng-diagram"><figcaption>{title}</figcaption><ol>{steps.map(s => <li key={s}>{s}</li>)}</ol></figure>;
}

export function EngineeringHero({name,path,category=false,label,title,description,cta,href,secondary,anchor,visual,steps,tools=[]}: {
  name:string;path:string;category?:boolean;label:string;title:string;description:string;cta:string;href:string;secondary?:string;anchor?:string;
  visual:string;steps:readonly string[];tools?:readonly string[];
}) {
  const crumbs = [{name:"Home",path:"/"},...(category ? [{name:"Technologies",path:routes.technologies+"/"}] : []),{name,path:path+"/"}];
  const url = (p:string) => site.url ? new URL(p,site.url).href : p;
  const schema = {"@context":"https://schema.org","@graph":[{"@type":"WebPage",name:title,description,url:url(path+"/")},{"@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c.name,item:url(c.path)}))}]};
  return <section className="eng-hero"><Container wide><Breadcrumb current={name} parent={category ? {label:"Technologies",href:routes.technologies} : undefined}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <div className="eng-hero-grid"><header><p className="service-label">{label}</p><h1>{title}</h1><p className="service-lead">{description}</p><div className="service-actions"><HomeLink href={href} variant="primary">{cta}</HomeLink>{secondary && anchor && <HomeLink href={anchor} variant="outline">{secondary}</HomeLink>}</div></header>
    <figure className="eng-blueprint"><figcaption>{visual}</figcaption>
      {path===routes.technologies && <div className="eng-contract"><div><strong>Order register</strong><span>Awaiting review</span></div><code>GET /api/orders<br/><b>200 OK</b> · application/json</code></div>}
      {path.endsWith("/mobile") && <div className="eng-phones">{["Android","iOS"].map(os=><div key={os}><strong>{os}</strong><span>Appointments</span><span>Visit details</span></div>)}</div>}
      <ol>{steps.map((s,i)=><li key={s}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{s}</li>)}</ol>
      {!!tools.length && <div className="eng-toolstrip">{technologyCatalog.filter(t=>tools.includes(t.slug)).map(t=><span key={t.slug}>{t.logo && <Image src={t.logo.src} alt="" width={20} height={20}/>} {t.title}</span>)}</div>}
    </figure></div></Container></section>;
}

export function ToolCard({tool:t}: {tool:StackTechnology}) {
  return <article id={"tool-"+t.slug} className="eng-tool"><div className="eng-tool-head">{t.logo && <span className="eng-logo"><Image src={t.logo.src} alt="" width={36} height={36}/></span>}<div><small>{t.category}</small><h3>{t.title}</h3></div></div>
    <p>{t.description}</p><p><strong>Use case</strong> · {t.useCases.join(", ")}</p>
    <small>{t.evidence ?? t.capabilityStatus}</small><a href={t.officialWebsite}>Visit {t.title} website <span aria-hidden="true">↗</span></a>
  </article>;
}

export function EditorialRows({rows}: {rows:readonly (readonly [string,string])[]}) {
  return <dl className="eng-rows">{rows.map(([title,description])=><div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>;
}

export function Finish({questions,href,links}: {questions:readonly (readonly [string,string])[];href:string;links:readonly (readonly [string,string])[]}) {
  return <><ServiceFaq items={questions.map(([question,answer])=>({question,answer}))}/>
    <Band id="engineering-consultation" label="Project planning" title="Discuss Your Technical Requirements" tone="service-tint">
    <nav aria-label="Related resources" className="eng-links">{links.map(([name,path])=><Link key={path} href={path}>{name}</Link>)}</nav>
    <HomeLink href={href} variant="primary">Discuss Your Project</HomeLink></Band></>;
}
