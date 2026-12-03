import Image from "next/image";
import { open } from "node:fs/promises";
import path from "node:path";
import { FileDown, FileText } from "lucide-react";
import { HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { company, publication } from "@/data/company";
import { metrics, partners } from "@/data/home-publication";
import { team } from "@/data/team";
import { Heading, Section } from "./about-ui";

export function CompanyAchievements() {
  const verified = metrics.filter(({ value }) => Number.parseFloat(value.replaceAll(",", "")) > 0);
  if (!verified.length) return null;
  return <Section id="achievements"><Heading id="achievements" label="Company achievements" title="Discounts in Numbers"/>
    <dl className="mt-8 flex flex-wrap gap-9">{verified.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd className="text-4xl font-bold text-primary">{value}</dd></div>)}</dl>
  </Section>;
}

export function LeadershipTeam() {
  if (!team.length) return <Section id="team"><Heading id="team" label="Our people" title="The People Behind the Technology">Explore how software design, engineering and business understanding come together at Discounts.</Heading><HomeLink href={routes.team}>View All Team Members</HomeLink></Section>;
  const members = [...team].sort((a, b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity));
  return <Section id="team"><Heading id="team" label="Our people" title="Meet the People Behind the Technology">Technology is built by people who combine creativity, technical knowledge and a shared commitment to solving meaningful challenges.</Heading>
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{members.map(member => (
      <li key={member.id} className={member.department === "Executive Leadership" ? "rounded-xl border-l-4 border-primary bg-accent p-6 sm:col-span-2" : "rounded-xl border bg-card p-6"}>
        {member.photo && <Image {...member.photo} alt={member.photo.alt} sizes="160px" className="mb-4 size-36 rounded-lg object-cover"/>}
        <h3>{member.name}</h3><p className="font-medium">{[member.role, member.department].filter(Boolean).join(" · ")}</p><p className="mt-3">{member.bio}</p>
        {member.linkedIn && <HomeLink href={member.linkedIn} label={member.name + " on LinkedIn"}>LinkedIn</HomeLink>}
        {member.socialLinks?.map(link => <HomeLink key={link.href} href={link.href} label={member.name + " on " + link.label}>{link.label}</HomeLink>)}
      </li>
    ))}</ul><HomeLink href={routes.team}>View All Team Members</HomeLink>
  </Section>;
}

export function ClientsPartners() {
  if (!partners.length) return null;
  return <Section id="partners"><Heading id="partners" label="Clients & Partners" title="Building Meaningful Technology Relationships"/>
    <ul className="mt-8 flex flex-wrap gap-6">{[...partners].sort((a, b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity)).map(entry =>
      <li key={entry.name} className="rounded-xl border bg-card p-6"><Image {...entry.logo} alt={entry.logo.alt} sizes="140px" className="mb-3 h-14 w-auto object-contain"/>
        {entry.website ? <HomeLink href={entry.website}>{entry.name}</HomeLink> : <strong>{entry.name}</strong>}
        {entry.category && <p>{entry.category}</p>}
      </li>)}</ul>
  </Section>;
}

async function getProfile() {
  const doc = publication.document;
  if (!doc || path.basename(doc.filename) !== doc.filename || !/\.pdf$/i.test(doc.filename)) return null;
  const file = await open(path.join(process.cwd(), "public", "documents", doc.filename), "r").catch(() => null);
  if (!file) return null;
  try {
    const header = Buffer.alloc(5);
    await file.read(header, 0, 5, 0);
    if (header.toString() !== "%PDF-") return null;
    return { ...doc, href: "/documents/" + encodeURIComponent(doc.filename), kb: Math.ceil((await file.stat()).size / 1024) };
  } finally {
    await file.close();
  }
}

export async function CompanyProfile() {
  const doc = await getProfile();
  return <Section id="company-profile" tone="bg-card">
    <div className="profile-panel">
      {doc?.cover ? <Image {...doc.cover} alt={doc.cover.alt} sizes="180px" className="w-44 rounded-lg"/> :
        <div className="profile-cover" aria-hidden="true"><FileText size={38}/><strong>{company.name}</strong><span>Company profile</span></div>}
      <div><Heading id="company-profile" label="Company profile" title={`Discover More About ${company.name}`}>Explore our company introduction, technology capabilities, healthcare solutions and development approach.</Heading>
        {doc ? <div className="mt-5"><p>{doc.title} · PDF · {doc.kb} KB{doc.updatedOn && <> · Updated <time dateTime={doc.updatedOn}>{doc.updatedOn}</time></>}</p>
          <a className="brand-button mt-3 gap-2" href={doc.href} download><FileDown aria-hidden="true" size={18}/>Download company profile</a></div>
          : <HomeLink href={routes.contact}>Contact Us</HomeLink>}
      </div>
    </div>
  </Section>;
}
