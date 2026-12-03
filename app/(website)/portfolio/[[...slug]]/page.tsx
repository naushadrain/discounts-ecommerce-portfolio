import { catalogEntry, catalogParams, type CatalogProps } from "@/components/shared/catalog-page";
import { ProjectDetail } from "@/components/sections/portfolio/project-detail";
import { PortfolioListing, projectPath } from "@/components/sections/portfolio/showcase";
import { contentMetadata, pageMetadata } from "@/config/seo";
import { publishedProjects } from "@/data/projects";
import { site } from "@/config/site";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/enterprise.css";
import "@/styles/portfolio.css";

export const dynamicParams = false;
export function generateStaticParams() { return catalogParams(publishedProjects); }

export async function generateMetadata({ params }: CatalogProps) {
  const p = catalogEntry(publishedProjects, (await params).slug);
  if (!p) return pageMetadata(routes.portfolio);
  const meta = contentMetadata(p.seoTitle ?? p.title,p.seoDescription ?? p.shortDescription,projectPath(p));
  const image = p.sharingImage ?? p.coverImage;
  if (!site.url || !image) return meta;
  const images = [{url:new URL(image.src,site.url).href, width:image.width,height:image.height,alt:image.alt}];
  return {...meta, openGraph:{...meta.openGraph,images}, twitter:{...meta.twitter,card:"summary_large_image" as const,images}};
}

export default async function Page({params}: CatalogProps) {
  const p = catalogEntry(publishedProjects,(await params).slug);
  return p ? <ProjectDetail p={p}/> : <PortfolioListing/>;
}
