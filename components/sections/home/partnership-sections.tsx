import { Tabs } from "@base-ui/react/tabs";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { engagementModels, exampleTechnologyGroups, principles, processSteps } from "@/data/homepage";
import { technologies } from "@/data/technologies";
import { HomeHeading, HomeIcon, HomeLink } from "./home-ui";

export function WhyChooseUsSection() {
  return (
    <section aria-labelledby="home-principles" className="home-section bg-card">
      <Container wide>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <HomeHeading id="home-principles" label="Why Discounts Pvt. Ltd." title="More Than Development. A Technology Partnership." />
          <ul className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
            {principles.map(({ title, description, icon }) => (
              <li key={title} className="border-l-2 pl-4">
                <span className="mb-3 block text-primary"><HomeIcon name={icon} size={20} /></span>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function TechnologiesSection() {
  const verifiedGroups = new Map<string, string[]>();
  for (const { category, title } of technologies) {
    const items = verifiedGroups.get(category) ?? [];
    items.push(title);
    verifiedGroups.set(category, items);
  }
  const groups = verifiedGroups.size
    ? Array.from(verifiedGroups, ([title, items]) => ({ title, items }))
    : exampleTechnologyGroups;

  return (
    <section aria-labelledby="home-technologies" className="home-section border-y bg-background">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <HomeHeading id="home-technologies" label="Our Technology Stack" title="Built with Modern and Reliable Technologies">
            {verifiedGroups.size ? "Explore technologies by category." : "Explore examples of technologies we can evaluate for your project. The final stack depends on requirements and integrations."}
          </HomeHeading>
          <HomeLink href={routes.technologies} variant="outline">Explore Our Technologies</HomeLink>
        </div>
        <Tabs.Root defaultValue={groups[0].title} className="mt-7 rounded-xl border bg-card">
          <Tabs.List aria-label="Technology categories" className="flex flex-wrap gap-2 border-b p-3">
            {groups.map(({ title }) => (
              <Tabs.Tab key={title} value={title} className="min-h-11 cursor-pointer rounded-lg px-3 text-sm font-semibold text-foreground hover:bg-muted data-active:bg-accent data-active:text-accent-foreground">{title}</Tabs.Tab>
            ))}
          </Tabs.List>
          {groups.map(({ title, items }) => (
            <Tabs.Panel key={title} value={title} className="p-4 sm:p-6">
              <ul className="flex flex-wrap gap-2.5">
                {items.map((item) => <li key={item} className="rounded-lg border bg-background px-3 py-2 text-sm font-medium text-foreground">{item}</li>)}
              </ul>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </Container>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section aria-labelledby="home-process" className="home-section bg-card">
      <Container wide>
        <HomeHeading id="home-process" label="How We Work" title="From Your Vision to a Complete Digital Product" />
        <ol className="mt-8 grid gap-y-0 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-4">
          {processSteps.map(([title, description], index) => (
            <li key={title} className="relative ml-4 border-l py-3 pr-2 pl-7 last:border-l-transparent sm:ml-0 sm:border-t sm:border-l-0 sm:px-0 sm:pt-6">
              <span className="absolute top-3 -left-4 grid size-8 place-items-center rounded-full border bg-accent text-xs font-bold text-accent-foreground sm:-top-4 sm:left-0" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function EngagementSection() {
  return (
    <section aria-labelledby="home-engagement" className="home-section border-y bg-background">
      <Container wide>
        <HomeHeading id="home-engagement" label="Work With Us" title="Flexible Collaboration for Your Business" />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {engagementModels.map(({ title, description, icon }) => (
            <li key={title} className="flex flex-col items-start rounded-xl border bg-card p-5 sm:p-6">
              <span className="mb-4 grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground"><HomeIcon name={icon} /></span>
              <h3 className="text-lg font-bold tracking-tight">{title}</h3>
              <p className="mt-2 mb-2 grow text-sm leading-relaxed text-muted-foreground">{description}</p>
              <HomeLink href={routes.quote} label={`Discuss a project with the ${title} model`}>Discuss This Model</HomeLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
