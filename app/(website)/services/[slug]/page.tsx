import { notFound } from "next/navigation";
import { DetailPage } from "@/components/shared/detail-page";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { services } from "@/data/services";
import { findDestination, serviceDestinations, getServiceSourceSlug } from "@/data/navigation-destinations";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = new Set([...services.map(({ slug }) => slug), ...serviceDestinations.map(([slug]) => slug)]);
  return Array.from(slugs, (slug) => ({ slug }));
}

async function getPage(params: Props["params"]) {
  const { slug } = await params;
  const published = services.find((item) => item.slug === getServiceSourceSlug(slug));
  if (published) return { entry: published, pending: false };

  const planned = findDestination(serviceDestinations, slug);
  if (!planned) notFound();

  return {
    entry: { ...planned, description: `${planned.description} Details are pending publication.` },
    pending: true,
  };
}

export async function generateMetadata({ params }: Props) {
  const { entry, pending } = await getPage(params);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.services}/${entry.slug}`),
    ...(pending ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function Detail({ params }: Props) {
  const { entry } = await getPage(params);
  return <DetailPage entry={entry} parent={routes.services} />;
}
