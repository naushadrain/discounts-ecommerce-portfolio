import Link from "next/link";
import { ArrowUpRight, CalendarDays, FileText, HeartPulse, LockKeyhole, MonitorCheck, ScanFace, Video } from "lucide-react";
import { HomeIcon, HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { expertise } from "@/data/company";
import { healthcare } from "@/data/navigation-destinations";
import { principles, processSteps } from "@/data/homepage";
import { Heading, Points, Section } from "./about-ui";

export function HealthcareExpertise() {
  return (
    <Section id="healthcare-expertise" tone="about-dark">
      <div className="about-split">
        <div>
          <Heading id="healthcare-expertise" label="Our specialization" title="Technology for a Healthier, More Connected World">We focus on developing healthcare technology solutions that support connected care, efficient clinical workflows and accessible digital health experiences.</Heading>
          <Points items={[...healthcare.map(([, title]) => title), "Appointment and consultation systems", "Healthcare data integration"]}/>
          <HomeLink href={routes.healthcare} variant="dark">Explore Healthcare Solutions</HomeLink>
        </div>
        <figure className="care-visual">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4"><HeartPulse aria-hidden="true"/> <strong>Consultation workspace</strong></div>
          <div className="care-screen"><Video aria-hidden="true" size={44}/><span>Virtual consultation</span>
            <svg aria-hidden="true" viewBox="0 0 280 44"><path d="M0 26h55l8-10 9 21 12-33 10 22h42l7-8 8 14 8-22 11 16h110" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
          </div>
          <ul>{([[CalendarDays, "Appointment", "Schedule and check-in"], [FileText, "Clinical record", "Visit notes and follow-up"]] as const).map(([Icon, title, detail]) =>
            <li key={title}><Icon aria-hidden="true"/><div><strong>{title}</strong><span>{detail}</span></div></li>)}</ul>
          <figcaption>Illustrative healthcare interface</figcaption>
        </figure>
      </div>
    </Section>
  );
}

export function CompanyCapabilities() {
  return (
    <Section id="our-expertise" tone="bg-card">
      <Heading id="our-expertise" label="Our capabilities" title="Complete Technology Expertise Under One Roof"/>
      <div className="expertise-grid">{expertise.map(({ title, focus, items, service }) => (
        <article key={title}><h3><Link href={service ? routes.services + "/" + service : routes.healthcare}>{title}<ArrowUpRight size={20} aria-hidden="true"/></Link></h3>
          <p>{focus}</p><Points items={items}/></article>
      ))}</div>
      <HomeLink href={routes.services}>Discover All Services</HomeLink>
    </Section>
  );
}

export function WhyChooseUs() {
  const advantages = [...principles,
    { title: "End-to-End Development", description: "Planning, design, development, deployment and maintenance in one project lifecycle.", icon: "code" },
    { title: "Flexible Engagement", description: "Development arrangements shaped around the scope, schedule and collaboration your project needs.", icon: "handshake" },
  ] as const;
  return (
    <Section id="why-choose-us">
      <div className="about-split items-start">
        <div className="approach-panel"><Heading id="why-choose-us" label="Why Discounts Pvt. Ltd." title="Your Technology Partner, Beyond Development">We approach software development as a collaboration focused on solving business challenges, creating better experiences and supporting long-term digital growth.</Heading>
          <svg aria-hidden="true" viewBox="0 0 310 82" fill="none"><path d="M0 60h48l40-40h100l38 40h84M0 72h54l40-40h88l38 40h90M0 48h42L82 8h112l38 40h78" stroke="currentColor"/></svg>
        </div>
        <ul className="advantage-list">{advantages.map(({ title, description, icon }) => <li key={title}><HomeIcon name={icon}/><div><h3>{title}</h3><p>{description}</p></div></li>)}</ul>
      </div>
    </Section>
  );
}

export function DevelopmentProcess() {
  return (
    <Section id="development-process" tone="bg-card border-y">
      <Heading id="development-process" label="How we work" title="A Structured Approach to Building Better Software"/>
      <ol className="process-track">{processSteps.map(([title, detail], i) =>
        <li key={title}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>
    </Section>
  );
}

export function QualitySecurity() {
  return (
    <Section id="quality-security" tone="border-y">
      <Heading id="quality-security" label="Built with responsibility" title="Quality, Security and Reliability by Design">In healthcare projects, we consider who needs access to sensitive information, what they need to see and how to test those boundaries.</Heading>
      <div className="quality-grid">{([
        [LockKeyhole, "Architecture & access", ["Secure software architecture", "Role-based access control", "Data protection considerations"]],
        [ScanFace, "People & privacy", ["Privacy-conscious development", "Accessibility and usability", "Systematic quality assurance"]],
        [MonitorCheck, "Software lifecycle", ["Maintainable code", "Performance optimization", "Continuous software improvements"]],
      ] as const).map(([Icon, title, items]) => <article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><Points items={items}/></article>)}</div>
    </Section>
  );
}
