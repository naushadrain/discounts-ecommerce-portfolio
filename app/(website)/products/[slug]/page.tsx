import { notFound } from "next/navigation";
import { contentMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { findProduct, products, productAliases } from "@/data/products";
import { SolutionDetail } from "@/components/sections/healthcare/solution-detail";
import { BusinessDetail } from "@/components/sections/products/business-detail";
import "@/styles/services.css";
import "@/styles/healthcare.css";
import "@/styles/enterprise.css";

export const dynamicParams = false;
type Props = { params: Promise<{slug:string}> };

export function generateStaticParams() {
  const aliases = Array.from(productAliases.keys()).filter(slug => findProduct(slug));
  return [...products.map(p => p.slug), ...aliases].map(slug => ({slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const product = findProduct(slug);
  if (!product) notFound();
  return {
    ...contentMetadata(product.seoTitle,product.seoDescription,routes.products+"/"+product.slug),
    ...(slug !== product.slug && {robots:{index:false,follow:true}}),
  };
}

export default async function Page({params}: Props) {
  const {slug} = await params;
  const product = findProduct(slug);
  if (!product) notFound();
  return "interfaces" in product ? <SolutionDetail solution={product}/> : <BusinessDetail solution={product}/>;
}
