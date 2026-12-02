import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeIcon, HomeLink } from "@/components/sections/home/home-ui";
import { site } from "@/config/site";
import { routes } from "@/constants";
import { catalogCategory, type CatalogProduct } from "@/data/products";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import type { IndustryProfile, BusinessSolution } from "@/types/enterprise";
import type { ServiceSlug } from "@/types/service";

export const productPath = (slug: string) => routes.products + "/" + slug;
export const industryPath = (slug: string) => routes.industries + "/" + slug;
export function quoteFor(industry?: string, solution?: string) {
  const query = new URLSearchParams();
  if (industry) query.set("industry", industry);
  if (solution) query.set("solution", solution);
  return query.size ? routes.quote + "?" + query.toString() : routes.quote;
}

export function EnterpriseHero({ kind, entry }: {kind: "products" | "industries"; entry?: BusinessSolution | IndustryProfile}) {
  const isProduct = kind === "products";
  const base = isProduct ? routes.products : routes.industries;
  const group = isProduct ? "Products & Solutions" : "Industries";
  const current = entry?.title ?? group;
  const link = entry ? quoteFor(isProduct ? undefined : entry.slug, isProduct ? entry.slug : undefined) : isProduct ? "#product-catalog" : "#our-industries";
  const image = entry?.heroImage ?? "/images/" + kind + "/overview.svg";
  const alt = entry?.heroImageAlt ?? (isProduct ? "Enterprise, fleet, CRM, healthcare and analytics workspaces" : "Connected workflows for care, learning, retail, fleet and enterprise operations");
  const desc = entry ? "solutionStatus" in entry ? entry.shortDescription : entry.overview : isProduct
    ? "Explore digital solutions designed to connect people, processes, data and technology across modern organizations. From healthcare platforms and enterprise management systems to digital commerce and SaaS applications, we develop software around practical business requirements."
    : site.name + " develops technology solutions around the unique operational requirements of organizations across healthcare, commerce, education, transportation and other industries.";
  const crumbs = [{name:"Home", path:"/"}, {name:group, path:base + "/"}];
  if (entry) crumbs.push({name:entry.title,path:base + "/" + entry.slug + "/"});
  const url = (path:string) => site.url ? new URL(path,site.url).href : path;
  const graph = [
    {"@type":"BreadcrumbList",itemListElement:crumbs.map((c,i) => ({"@type":"ListItem",position:i+1,name:c.name,item:url(c.path)}))},
    ...(entry ? [{"@type":"Service",name:entry.seoTitle,description:entry.seoDescription,url:url(base+"/"+entry.slug+"/"),provider:{"@type":"Organization",name:site.name,"@id":site.url && site.url.href+"#organization"}}] : []),
  ];
  return <section className="service-hero"><Container>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>
    <Breadcrumb current={current} parent={entry && {label:group,href:base}}/>
    <div className="service-hero-grid"><div>
      <p className="service-label">{entry ? "solutionStatus" in entry ? entry.solutionStatus : entry.shortTitle : isProduct ? "Enterprise digital solutions" : "Industry-focused technology"}</p>
      <h1>{entry?.headline ?? (isProduct ? <>Powerful Software. <em>Smarter Business Operations.</em></> : <>Different Industries. Unique Challenges. <em>Powerful Digital Solutions.</em></>)}</h1>
      <p className="service-lead">{desc}</p><div className="service-actions">
        <HomeLink href={link} variant="primary">{entry ? isProduct ? "Discuss This Solution" : "Discuss Your Industry Requirements" : isProduct ? "Explore Our Solutions" : "Find Your Industry Solution"}</HomeLink>
        <HomeLink href={entry ? isProduct ? "#modules" : "#recommendations" : routes.quote} variant="outline">{entry ? isProduct ? "Explore Modules" : "Explore Solutions" : isProduct ? "Request a Custom Solution" : "Discuss Your Requirements"}</HomeLink>
      </div></div><figure className="service-visual"><Image src={image} alt={alt} width={520} height={302} sizes="(min-width: 992px) 490px, 92vw" loading="eager"/><figcaption><strong>{entry?.shortTitle ?? group}</strong><span>Illustrative Software Concept</span></figcaption></figure>
    </div></Container></section>;
}

export function ProductCard({ product, industry, visual = false }: { product: CatalogProduct; industry?: string; visual?: boolean }) {
  return <article className="enterprise-card">
    {visual && <Image src={product.heroImage} alt={product.heroImageAlt} width={520} height={302} sizes="(min-width: 992px) 340px, 90vw"/>}
    <div className="enterprise-card-body"><div className="service-card-top"><span className="service-icon"><HomeIcon name={product.iconKey}/></span>{catalogCategory(product)}</div>
      <h3><Link href={productPath(product.slug)}>{product.title}</Link></h3>
      <p>{product.shortDescription}</p><small>{product.solutionStatus}{visual && " · Illustrative Software Concept"}</small>
      <Link className="enterprise-link" href={productPath(product.slug)}>Explore {product.shortTitle}<ArrowRight size={16} aria-hidden="true"/></Link>
      {industry && <HomeLink href={quoteFor(industry,product.slug)} label={"Discuss " + product.title + " for this industry"}>Discuss this fit</HomeLink>}
    </div>
  </article>;
}

export function IndustryCard({ item }: { item: IndustryProfile }) {
  return <article className={"enterprise-card" + (item.slug === "healthcare" ? " industry-featured" : "")}>
    <Image src={item.heroImage} alt={item.heroImageAlt} width={520} height={302} sizes="(min-width: 992px) 340px, 90vw"/>
    <div className="enterprise-card-body"><div className="service-card-top"><HomeIcon name={item.iconKey}/>Illustrative Software Concept</div>
      <h3>{item.title}</h3><p>{item.overview}</p><ul className="enterprise-points">{item.digitalSolutions.slice(0,3).map(s => <li key={s}>{s}</li>)}</ul>
      <Link className="enterprise-link" aria-label={"Explore " + item.title} href={industryPath(item.slug)}>Explore Industry <ArrowRight aria-hidden="true" size={16}/></Link>
    </div></article>;
}

export function Tags({ items }: {items: readonly string[]}) {
  return <ul className="service-tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function RelatedLinks({ industrySlugs, serviceSlugs }: {industrySlugs: readonly string[]; serviceSlugs: readonly ServiceSlug[]}) {
  return <div className="service-split enterprise-relations"><div><h3>Related industries</h3><ul>{industries.filter(i => industrySlugs.includes(i.slug)).map(i => <li key={i.slug}><HomeLink href={industryPath(i.slug)}>{i.title}</HomeLink></li>)}</ul></div>
    <div><h3>Related services</h3><ul>{services.filter(s => serviceSlugs.includes(s.slug)).map(s => <li key={s.slug}><HomeLink href={routes.services+"/"+s.slug}>{s.title}</HomeLink></li>)}</ul></div></div>;
}
