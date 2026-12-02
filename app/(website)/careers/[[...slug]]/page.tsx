import { contentMetadata, pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { openings } from "@/data/careers";
import { catalogParams, catalogEntry, CatalogPage, type CatalogProps } from "@/components/shared/catalog-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogParams(openings);
}

export async function generateMetadata({ params }: CatalogProps) {
  const entry = catalogEntry(openings, (await params).slug);
  if (!entry) return pageMetadata(routes.careers);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.careers}/${entry.slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: CatalogProps) {
  return <CatalogPage path={routes.careers} entries={openings} slug={(await params).slug} />;
}
