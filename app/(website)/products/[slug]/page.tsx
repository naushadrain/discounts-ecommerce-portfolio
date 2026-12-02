import { notFound } from "next/navigation";
import { DetailPage } from "@/components/shared/detail-page";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { products } from "@/data/products";
import { business, findDestination } from "@/data/navigation-destinations";
import { healthcareSolutions } from "@/data/healthcare-solutions";
import { SolutionDetail } from "@/components/sections/healthcare/solution-detail";
import "@/styles/services.css";
import "@/styles/healthcare.css";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = new Set([...products.map(({ slug }) => slug), ...business.map(([slug]) => slug)]);
  return Array.from(slugs, (slug) => ({ slug }));
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const published = products.find((item) => item.slug === slug);
  if (published) return published;

  const planned = findDestination(business, slug);
  if (!planned) notFound();

  return { ...planned, description: `${planned.description} Details are pending publication.` };
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  const solution = healthcareSolutions.find(s => s.slug === entry.slug);
  if (solution) return contentMetadata(solution.seoTitle, solution.seoDescription, `${routes.products}/${solution.slug}`);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.products}/${entry.slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function Detail({ params }: Props) {
  const entry = await getEntry(params);
  const solution = healthcareSolutions.find(s => s.slug === entry.slug);
  if (solution) return <SolutionDetail solution={solution}/>;
  return <DetailPage entry={entry} parent={routes.products} />;
}
