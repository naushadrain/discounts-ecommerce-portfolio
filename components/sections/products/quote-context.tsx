"use client";

import { useSearchParams } from "next/navigation";
import { Container } from "@/components/shared/container";

type Choice = { slug: string; title: string };

export function QuoteContext({ industries, solutions, projects, technologies, engagements }: {
  technologies: Choice[];
  engagements: Choice[];
  projects: Choice[];
  industries: Choice[];
  solutions: Choice[];
}) {
  const params = useSearchParams();
  const industry = industries.find(item => item.slug === params.get("industry"));
  const solution = solutions.find(item => item.slug === params.get("solution"));
  const project = projects.find(item => item.slug === params.get("project"));
  const engineering = [
    ["Technology", technologies.find(t => t.slug === params.get("technology"))?.title],
    ["Engagement", engagements.find(m => m.slug === params.get("engagement"))?.title],
    ["Interest", [
      {slug:"software-architecture",title:"Software architecture"},
      {slug:"software-development",title:"Software development"},
      {slug:"quality-assurance",title:"Quality assurance"},
    ].find(i=>i.slug===params.get("interest"))?.title],
  ].filter(([,value])=>value);
  if (!industry && !solution && !project && !engineering.length) return null;

  return (
    <section aria-labelledby="quote-context" className="py-10">
      <Container>
        <h2 id="quote-context" className="font-heading text-2xl font-semibold">Your project requirements</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {engineering.map(([label,value])=><div key={label}><dt className="text-muted-foreground">{label}</dt><dd>{value}</dd></div>)}
          {project && <div><dt className="text-muted-foreground">Reference project</dt><dd>{project.title}</dd></div>}
          {industry && <div><dt className="text-muted-foreground">Industry</dt><dd>{industry.title}</dd></div>}
          {solution && <div><dt className="text-muted-foreground">Solution</dt><dd>{solution.title}</dd></div>}
        </dl>
      </Container>
    </section>
  );
}
