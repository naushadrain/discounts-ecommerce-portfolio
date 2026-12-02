import { notFound } from "next/navigation";
import { IndustryDetail } from "@/components/sections/industries/industry-detail";
import { industries } from "@/data/industries";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/enterprise.css";

export const dynamicParams = false;
type Props = { params: Promise<{slug:string}> };

export function generateStaticParams() {
  return industries.map(({slug}) => ({slug}));
}

async function getIndustry(params: Props["params"]) {
  const {slug} = await params;
  const industry = industries.find(i => i.slug === slug);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata({params}: Props) {
  const i = await getIndustry(params);
  return contentMetadata(i.seoTitle,i.seoDescription,routes.industries+"/"+i.slug);
}

export default async function Page({params}: Props) {
  return <IndustryDetail industry={await getIndustry(params)}/>;
}
