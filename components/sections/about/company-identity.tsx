import { Award, Blocks, BriefcaseBusiness, CodeXml, Eye, Handshake, HeartPulse, Lightbulb, Network, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";
import { HomeLink } from "@/components/sections/home/home-ui";
import { company } from "@/data/company";
import { routes } from "@/constants";
import { Heading, Points, Section } from "./about-ui";

export function CompanyOverview() {
  return (
    <Section id="company-overview" tone="bg-card">
      <div className="about-split">
        <div>
          <Heading id="company-overview" label="Who we are" title="Building Technology That Makes a Difference">{company.introduction}</Heading>
          <div className="about-copy">
            <p>{company.description}</p>
            <p>Our capabilities cover websites, mobile applications, healthcare platforms, enterprise software and connected digital ecosystems designed around the requirements of each business.</p>
            <p>Our approach combines technical knowledge, creative problem-solving and business understanding to deliver technology that is useful, maintainable and ready for future growth.</p>
          </div>
          <HomeLink href={routes.services}>Explore our services</HomeLink>
        </div>
        <figure className="overview-map">
          <Network size={52} strokeWidth={1.3} aria-hidden="true"/>
          <figcaption>How we connect technology to business</figcaption>
          <ul>{([
            [HeartPulse, "Healthcare-focused technology"], [CodeXml, "End-to-end software development"],
            [BriefcaseBusiness, "Business-oriented digital solutions"], [Blocks, "Scalable application architecture"],
          ] as const).map(([Icon, title]) => <li key={title}><Icon aria-hidden="true"/>{title}</li>)}</ul>
        </figure>
      </div>
    </Section>
  );
}

export function OurStory() {
  return (
    <Section id="our-story" tone="border-y">
      <div className="about-split">
        <Heading id="our-story" label="Our story" title="A Vision for a More Connected Digital Future" />
        <div className="about-prose">
          <p>We believe technology should simplify challenges, create opportunities and improve everyday experiences.</p>
          <p>That belief connects our work in healthcare and business software. A clinician needs the right information during a consultation. A retailer needs stock and orders to agree. Both need software that fits the way people work.</p>
          <p>We start by understanding that work. The needs of the people using the system guide what we design, how we connect it and what we build first.</p>
        </div>
      </div>
    </Section>
  );
}

const purposeIcons = [Target, Eye, Handshake];
const valueIcons = [Lightbulb, ShieldCheck, Award, Users, Handshake, TrendingUp];

export function MissionVision() {
  return (
    <Section id="mission-vision" tone="bg-card">
      <Heading id="mission-vision" label="Our purpose" title="Guided by Purpose. Driven by Innovation." />
      <p className="mt-3 text-sm text-muted-foreground">Proposed company statements, pending approval.</p>
      <div className="purpose-grid">
        {company.purpose.map(([title, description], i) => {
          const Icon = purposeIcons[i];
          return <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>;
        })}
      </div>
    </Section>
  );
}

export function CoreValues() {
  return (
    <Section id="core-values">
      <Heading id="core-values" label="What we believe in" title="The Principles Behind Everything We Build"/>
      <ul className="value-grid">{company.values.map(([title, description], i) => {
        const Icon = valueIcons[i];
        return <li key={title}><Icon aria-hidden="true"/><div><h3>{title}</h3><p>{description}</p></div></li>;
      })}</ul>
    </Section>
  );
}

export function CompanyCulture() {
  return (
    <Section id="culture" tone="bg-card">
      <div className="about-split">
        <Heading id="culture" label="Our culture" title="Creating an Environment Where Ideas Grow">We believe a strong technology culture encourages learning, collaboration, creativity and responsible problem-solving.</Heading>
        <div className="about-prose"><p>Open communication makes room for questions early in a project. Design reviews, shared decisions and feedback give people a way to learn together as the work evolves.</p>
          <Points items={["Collaborative problem-solving", "Continuous learning", "Creative thinking", "Responsible development", "Professional growth", "Respectful communication"]}/>
        </div>
      </div>
    </Section>
  );
}
