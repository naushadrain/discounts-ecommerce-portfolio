import { Check, Cloud, CodeXml, Database, Globe, HeartPulse, Layers, ShoppingCart, Smartphone } from "lucide-react";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { HomeHeading, HomeLink } from "./home-ui";

const expertise = [
  [HeartPulse, "Healthcare Technology"],
  [Globe, "Web Development"],
  [Smartphone, "Mobile Applications"],
  [Layers, "Enterprise Software"],
  [ShoppingCart, "E-commerce Solutions"],
  [Cloud, "Cloud & AI"],
] as const;

export function ExpertiseStrip() {
  return (
    <div className="border-b bg-background">
      <Container wide>
        <ul aria-label="Core expertise" className="grid grid-cols-2 gap-x-3 gap-y-4 py-5 sm:grid-cols-3 lg:grid-cols-6">
          {expertise.map(([Icon, label]) => (
            <li key={label} className="flex items-center gap-2 text-sm leading-snug font-semibold text-foreground">
              <Icon size={18} aria-hidden="true" className="shrink-0 text-primary" />{label}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

const capabilities = [
  "Business-focused technology solutions",
  "Healthcare and medical software expertise",
  "End-to-end product development",
  "Long-term technical support",
];

export function AboutSection() {
  return (
    <section aria-labelledby="home-about" className="home-section bg-card">
      <Container wide>
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <div>
            <HomeHeading id="home-about" label="About Discounts Pvt. Ltd." title="Your Trusted Partner in Digital Transformation">
              Discounts Pvt. Ltd. develops healthcare platforms, business software and digital products. We bring technology, design and business understanding together to build secure, scalable and usable software.
            </HomeHeading>
            <p className="mt-4 leading-relaxed text-muted-foreground">From healthcare organizations and growing startups to established enterprises, we help teams turn complex challenges into practical technology solutions.</p>
            <ul className="my-6 grid gap-2.5 text-sm font-semibold text-foreground sm:grid-cols-2">
              {capabilities.map((capability) => <li key={capability} className="flex items-start gap-2"><Check size={17} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />{capability}</li>)}
            </ul>
            <HomeLink href={routes.about}>Discover Our Company</HomeLink>
          </div>
          <figure className="rounded-2xl border bg-background p-5 sm:p-8">
            <div className="grid gap-2">
              {([
                [CodeXml, "User-facing applications", "Web, mobile and care interfaces"],
                [Layers, "Connected software", "Workflows, APIs and integrations"],
                [Database, "Data & infrastructure", "Storage, cloud and ongoing support"],
              ] as const).map(([Icon, label, detail]) => (
                <div key={label} className="flex items-center gap-3 rounded-xl border bg-card p-3 sm:gap-4 sm:p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><Icon size={20} aria-hidden="true" /></span>
                  <div><p className="text-sm font-bold text-foreground">{label}</p><p className="mt-1 text-sm text-muted-foreground">{detail}</p></div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-sm text-muted-foreground">Product architecture from interface to infrastructure.</figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
