import { contentMetadata, pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { articles } from "@/data/home-publication";
import { catalogParams, catalogEntry, CatalogPage, type CatalogProps } from "@/components/shared/catalog-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogParams(articles);
}

export async function generateMetadata({ params }: CatalogProps) {
  const entry = catalogEntry(articles, (await params).slug);
  if (!entry) return pageMetadata(routes.blog);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.blog}/${entry.slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: CatalogProps) {
  return <CatalogPage path={routes.blog} entries={articles} slug={(await params).slug} />;
}
