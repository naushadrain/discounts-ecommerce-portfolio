"use client";
import { useEffect, useState, type ReactNode } from "react";
export interface DirectoryEntry {
  slug:string; keywords:string; facets:Record<string,readonly string[]>; card:ReactNode; deadline?:string;
}
export function useDeadline(deadline?:string) {
  const [expired,setExpired]=useState(false);
  useEffect(()=>{
    if(!deadline)return;
    let timer:ReturnType<typeof setTimeout>;
    function sync() {
      clearTimeout(timer);
      const left=Date.parse(deadline!)-Date.now();
      setExpired(!(left>0));
      if(left>0)timer=setTimeout(sync,Math.min(left,2147483647));
    }
    sync();window.addEventListener("focus",sync);
    return ()=>{clearTimeout(timer);window.removeEventListener("focus",sync);};
  },[deadline]);
  return expired;
}
export function Directory({entries,noun,empty,pageSize}: {entries:DirectoryEntry[];noun:string;empty:string;pageSize?:number}) {
  const [query,setQuery]=useState(""),[filters,setFilters]=useState<Record<string,string>>({}),[limit,setLimit]=useState(pageSize??Infinity);
  const [now,setNow]=useState(0);
  useEffect(()=>{
    let timer:ReturnType<typeof setTimeout>;
    function sync(){clearTimeout(timer);const time=Date.now();setNow(time);
      const next=Math.min(...entries.flatMap(e=>e.deadline && Date.parse(e.deadline)>time?[Date.parse(e.deadline)]:[]));
      if(Number.isFinite(next))timer=setTimeout(sync,Math.min(next-time,2147483647));}
    sync();window.addEventListener("focus",sync);return ()=>{clearTimeout(timer);window.removeEventListener("focus",sync);};
  },[entries]);
  const active=entries.filter(e=>!e.deadline || Date.parse(e.deadline)>now);
  if(!active.length)return <p className="pub-empty">{empty}</p>;
  const facets=[...new Set(active.flatMap(e=>Object.keys(e.facets)))];
  const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible=active.filter(e=>words.every(w=>e.keywords.toLowerCase().includes(w)) && Object.entries(filters).every(([k,v])=>!v || e.facets[k]?.includes(v)));
  return <><div className="pub-filter"><label>Search {noun}<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(pageSize??Infinity);}}/></label>
    {facets.map(f=>{const values=[...new Set(active.flatMap(e=>e.facets[f]??[]))].filter(Boolean).sort();return values.length>0 && <label key={f}>{f}<select value={filters[f]??""} onChange={e=>{setFilters({...filters,[f]:e.target.value});setLimit(pageSize??Infinity);}}><option value="">All</option>{values.map(v=><option key={v}>{v}</option>)}</select></label>;})}</div>
    <div className="pub-count"><p role="status">{visible.length} {noun}</p><button disabled={!query && !Object.values(filters).some(Boolean)} onClick={()=>{setQuery("");setFilters({});setLimit(pageSize??Infinity);}}>Clear filters</button></div>
    {visible.length?<ul className="pub-grid">{visible.slice(0,limit).map(e=><li key={e.slug}>{e.card}</li>)}</ul>:<p className="pub-empty">No matches. Try another search or clear the filters.</p>}
    {pageSize && visible.length>limit && <button className="brand-button mt-4" onClick={()=>setLimit(limit+pageSize)}>Load more {noun}</button>}
    {pageSize && entries.length>pageSize && <noscript><ul>{entries.slice(pageSize).map(e=><li key={e.slug}>{e.card}</li>)}</ul></noscript>}</>;
}
