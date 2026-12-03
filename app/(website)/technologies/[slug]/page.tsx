import { notFound } from "next/navigation";
import { technologyCategories } from "@/data/technology-categories";
import { CategoryDetail } from "@/components/sections/engineering/catalog";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/engineering.css";

export const dynamicParams = false;
type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() { return technologyCategories.map(({slug})=>({slug})); }
async function category({params}:Props) {
  const {slug}=await params;
  return technologyCategories.find(c=>c.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const c=await category(props);
  return contentMetadata(c.title+" Technology Selection",c.overview,routes.technologies+"/"+c.slug);
}
export default async function Page(props:Props) {return <CategoryDetail c={await category(props)}/>;}
