import Image from "next/image";
import { Container } from "@/components/shared/container";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { HomeLink } from "@/components/sections/home/home-ui";
import { site } from "@/config/site";
import type { PublicationImage } from "@/types/content";

export function StructuredData({value}: {value:object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org",...value}).replace(/</g,"\\u003c")}}/>;
}
export function Masthead({name,path,parent,label,title,description,image,links=[]}:{
  name:string;path:string;parent?:{label:string;href:string};label:string;title:string;description:string;image?:PublicationImage;
  links?:readonly (readonly [string,string])[];
}) {
  const crumbs=[{name:"Home",path:"/"},...(parent?[{name:parent.label,path:parent.href}]:[]),{name,path}];
  return <header className="pub-hero"><Container wide><Breadcrumb current={name} parent={parent}/>
    <StructuredData value={{"@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c.name,item:site.url?new URL(c.path,site.url).href:c.path}))}}/>
    <div className={image?"pub-split":"pub-intro"}><div><p className="service-label">{label}</p><h1>{title}</h1><p className="service-lead">{description}</p>
    {!!links.length && <div className="service-actions">{links.map(([text,href],i)=><HomeLink key={href} href={href} variant={i?"outline":"primary"}>{text}</HomeLink>)}</div>}</div>
    {image && <Image {...image} alt={image.alt} sizes="(min-width: 992px) 48vw, 92vw" loading="eager"/>}</div></Container></header>;
}
export const artwork={
  team:{src:"/images/team/studio.svg",alt:"Illustration of a shared design table with laptops and notebooks",width:640,height:400},
  careers:{src:"/images/careers/path.svg",alt:"Illustrated steps connecting a project brief to a review",width:640,height:400},
  blog:{src:"/images/blog/journal.svg",alt:"Illustration of an open editorial notebook",width:640,height:400},
};
export function Lines({title,items}:{title:string;items?:readonly string[]}) {
  return items?.length?<section className="pub-block"><h2>{title}</h2><ul>{items.map(s=><li key={s}>{s}</li>)}</ul></section>:null;
}
