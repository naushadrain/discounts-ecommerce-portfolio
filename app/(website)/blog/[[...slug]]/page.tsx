import { notFound } from "next/navigation";
import { articles,authors,publicCategories } from "@/data/blog";
import { ArticleDetail,BlogLanding } from "@/components/sections/publication/blog";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import type { CatalogProps } from "@/components/shared/catalog-page";
import { publicationMetadata } from "@/lib/publication-metadata";
import "@/styles/services.css";
import "@/styles/publication.css";
export const dynamicParams=false;
export function generateStaticParams(){return [{slug:[]},...articles.map(a=>({slug:[a.slug]})),...authors.map(m=>({slug:["author",m.slug]})),...publicCategories.map(c=>({slug:["category",c.slug]}))];}
async function resolve({params}:CatalogProps){
  const {slug}=await params;if(!slug?.length)return {};
  if(slug.length===1)return {article:articles.find(a=>a.slug===slug[0])??notFound()};
  if(slug.length===2 && slug[0]==="category")return {category:publicCategories.find(c=>c.slug===slug[1])??notFound()};
  if(slug.length===2 && slug[0]==="author")return {author:authors.find(m=>m.slug===slug[1])??notFound()};notFound();
}
export async function generateMetadata(props:CatalogProps){
  const {article:a,category:c,author:m}=await resolve(props);
  if(a)return publicationMetadata(a.seoTitle??a.title,a.seoDescription??a.excerpt,"/blog/"+a.slug,a.coverImage);
  if(c)return publicationMetadata(c.title+" Articles",c.description,"/blog/category/"+c.slug);
  if(m)return publicationMetadata("Articles by "+m.name,m.bio,"/blog/author/"+m.slug,m.photo);
  return pageMetadata(routes.blog);
}
export default async function Page(props:CatalogProps){const {article,category,author}=await resolve(props);return article?<ArticleDetail a={article}/>:<BlogLanding category={category} author={author}/>;}
