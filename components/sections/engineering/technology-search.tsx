"use client";
import { useState, type ReactNode } from "react";

interface Entry {slug: string; category: string; keywords: string; card: ReactNode}
export function TechnologySearch({entries}: {entries: Entry[]}) {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = entries.filter(e => (!category || category === e.category) && words.every(w => e.keywords.includes(w)));
  return <>
    <div className="eng-filters"><label>Search technologies<input type="search" value={query} placeholder="Name, workflow or use case" aria-controls="technology-results" onChange={e => setQuery(e.target.value)}/></label>
      <label>Category<select value={category} aria-controls="technology-results" onChange={e => setCategory(e.target.value)}><option value="">All Technologies</option>
      {[...new Set(entries.map(e => e.category))].map(c => <option key={c}>{c}</option>)}</select></label></div>
    <div className="eng-count"><p role="status">{visible.length} {visible.length === 1 ? "technology" : "technologies"}</p><button type="button" disabled={!category && !query} onClick={() => {setQuery("");setCategory("");}}>Clear filters</button></div>
    <ul className="service-grid" id="technology-results">{visible.map(e => <li key={e.slug}>{e.card}</li>)}</ul>
    {!visible.length && <p className="service-note">No matching technologies. Try another keyword or clear your filters.</p>}
  </>;
}
