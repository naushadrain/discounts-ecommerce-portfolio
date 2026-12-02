"use client";
import { useState, type ReactNode } from "react";
import { productCategories, type CatalogCategory } from "@/types/enterprise";

export function ProductSearch({ entries }: {entries: readonly { slug:string; keywords:string; category:CatalogCategory; card:ReactNode }[]}) {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState<CatalogCategory | "All Solutions">("All Solutions");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = entries.filter(p => (category === "All Solutions" || category === p.category) && words.every(word => p.keywords.includes(word)));
  function reset() { setQuery(""); setCategory("All Solutions"); }
  return <>
    <div className="catalog-search"><label htmlFor="solution-search">Search solutions</label>
      <input id="solution-search" type="search" value={query} placeholder="Search by name, module or workflow" onChange={e => setQuery(e.target.value)} aria-controls="product-results"/>
    </div>
    <div role="group" aria-label="Solution categories" className="service-filters">
      {(["All Solutions",...productCategories] as const).map(c => <button key={c} type="button" aria-pressed={category===c} aria-controls="product-results" onClick={() => setCategory(c)}>{c}</button>)}
    </div>
    <div className="catalog-count"><p role="status">{visible.length} {visible.length===1?"solution":"solutions"}</p>
      <button type="button" onClick={reset} disabled={!query && category==="All Solutions"}>Clear filters</button></div>
    <ul className="service-grid" id="product-results">{visible.map(p => <li key={p.slug}>{p.card}</li>)}</ul>
    {!visible.length && <p className="service-note">No matching solutions. Try a broader term or clear the category filter.</p>}
  </>;
}
