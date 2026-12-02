import { notFound } from "next/navigation";
import { DetailPage } from "@/components/shared/detail-page";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { products } from "@/data/products";
import { findDestination, solutionDestinations } from "@/data/navigation-destinations";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = new Set([...products.map(({ slug }) => slug), ...solutionDestinations.map(([slug]) => slug)]);
  return Array.from(slugs, (slug) => ({ slug }));
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const published = products.find((item) => item.slug === slug);
  if (published) return published;

  const planned = findDestination(solutionDestinations, slug);
  if (!planned) notFound();

  return { ...planned, description: `${planned.description} Details are pending publication.` };
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.products}/${entry.slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function Detail({ params }: Props) {
  const entry = await getEntry(params);
  return <DetailPage entry={entry} parent={routes.products} />;
}
