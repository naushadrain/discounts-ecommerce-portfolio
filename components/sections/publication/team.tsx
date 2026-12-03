import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Band } from "@/components/sections/services/service-ui";
import { team } from "@/data/team";
import { articles } from "@/data/blog";
import { publishedProjects } from "@/data/projects";
import type { StaffProfile } from "@/types/team";
import { Masthead, artwork, Lines, StructuredData } from "./editorial";
import { Directory } from "./directory";

export function ProfessionalLinks({m}:{m:StaffProfile}) {
  const links=[...(m.linkedIn?[{label:"LinkedIn",href:m.linkedIn}]:[]),...m.socialLinks??[]].filter(l=>/^https:\/\//i.test(l.href));
  return <div className="pub-links">{links.map(l=><a key={l.href} href={l.href} aria-label={m.name+" on "+l.label}>{l.label}</a>)}</div>;
}
export function MemberCard({m}:{m:StaffProfile}) {
  return <article className="pub-card">{m.photo && <Image {...m.photo} alt={m.photo.alt} className="pub-portrait"/>}<p className="pub-role">{m.role}</p>
    <h3><Link href={"/team/"+m.slug}>{m.displayName??m.name}</Link></h3><p>{m.bio}</p>{m.isLeadership && <p>{m.specializations?.join(" · ")}</p>}
    <ProfessionalLinks m={m}/><Link href={"/team/"+m.slug}>View profile</Link></article>;
}
export function TeamLanding() {
  const leaders=team.filter(m=>m.isLeadership);
  return <div className="service-page pub-page"><Masthead name="Our Team" path="/team/" label="The people behind the technology" title="Great Technology. Exceptional People." description="Meet the people bringing together technology, creativity and business understanding to build meaningful digital solutions." image={artwork.team} links={[["Meet Our Team","#our-team"],["Join Our Team","/careers"]]}/>
    {!!leaders.length && <Band id="leadership" label="Leadership" title="Leadership That Drives Innovation"><div className="pub-grid">{leaders.map(m=><MemberCard key={m.id} m={m}/>)}</div></Band>}
    <Band id="our-team" label="Team directory" title="Meet the People Building Digital Solutions"><Directory noun="members" empty="Team profiles will appear here as members approve their information for publication." entries={team.map(m=>({slug:m.slug,keywords:[m.name,m.displayName,m.role,m.department,...m.skills??[]].join(" "),facets:{Department:[m.department??"",...(m.isLeadership?["Leadership"]:[])]},card:<MemberCard m={m}/>}))}/></Band>
    <Band id="culture" label="Working together" title="Building Together. Growing Together." tone="service-tint"><p className="service-lead">Software projects bring design, engineering and business decisions together. Explore how a team can review requirements, share feedback and decide when a release is ready.</p><Link href="/development-process">Explore the development process</Link></Band></div>;
}
export function MemberProfile({m}:{m:StaffProfile}) {
  const work=publishedProjects.filter(p=>m.relatedProjectSlugs?.includes(p.slug));
  const writing=articles.filter(a=>a.authorId===m.id || m.relatedArticleSlugs?.includes(a.slug));
  const related=team.filter(other=>other.id!==m.id && m.department && other.department===m.department);
  return <div className="pub-page"><Masthead name={m.name} path={"/team/"+m.slug+"/"} parent={{label:"Our Team",href:"/team"}} label={[m.role,m.department].filter(Boolean).join(" · ")} title={m.name} description={m.bio} image={m.photo}/>
    <StructuredData value={{"@type":"Person",name:m.name,jobTitle:m.role,description:m.bio,image:m.photo?.src}}/>
    <Container><div className="pub-reading">{m.biography && <section><h2>Biography</h2><p>{m.biography}</p></section>}
      <Lines title="Specializations" items={m.specializations}/><Lines title="Technical skills" items={m.skills}/><Lines title="Qualifications" items={m.qualifications}/><Lines title="Certifications" items={m.certifications}/><Lines title="Experience" items={m.professionalExperience}/><Lines title="Responsibilities" items={m.responsibilities}/>
      <ProfessionalLinks m={m}/>{m.professionalEmail && <a href={"mailto:"+m.professionalEmail}>Professional email</a>}
      {!!work.length && <section><h2>Project contributions</h2>{work.map(p=><p key={p.slug}><Link href={"/portfolio/"+p.slug}>{p.title}</Link></p>)}</section>}
      {!!writing.length && <section><h2>Published articles</h2>{writing.map(a=><p key={a.slug}><Link href={"/blog/"+a.slug}>{a.title}</Link></p>)}</section>}
      {!!related.length && <section><h2>Related team members</h2>{related.map(p=><p key={p.id}><Link href={"/team/"+p.slug}>{p.name}</Link></p>)}</section>}</div></Container></div>;
}
