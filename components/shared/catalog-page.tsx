import { notFound } from "next/navigation";
import type { WebsiteRoute } from "@/constants";
import type { ContentEntry } from "@/types/content";
import { ContentPage } from "./content-page";
import { DetailPage } from "./detail-page";

export type CatalogProps = { params: Promise<{ slug?: string[] }> };

export function catalogParams(entries: readonly { slug: string }[]) {
  return [{ slug: [] }, ...entries.map(({ slug }) => ({ slug: [slug] }))];
}

export function catalogEntry<T extends { slug: string }>(entries: readonly T[], slug?: string[]) {
  if (!slug?.length) return undefined;
  const entry = slug.length === 1 && entries.find((item) => item.slug === slug[0]);
  if (!entry) notFound();
  return entry;
}

export function CatalogPage({ path, entries, slug }: {
  path: WebsiteRoute;
  entries: readonly ContentEntry[];
  slug?: string[];
}) {
  const entry = catalogEntry(entries, slug);
  return entry
    ? <DetailPage entry={entry} parent={path} />
    : <ContentPage path={path} entries={entries} detailBase={path} />;
}
