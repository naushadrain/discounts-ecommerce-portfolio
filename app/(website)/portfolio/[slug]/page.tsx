import { notFound } from "next/navigation";
import { DetailPage } from "@/components/shared/detail-page";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const entry = projects.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  return {
    ...contentMetadata(entry.title, entry.description, `${routes.portfolio}/${entry.slug}`),
    robots: { index: false, follow: true },
  };
}

export default async function PortfolioDetail({ params }: Props) {
  const entry = await getEntry(params);
  return <DetailPage entry={entry} parent={routes.portfolio} />;
}
