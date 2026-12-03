import { contentMetadata } from "@/config/seo";
import { site } from "@/config/site";
import type { PublicationImage } from "@/types/content";
export function publicationMetadata(title:string,description:string,path:string,image?:PublicationImage) {
  const base=contentMetadata(title,description,path);
  if(!image || !site.url)return base;
  const images=[{url:new URL(image.src,site.url).href,alt:image.alt,width:image.width,height:image.height}];
  return {...base,openGraph:{...base.openGraph,images},twitter:{...base.twitter,card:"summary_large_image" as const,images}};
}
