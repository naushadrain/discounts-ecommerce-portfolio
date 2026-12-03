import { notFound } from "next/navigation";
import { openJobs } from "@/data/jobs";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { CareersLanding, JobPage } from "@/components/sections/publication/careers";
import { publicationMetadata } from "@/lib/publication-metadata";
import type { CatalogProps } from "@/components/shared/catalog-page";
import "@/styles/services.css";
import "@/styles/publication.css";
export const dynamicParams=false;
export function generateStaticParams(){return [{slug:[]},{slug:["internships"]},...openJobs().flatMap(j=>[{slug:[j.slug]},{slug:[j.slug,"apply"]}])];}
async function resolve({params}:CatalogProps){
  const {slug}=await params;
  if(!slug?.length)return {index:routes.careers};
  if(slug.length===1 && slug[0]==="internships")return {index:routes.internships};
  if(slug.length>2 || (slug.length===2 && slug[1]!=="apply"))notFound();
  return {job:openJobs().find(j=>j.slug===slug[0])??notFound(),apply:slug.length===2};
}
export async function generateMetadata(props:CatalogProps){
  const {index,job,apply}=await resolve(props);if(index)return pageMetadata(index);
  return {...publicationMetadata(apply?"Apply for "+job.title:job.seoTitle??job.title,job.seoDescription??job.shortDescription,"/careers/"+job.slug+(apply?"/apply":"")),...(apply && {robots:{index:false,follow:false}})};
}
export default async function Page(props:CatalogProps){const {index,job,apply}=await resolve(props);return index?<CareersLanding internship={index===routes.internships}/>:<JobPage job={job} apply={apply}/>;}
