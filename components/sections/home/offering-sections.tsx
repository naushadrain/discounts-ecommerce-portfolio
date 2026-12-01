import Link from "next/link";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { businessSolutions, homeIndustries, homeServices } from "@/data/homepage";
import { HomeHeading, HomeIcon, HomeLink } from "./home-ui";

export function ServicesSection() {
  return (
    <section aria-labelledby="home-services" className="home-section border-y bg-background">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <HomeHeading id="home-services" label="Our Services" title="Complete Technology Solutions for Modern Businesses">
            From initial concept to deployment and ongoing support, we provide technology services designed around your business requirements.
          </HomeHeading>
          <HomeLink href={routes.services} variant="outline">View All Services</HomeLink>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {homeServices.map(({ title, description, icon, href }, index) => (
            <li key={href} className={`flex min-w-0 flex-col items-start rounded-xl border p-5 transition-[border-color,box-shadow] hover:border-primary/45 hover:shadow-md motion-reduce:transition-none ${index === 0 ? "bg-accent/45" : "bg-card"}`}>
              <span className="mb-4 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"><HomeIcon name={icon} /></span>
              <h3 className="text-lg leading-tight font-bold tracking-tight">{title}</h3>
              <p className="mt-2 mb-2 grow text-sm leading-relaxed text-muted-foreground">{description}</p>
              <HomeLink href={href} label={`Learn more about ${title}`}>Learn More</HomeLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function SolutionsSection() {
  return (
    <section aria-labelledby="home-solutions" className="home-section bg-card">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <HomeHeading id="home-solutions" label="Our Solutions" title="Powerful Software for Real Business Challenges">
            Explore custom development options for commerce, operations and business automation. Features are scoped around your requirements.
          </HomeHeading>
          <HomeLink href={routes.products} variant="outline">View All Solutions</HomeLink>
        </div>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {businessSolutions.map(({ title, description, icon, href, features }) => (
            <li key={href} className="grid grid-cols-[auto_1fr] gap-x-4 rounded-xl border bg-background p-4 sm:p-5">
              <div className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"><HomeIcon name={icon} /></div>
              <div className="min-w-0">
                <h3 className="text-lg leading-tight font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Example capabilities">
                  {features.map((feature) => <li key={feature} className="rounded-full border bg-card px-2.5 py-1 text-xs font-semibold text-muted-foreground">{feature}</li>)}
                </ul>
                <HomeLink href={href} label={`Explore ${title}`}>Explore Solution</HomeLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section aria-labelledby="home-industries" className="home-section border-y bg-background">
      <Container wide>
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div>
            <HomeHeading id="home-industries" label="Industries We Serve" title="Technology Solutions Across Industries">
              Explore how software can address the priorities and workflows of different industries.
            </HomeHeading>
            <div className="mt-5"><HomeLink href={routes.industries} variant="outline">View All Industries</HomeLink></div>
          </div>
          <ul className="grid overflow-hidden rounded-xl border bg-card sm:grid-cols-2">
            {homeIndustries.map(({ title, description, href, icon }) => (
              <li key={href} className="border-b last:border-b-0 sm:odd:border-r sm:nth-last-2:border-b-0">
                <Link href={href} className="flex h-full gap-3 p-4 hover:bg-muted focus-visible:outline-offset-[-3px]">
                  <span className="mt-0.5 shrink-0 text-primary"><HomeIcon name={icon} size={19} /></span>
                  <div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-sm leading-snug text-muted-foreground">{description}</p></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
