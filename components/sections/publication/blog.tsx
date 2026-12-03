import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Band } from "@/components/sections/services/service-ui";
import { articles, authors, publicCategories, readingMinutes } from "@/data/blog";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/config/site";
import type { Article } from "@/types/blog";
import type { StaffProfile } from "@/types/team";
import { Directory } from "./directory";
import { Masthead, artwork, StructuredData, Lines } from "./editorial";
import { ArticleShare } from "./article-share";
import { ProfessionalLinks } from "./team";

function Byline({a}:{a:Article}) {
  const author=authors.find(m=>m.id===a.authorId);
  return <p>{author && <><Link href={"/blog/author/"+author.slug}>{author.name}</Link> · </>}<time dateTime={a.publishedAt}>{a.publishedAt?.slice(0,10)}</time> · {readingMinutes(a)} min read</p>;
}
function ArticleCard({a}:{a:Article}) {
  return <article className="pub-card">{a.coverImage && <Image {...a.coverImage} alt={a.coverImage.alt}/>}
    <p className="pub-role">{publicCategories.find(c=>c.slug===a.categorySlug)?.title}</p><h3><Link href={"/blog/"+a.slug}>{a.title}</Link></h3><p>{a.excerpt}</p><Byline a={a}/><Link href={"/blog/"+a.slug}>Read article</Link></article>;
}
export function BlogLanding({category,author}:{category?:typeof publicCategories[number];author?:StaffProfile}) {
  const index=!category && !author;
  const list=articles.filter(a=>(!category || a.categorySlug===category.slug) && (!author || a.authorId===author.id));
  const feature=index && list.find(a=>a.isFeatured);
  const title=category?.title??author?.name??"Exploring Technology. Sharing Knowledge.";
  return <div className="service-page pub-page"><Masthead name={category?.title??author?.name??"Blog"} path={category?"/blog/category/"+category.slug+"/":author?"/blog/author/"+author.slug+"/":"/blog/"} parent={!index?{label:"Blog",href:"/blog"}:undefined} label={category?"Article category":author?author.role:"Insights, ideas and innovation"} title={title} description={category?.description??author?.bio??"Discover perspectives on software development, healthcare technology, enterprise systems, digital transformation and modern engineering practices."} image={author?.photo??(index?artwork.blog:undefined)}/>
    {author && <Container><Lines title="Areas of expertise" items={author.specializations}/><ProfessionalLinks m={author}/><Link href={"/team/"+author.slug}>View team profile</Link></Container>}
    {feature && <Band id="featured" label="Editor's selection" title="Featured Article"><ArticleCard a={feature}/></Band>}
    <Band id="articles" label="Insights" title={index?"Latest Articles":"Published Articles"}><Directory noun="articles" empty="There are no published articles yet. Explore the engineering guides while our first articles are under review." pageSize={9} entries={list.map(a=>({slug:a.slug,keywords:[a.title,a.excerpt,...a.tags,...a.content.map(s=>s.heading)].join(" "),facets:{Category:[publicCategories.find(c=>c.slug===a.categorySlug)!.title],Tag:a.tags,Selection:a.isFeatured?["Featured"]:[]},card:<ArticleCard a={a}/>}))}/>
      <div className="pub-links">{publicCategories.filter(c=>c!==category).map(c=><Link key={c.slug} href={"/blog/category/"+c.slug}>{c.title}</Link>)}<Link href="/technologies">Explore engineering guides</Link></div></Band></div>;
}
export function ArticleDetail({a}:{a:Article}) {
  const author=authors.find(m=>m.id===a.authorId),category=publicCategories.find(c=>c.slug===a.categorySlug)!;
  const related=articles.filter(b=>b.id!==a.id && (a.relatedArticleSlugs?.includes(b.slug)||b.categorySlug===a.categorySlug)).slice(0,4);
  const links=[...services.filter(s=>a.relatedServiceSlugs?.includes(s.slug)).map(s=>[s.title,"/services/"+s.slug]),...products.filter(p=>a.relatedProductSlugs?.includes(p.slug)).map(p=>[p.title,"/products/"+p.slug])];
  return <div className="pub-page"><Masthead name={a.title} path={"/blog/"+a.slug+"/"} parent={{label:"Blog",href:"/blog"}} label={category.title} title={a.title} description={a.excerpt} image={a.coverImage}/>
    <StructuredData value={{"@type":"BlogPosting",headline:a.title,description:a.excerpt,datePublished:a.publishedAt,dateModified:a.updatedAt??a.publishedAt,author:author?{"@type":"Person",name:author.name}:undefined,image:a.coverImage?.src,url:site.url?new URL("/blog/"+a.slug+"/",site.url).href:undefined}}/>
    <Container><article className="pub-reading"><Byline a={a}/>{a.updatedAt && <p>Updated <time dateTime={a.updatedAt}>{a.updatedAt.slice(0,10)}</time></p>}<Link href={"/blog/category/"+category.slug}>{category.title}</Link>
    <nav aria-label="Table of contents"><h2>In this article</h2><ol>{a.content.map(s=><li key={s.id}><a href={"#"+s.id}>{s.heading}</a></li>)}</ol></nav>
    {a.content.map(s=><section key={s.id} id={s.id}><h2>{s.heading}</h2>{s.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{s.image && <Image {...s.image} alt={s.image.alt}/>}
      {s.code && <pre><code>{s.code}</code></pre>}{s.table && <div className="pub-table" tabIndex={0} role="region" aria-label={s.heading}><table><thead><tr>{s.table.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{s.table.rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>}</section>)}
    {!!a.references?.length && <section><h2>References</h2><ul>{a.references.filter(r=>/^https:\/\//i.test(r.url)).map(r=><li key={r.url}><a href={r.url}>{r.title}</a></li>)}</ul></section>}
    {author && <section><h2>About {author.name}</h2><p>{author.bio}</p><Link href={"/blog/author/"+author.slug}>More by {author.name}</Link></section>}
    <ArticleShare title={a.title}/>
    {!!related.length && <section><h2>Related articles</h2>{related.map(b=><p key={b.id}><Link href={"/blog/"+b.slug}>{b.title}</Link></p>)}</section>}
    {!!links.length && <section><h2>Related capabilities</h2>{links.map(([name,path])=><p key={path}><Link href={path}>{name}</Link></p>)}</section>}</article></Container></div>;
}
