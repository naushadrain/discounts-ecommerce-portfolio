import { HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { faqs } from "@/data/faqs";
import { processSteps, exampleTechnologyGroups } from "@/data/homepage";
import { industries } from "@/data/navigation-destinations";
import { services } from "@/data/services";
import { ServiceFilter } from "./service-filter";
import { Band, EngagementBand, HealthcareBand, ServiceCard, ServiceFaq, ServiceHero, ServiceSchema, TrustBand } from "./service-ui";

export function ServicesListing() {
  return <div className="service-page">
    <ServiceSchema/><ServiceHero/>
    <Band id="our-services" label="What we do" title="Complete Technology Solutions Under One Roof">
      <ServiceFilter cards={services.map(service => ({ slug: service.slug, category: service.category, card: <ServiceCard service={service}/> }))}/>
    </Band>
    <HealthcareBand/>
    <Band id="delivery" label="End-to-end development" title="One Delivery Plan, From First Sketch to Release">
      <div className="service-columns">{[
        ["Define the work", "Map journeys, system boundaries and approvals. Agree on a release small enough to test with the people who will use it."],
        ["Build and connect", "Develop the interface and data model together. Integrate external services around clear contracts and recovery paths."],
        ["Release and maintain", "Verify critical journeys, prepare handover notes and agree who owns monitoring and subsequent changes."],
      ].map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
    </Band>
    <Band id="industries" label="Industry applications" title="Software Shaped by the Work It Supports" tone="service-tint">
      <div className="service-industry-list">{industries.map(([slug, title, description]) => <article key={slug}><h3><HomeLink href={routes.industries + "/" + slug}>{title}</HomeLink></h3><p>{description}</p></article>)}</div>
    </Band>
    <Band id="technologies" label="Technology options" title="Choose Tools That Fit the Project">
      <p className="service-lead">These are example tools to evaluate during discovery. The choice depends on the product, integration constraints and operating team.</p>
      <dl className="service-models">{exampleTechnologyGroups.filter(group => ["Frontend", "Backend", "Mobile", "Database", "Cloud & DevOps", "Design"].includes(group.title)).map(group =>
        <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(" · ")}</dd></div>)}</dl>
    </Band>
    <Band id="process" label="Delivery process" title="How a Project Moves Forward" tone="service-tint">
      <ol className="service-process">{processSteps.map(([stage, detail]) => <li key={stage}>{stage}<p>{detail}</p></li>)}</ol>
    </Band>
    <TrustBand/><EngagementBand/><ServiceFaq items={faqs}/>
  </div>;
}
