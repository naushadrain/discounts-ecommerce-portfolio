import { Tabs } from "@base-ui/react/tabs";
import { HomeLink } from "@/components/sections/home/home-ui";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { healthcareSolutions } from "@/data/healthcare-solutions";
import { audiences, deliverySteps, ecosystem, healthcareFaqs, integrationGroups, privacyTopics, technologyOptions } from "@/data/healthcare-overview";
import { technologies } from "@/data/technologies";
import { Consultation, HealthcareHero, HealthcareProjects, HealthcareSchema, NetworkDiagram, Preview, SolutionCard, solutionUrl } from "./healthcare-ui";
import { SolutionFilter } from "./solution-filter";

const previews = [
  ["Patient App", "patient-preview", "Patients could find a doctor, choose an appointment time and return to the permitted visit summary."],
  ["Doctor App", "doctor-preview", "A clinician workspace could bring scheduled visits, documentation and follow-up tasks into one queue."],
  ["Admin Dashboard", "admin-preview", "Administrative teams could review credential submissions, booking exceptions and settlement records."],
  ["Connected Workflow", "workflow-preview", "A shared appointment reference could connect booking, consultation and authorized access to the completed visit record."],
] as const;

function TelemedicineShowcase() {
  if (!healthcareSolutions.some(s => s.slug === "telemedicine")) return null;
  return <Band id="telemedicine-showcase" label="Featured healthcare solution" title="Bringing Healthcare Closer Through Technology" tone="service-dark">
    <Tabs.Root defaultValue="Patient App"><Tabs.List className="care-tabs" aria-label="Telemedicine interface previews">
      {previews.map(([name]) => <Tabs.Tab key={name} value={name}>{name}</Tabs.Tab>)}</Tabs.List>
      {previews.map(([name, image, description]) => <Tabs.Panel className="care-tab-panel" key={name} value={name}>
        <Preview src={"/images/healthcare/" + image + ".svg"} alt={name + " preview of a telemedicine visit"} caption={name}/>
        <div><h3>{name}</h3><p>{description}</p><HomeLink href={solutionUrl("telemedicine")} variant="dark">Explore Telemedicine Solutions</HomeLink></div>
      </Tabs.Panel>)}
    </Tabs.Root>
  </Band>;
}

export function HealthcareLanding() {
  return <div className="service-page care-page"><HealthcareSchema/><HealthcareHero/>
    <Band id="healthcare-organizations" label="Who we build for" title="Technology Designed Around Healthcare Organizations">
      <dl className="care-audiences">{audiences.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </Band>
    <Band id="healthcare-ecosystem" label="Connected digital healthcare" title="One Connected Ecosystem. Better-Coordinated Healthcare Workflows." tone="service-tint">
      <NetworkDiagram name="Connected Healthcare Platform" groups={ecosystem}/>
    </Band>
    <Band id="healthcare-solutions" label="Our healthcare solutions" title="Complete Digital Solutions for Modern Healthcare">
      <SolutionFilter cards={healthcareSolutions.map(s => ({slug:s.slug,category:s.category,card:<SolutionCard solution={s}/>}))}/>
    </Band>
    <TelemedicineShowcase/>
    {healthcareSolutions.some(s => s.slug === "hospital-management") && <Band id="hospital-showcase" label="Connected hospital operations" title="One Platform for Coordinated Hospital Workflows" tone="service-tint">
      <div className="service-split"><div><p className="service-lead">An encounter can connect reception, outpatient and inpatient departments, doctor schedules, laboratory orders and pharmacy requests. Billing and inventory teams receive the references they need for reconciliation and reporting.</p>
        <HomeLink href={solutionUrl("hospital-management")}>Explore Hospital Management</HomeLink></div>
        <Preview src="/images/healthcare/hospital-management.svg" alt="Hospital workspace organized into eight departmental modules" caption="Hospital administration"/></div>
    </Band>}
    <Band id="healthcare-integrations" label="Connected healthcare systems" title="Designed for Integration and Interoperability">
      <p className="service-lead">Start with the source of each record, the permitted recipient and the event that authorizes exchange. Assess the interfaces each partner actually supports.</p>
      <NetworkDiagram name="Authorized exchange layer" groups={integrationGroups}/>
    </Band>
    <Band id="healthcare-security" label="Responsible healthcare technology" title="Privacy and Security at the Center of Healthcare Software" tone="service-dark">
      <div className="care-security">{privacyTopics.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <p className="service-lead mt-6">Requirements depend on the jurisdiction, organization and clinical use case. For a Nepal-based project, evaluate legal and regulatory requirements with the responsible professionals before implementation.</p>
    </Band>
    <Band id="healthcare-technologies" label="Technical architecture" title="Technology Options for Healthcare Projects">
      <p className="service-lead">These are options for discovery. Evaluate HL7, FHIR and DICOM against partner requirements, and REST APIs or WebRTC against the proposed data or communication flow.</p>
      <dl className="service-models">{technologyOptions.map(([group, tools]) => <div key={group}><dt>{group}</dt><dd>{tools.split(", ").map(name => technologies.find(t => t.title === name)?.title ?? name).join(" · ")}</dd></div>)}</dl>
    </Band>
    <Band id="healthcare-process" label="How we build healthcare technology" title="From Healthcare Requirements to Digital Solutions" tone="service-tint">
      <ol className="service-process">{deliverySteps.map(([name,text]) => <li key={name}>{name}<p>{text}</p></li>)}</ol>
    </Band>
    <Band id="healthcare-benefits" label="Operational benefits" title="What Connected Workflows Can Improve">
      <ul className="care-benefits">{["Coordinate departmental handoffs around a shared encounter.", "Give patients a clearer path to appointments and permitted reports.", "Reduce repetitive entry between authorized systems.", "Make outstanding work and exceptions visible to their owners.", "Adapt modules as a provider’s workflows change."].map(v => <li key={v}>{v}</li>)}</ul>
    </Band>
    <HealthcareProjects/><ServiceFaq items={healthcareFaqs}/><Consultation/>
  </div>;
}
