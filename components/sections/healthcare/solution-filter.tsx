"use client";

import { useState, type ReactNode } from "react";
import { healthcareCategories, type HealthcareContent } from "@/types/healthcare";

export function SolutionFilter({ cards }: { cards: readonly { slug: string; category: HealthcareContent["category"]; card: ReactNode }[] }) {
  const [selected, select] = useState<string>("All Solutions");
  const visible = cards.filter(item => selected === "All Solutions" || item.category === selected);
  return <><div className="service-filters" role="group" aria-label="Healthcare solution categories">{["All Solutions", ...healthcareCategories].map(c =>
    <button key={c} type="button" aria-pressed={c === selected} aria-controls="solution-results" onClick={() => select(c)}>{c}</button>)}</div>
    <p className="mt-4 text-sm text-muted-foreground" role="status">{visible.length} {visible.length === 1 ? "solution" : "solutions"}</p>
    <ul id="solution-results" className="care-catalog">{visible.map(item => <li key={item.slug}>{item.card}</li>)}</ul></>;
}
