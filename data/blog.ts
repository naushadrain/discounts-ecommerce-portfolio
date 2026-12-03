import "server-only";
import { articleDrafts } from "./blog-drafts";
import { blogCategories } from "./blog-categories";
import { team } from "./team";
import type { Article } from "@/types/blog";
const records: readonly Article[] = articleDrafts;
export const articles = records.filter(a=>a.isPublished && a.publicationStatus==="Published" && a.publishedAt &&
  Date.parse(a.publishedAt)<=Date.now() && blogCategories.some(c=>c.slug===a.categorySlug))
  .sort((a,b)=>Date.parse(b.publishedAt!)-Date.parse(a.publishedAt!));
export const publicCategories=blogCategories.filter(c=>articles.some(a=>a.categorySlug===c.slug));
export const authors=team.filter(m=>articles.some(a=>a.authorId===m.id));
export function readingMinutes(a:Article) {
  return a.readingTime ?? Math.max(1,Math.ceil(a.content.flatMap(s=>s.paragraphs).join(" ").split(/\s+/).length/200));
}
