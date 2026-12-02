import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/sections/services/service-detail";
import { DetailPage } from "@/components/shared/detail-page";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { findService, legacyServices, serviceAliases, services } from "@/data/services";
import "@/styles/services.css";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const activeAliases = Array.from(serviceAliases.keys()).filter(slug => findService(slug));
  return [...services.map(s => s.slug), ...legacyServices.map(s => s.slug), ...activeAliases].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (service) return {
    ...contentMetadata(service.seoTitle, service.seoDescription, routes.services + "/" + service.slug),
    keywords: [...service.seoKeywords],
    ...(service.slug !== slug && { robots: { index: false, follow: true } }),
  };
  const legacy = legacyServices.find(s => s.slug === slug);
  if (!legacy) notFound();
  return contentMetadata(legacy.title, legacy.description, routes.services + "/" + slug);
}

export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (service) return <ServiceDetail service={service}/>;
  const legacy = legacyServices.find(s => s.slug === slug);
  if (!legacy) notFound();
  return <DetailPage entry={legacy} parent={routes.services}/>;
}
