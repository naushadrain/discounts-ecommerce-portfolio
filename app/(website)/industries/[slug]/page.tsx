import { notFound } from "next/navigation";
import { DetailPage } from "@/components/shared/detail-page";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { industries } from "@/data/industries";
import { findDestination, industries as industryDestinations } from "@/data/navigation-destinations";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = new Set([...industries.map(({ slug }) => slug), ...industryDestinations.map(([slug]) => slug)]);
  return Array.from(slugs, (slug) => ({ slug }));
}

async function getPage(params: Props["params"]) {
  const { slug } = await params;
  const published = industries.find((item) => item.slug === slug);
  if (published) return { entry: published, pending: false };

  const planned = findDestination(industryDestinations, slug);
  if (!planned) notFound();

  return {
    entry: { ...planned, description: `${planned.description} Details are pending publication.` },
    pending: true,
  };
}

export async function generateMetadata({ params }: Props) {
  const { entry, pending } = await getPage(params);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.industries}/${entry.slug}`),
    ...(pending ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function Detail({ params }: Props) {
  const { entry } = await getPage(params);
  return <DetailPage entry={entry} parent={routes.industries} />;
}
