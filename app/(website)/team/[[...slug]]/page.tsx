import { notFound } from "next/navigation";
import { team } from "@/data/team";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import { MemberProfile, TeamLanding } from "@/components/sections/publication/team";
import { publicationMetadata } from "@/lib/publication-metadata";
import type { CatalogProps } from "@/components/shared/catalog-page";
import "@/styles/services.css";
import "@/styles/publication.css";
export const dynamicParams=false;
export function generateStaticParams(){return [{slug:[]},...team.map(m=>({slug:[m.slug]}))];}
async function member({params}:CatalogProps){const {slug}=await params;if(!slug?.length)return;return (slug.length===1 && team.find(m=>m.slug===slug[0])) || notFound();}
export async function generateMetadata(props:CatalogProps){const m=await member(props);return m?publicationMetadata(m.seoTitle??m.name,m.seoDescription??m.bio,"/team/"+m.slug,m.photo):pageMetadata(routes.team);}
export default async function Page(props:CatalogProps){const m=await member(props);return m?<MemberProfile m={m}/>:<TeamLanding/>;}
