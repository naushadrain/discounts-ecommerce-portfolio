import type { PublicationImage } from "./content";
import type { ProductSlug } from "./enterprise";
import type { ServiceSlug } from "./service";
export interface ArticleSection {
  id:string; heading:string; paragraphs:readonly string[]; code?:string; image?:PublicationImage;
  table?:{columns:readonly string[];rows:readonly (readonly string[])[]};
}
export interface Article {
  id:string; slug:string; title:string; excerpt:string; categorySlug:string; tags:readonly string[];
  content:readonly ArticleSection[]; authorId?:string; coverImage?:PublicationImage;
  publishedAt?:string; updatedAt?:string; readingTime?:number; references?:readonly {title:string;url:string}[];
  relatedArticleSlugs?:readonly string[]; relatedServiceSlugs?:readonly ServiceSlug[]; relatedProductSlugs?:readonly ProductSlug[];
  isFeatured?:boolean; isPublished:boolean; publicationStatus:"Draft"|"Published"|"Archived";
  seoTitle?:string; seoDescription?:string; seoKeywords?:readonly string[];
}
