import { contentMetadata, pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { projects } from "@/data/projects";
import { catalogParams, catalogEntry, CatalogPage, type CatalogProps } from "@/components/shared/catalog-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogParams(projects);
}

export async function generateMetadata({ params }: CatalogProps) {
  const entry = catalogEntry(projects, (await params).slug);
  if (!entry) return pageMetadata(routes.portfolio);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.portfolio}/${entry.slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: CatalogProps) {
  return <CatalogPage path={routes.portfolio} entries={projects} slug={(await params).slug} />;
}
