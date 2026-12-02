"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { categories, type ServiceCategory } from "@/types/service";

export function ServiceFilter({ cards }: { cards: readonly { slug: string; category: ServiceCategory; card: ReactNode }[] }) {
  const [selected, setSelected] = useState<ServiceCategory | "All Services">("All Services");
  const visible = cards.filter(item => selected === "All Services" || item.category === selected);
  return <>
    <div className="service-filters" role="group" aria-label="Filter services by category">
      {(["All Services", ...categories] as const).map(category =>
        <button key={category} type="button" aria-pressed={selected === category} aria-controls="service-results" onClick={() => setSelected(category)}>{category}</button>)}
    </div>
    <p role="status" className="mt-4 text-sm text-muted-foreground">{visible.length} services</p>
    <ul id="service-results" className="service-grid">{visible.map(item => <li key={item.slug}>{item.card}</li>)}</ul>
    {!visible.length && <p>No services are currently listed in this category.</p>}
  </>;
}
