"use client";
import { useState, type ReactNode } from "react";

export interface FilterEntry {
  slug: string;
  keywords: string;
  groups: readonly string[];
  technologies: readonly string[];
  card: ReactNode;
}
export function ProjectFilter({ entries, options, byIndustry }: {
  entries: FilterEntry[]; options: readonly string[]; byIndustry: boolean;
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const [tech, setTech] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = entries.filter(e => (!group || e.groups.includes(group)) && (!tech || e.technologies.includes(tech)) && words.every(w => e.keywords.includes(w)));
  const technologies = [...new Set(entries.flatMap(e => e.technologies))].sort();
  return <>
    <div className="work-filters">
      <label>Search projects<input type="search" placeholder="Title, workflow or technology" value={query} onChange={e => setQuery(e.target.value)} aria-controls="work-results"/></label>
      <label>{byIndustry ? "Industry" : "Category"}<select value={group} onChange={e => setGroup(e.target.value)} aria-controls="work-results">
        <option value="">{byIndustry ? "All industries" : "All Projects"}</option>{options.map(o => <option key={o}>{o}</option>)}</select></label>
      {byIndustry && <label>Technology<select value={tech} onChange={e => setTech(e.target.value)} aria-controls="work-results"><option value="">All technologies</option>{technologies.map(t => <option key={t}>{t}</option>)}</select></label>}
    </div>
    <div className="work-count"><p role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      <button disabled={!query && !group && !tech} onClick={() => {setQuery(""); setGroup(""); setTech("");}}>Clear filters</button></div>
    <ul id="work-results" className="work-grid">{visible.map(e => <li key={e.slug}>{e.card}</li>)}</ul>
    {!visible.length && <p className="service-note">No projects match these filters. Try another keyword or clear your selections.</p>}
  </>;
}
