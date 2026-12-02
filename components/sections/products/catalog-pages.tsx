import { Band } from "@/components/sections/services/service-ui";
import { industries } from "@/data/industries";
import { products, catalogCategory } from "@/data/products";
import { EnterpriseHero, ProductCard, IndustryCard } from "./catalog-ui";
import { ProductSearch } from "./product-search";

export function ProductListing() {
  const entries = products.map(p => {
    const category = catalogCategory(p);
    const keywords = [p.title,p.slug,p.shortTitle,p.headline,p.shortDescription,category,...p.features,...p.modules.flatMap(m => [m.title,...m.items]),...p.workflows,...p.targetAudience,...p.integrations].join(" ").toLowerCase();
    return {slug:p.slug,keywords,category,card:<ProductCard product={p}/>};
  });
  return <div className="service-page enterprise-page"><EnterpriseHero kind="products"/>
    <Band id="product-catalog" label="Products & solutions" title="Find a Solution for Your Workflow"><ProductSearch entries={entries}/></Band>
    <Band id="featured-solutions" label="Featured solutions" title="Explore the Software Workspaces" tone="service-tint">
      <div className="featured-enterprise">{products.filter(p=>p.isFeatured).map(p => <ProductCard key={p.slug} product={p} visual/>)}</div>
    </Band></div>;
}

export function IndustryListing() {
  return <div className="service-page enterprise-page"><EnterpriseHero kind="industries"/>
    <Band id="our-industries" label="Industries we support" title="Technology Built Around Your Industry">
      <div className="industry-showcase">{industries.map(i => <IndustryCard key={i.slug} item={i}/>)}</div>
    </Band></div>;
}
