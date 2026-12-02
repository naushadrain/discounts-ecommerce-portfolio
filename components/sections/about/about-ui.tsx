import type { ReactNode } from "react";
import { Container } from "@/components/shared/container";

export function Section({ id, children, tone = "" }: {
  id: string; children: ReactNode; tone?: string;
}) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className={"about-section " + tone}>
      <Container>{children}</Container>
    </section>
  );
}

export function Heading({ id, label, title, children }: {
  id: string; label: string; title: string; children?: ReactNode;
}) {
  return (
    <header className="about-heading">
      <p className="about-label">{label}</p>
      <h2 id={id + "-title"}>{title}</h2>
      {children && <p className="about-intro">{children}</p>}
    </header>
  );
}

export function Points({ items }: { items: readonly string[] }) {
  return <ul className="about-points">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
