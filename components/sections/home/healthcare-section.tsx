import { Tabs } from "@base-ui/react/tabs";
import { Check } from "lucide-react";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { healthcareShowcase } from "@/data/homepage";
import { HomeHeading, HomeIcon, HomeLink } from "./home-ui";

export function HealthcareSection() {
  if (!healthcareShowcase.length) return null;
  return (
    <section aria-labelledby="home-healthcare" className="home-healthcare home-section brand-dark text-white">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <HomeHeading id="home-healthcare" label="Healthcare Technology" title="Building the Future of Digital Healthcare" dark>
            We develop connected healthcare solutions that help medical organizations simplify clinical workflows and make their services easier for patients to access.
          </HomeHeading>
          <HomeLink href={routes.healthcare} variant="dark">Explore Healthcare Solutions</HomeLink>
        </div>
        <Tabs.Root defaultValue={healthcareShowcase[0].id} orientation="vertical" className="mt-8 grid min-w-0 gap-4 md:grid-cols-[0.9fr_1.35fr] lg:gap-6">
          <Tabs.List aria-label="Healthcare solutions" className="grid min-w-0 content-start gap-1.5">
            {healthcareShowcase.map(({ id, title, icon }) => (
              <Tabs.Tab key={id} value={id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-left text-sm font-semibold text-white hover:bg-white/10 data-active:border-(--brand-highlight) data-active:bg-white/12">
                <span className="shrink-0 text-(--brand-highlight)"><HomeIcon name={icon} size={19} /></span>
                {title}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {healthcareShowcase.map(({ id, title, description, icon, href, features }) => (
            <Tabs.Panel key={id} value={id} keepMounted className="min-w-0 rounded-xl border border-white/15 bg-(--brand-navy-raised) p-5 sm:p-7 lg:p-9">
              <span className="mb-4 grid size-12 place-items-center rounded-lg bg-white/10 text-(--brand-highlight)"><HomeIcon name={icon} size={26} /></span>
              <h3 className="text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">{title}</h3>
              <p className="mt-2 text-(--brand-on-dark-muted)">{description}</p>
              <ul className="mt-5 grid gap-2.5 text-sm sm:grid-cols-2">
                {features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check className="mt-0.5 shrink-0 text-(--brand-highlight)" size={16} aria-hidden="true" />{feature}</li>)}
              </ul>
              <div className="mt-6"><HomeLink href={href} variant="dark" label={`Explore ${title}`}>Explore This Solution</HomeLink></div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </Container>
    </section>
  );
}
