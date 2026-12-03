import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Band, ServiceFaq } from "@/components/sections/services/service-ui";
import { openJobs } from "@/data/jobs";
import type { Job } from "@/types/job";
import { Masthead, artwork, StructuredData, Lines } from "./editorial";
import { ApplicationAccess } from "./applications";
import { Directory } from "./directory";
import { site } from "@/config/site";

const stages=["Application submission","Application review","Initial discussion","Technical assessment, when applicable","Final interview","Offer and onboarding"];
function Jobs({jobs}:{jobs:readonly Job[]}) {
  return <Directory noun="positions" empty="There are currently no open positions. Please check back for future opportunities." entries={jobs.map(j=>({
    slug:j.slug,keywords:[j.title,j.department,j.shortDescription,...j.technicalSkills??[]].join(" "),deadline:j.applicationDeadline,
    facets:{Department:[j.department],"Employment type":[j.employmentType],"Experience level":[j.experienceLevel??""],Workplace:[j.workplaceType??""],Location:[j.location??""]},
    card:<article className="pub-card"><p className="pub-role">{j.department}</p><h3><Link href={"/careers/"+j.slug}>{j.title}</Link></h3><p>{[j.employmentType,j.workplaceType,j.location].filter(Boolean).join(" · ")}</p><p>{j.shortDescription}</p>
      {j.experienceRequirements && <p>{j.experienceRequirements}</p>}{j.applicationDeadline && <p>Apply before <time>{j.applicationDeadline}</time></p>}<Link href={"/careers/"+j.slug}>View job details</Link></article>
  }))}/>;
}
export function CareersLanding({internship=false}:{internship?:boolean}) {
  const jobs=openJobs().filter(j=>!internship || j.employmentType==="Internship");
  return <div className="service-page pub-page"><Masthead name={internship?"Internships":"Careers"} path={internship?"/careers/internships/":"/careers/"} parent={internship?{label:"Careers",href:"/careers"}:undefined} label={internship?"Internship opportunities":"Build your future with us"} title={internship?"Start Your Technology Journey.":"Build Meaningful Technology. Grow Your Career."}
    description={internship?"Explore potential learning paths in engineering, design and software quality. Confirmed internship opportunities and their eligibility criteria appear here when available.":"Explore opportunities to contribute to software engineering, healthcare technology, digital innovation and business transformation."} image={artwork.careers} links={internship?[["Explore Internship Positions","#open-positions"]]:[["Explore Open Positions","#open-positions"],["Explore Internships","/careers/internships"]]}/>
    <Band id="open-positions" label={internship?"Internship listings":"Recruitment"} title={internship?"Available Internship Positions":"Open Positions"}><Jobs jobs={jobs}/></Band>
    <Band id="learning" label={internship?"Learning paths":"Project perspectives"} title={internship?"Explore Potential Learning Areas":"Grow Through Meaningful Work"} tone="service-tint"><div className="service-split"><p className="service-lead">{internship?"A learning plan might follow a feature from a Next.js interface to a Laravel endpoint, or focus on mobile design and software testing. Each published position specifies its scope and eligibility.":"Explore how design, engineering and business decisions come together in a project. The portfolio illustrates the kinds of problems a technical role can involve."}</p><div className="pub-links"><Link href="/portfolio">Explore the portfolio</Link><Link href="/development-process">Development process</Link></div></div></Band>
    <Band id="recruitment" label="Proposed recruitment process" title="From Application to Onboarding"><p className="service-lead">The steps depend on the position. Its listing gives the application instructions and any assessment requirements.</p><ol className="service-process">{stages.map(s=><li key={s}>{s}</li>)}</ol></Band>
    {internship && <ServiceFaq items={[{question:"Who can apply?",answer:"Each confirmed opening lists the skills, eligibility criteria and documents needed."},{question:"How do I apply?",answer:"Open a published internship listing and follow its approved application instructions. Availability, duration and terms are confirmed for each role."}]}/>}</div>;
}
export function JobPage({job:j,apply=false}:{job:Job;apply?:boolean}) {
  const endpoint=process.env.RECRUITMENT_APPLICATION_ENDPOINT;
  const url=endpoint && URL.canParse(endpoint)?new URL(endpoint):undefined;
  const secure=url?.protocol==="https:" && !url.username && !url.password && !url.search && !url.hash?url.href:undefined;
  const related=openJobs().filter(other=>other.slug!==j.slug && other.department===j.department);
  return <div className="pub-page"><Masthead name={apply?"Application":j.title} path={"/careers/"+j.slug+(apply?"/apply/":"/")} parent={apply?{label:j.title,href:"/careers/"+j.slug}:{label:"Careers",href:"/careers"}} label={j.department} title={apply?"Apply for "+j.title:j.title} description={j.shortDescription}/>
    {!apply && <StructuredData value={{"@type":"JobPosting",title:j.title,description:j.overview??j.shortDescription,datePosted:j.publishedAt,validThrough:j.applicationDeadline,hiringOrganization:{"@type":"Organization",name:site.name},employmentType:{"Full-time":"FULL_TIME","Part-time":"PART_TIME","Contract":"CONTRACTOR","Internship":"INTERN"}[j.employmentType],jobLocation:j.location?{"@type":"Place",address:j.location}:undefined,jobLocationType:j.workplaceType==="Remote"?"TELECOMMUTE":undefined}}/>}
    <Container><div className="pub-reading">{!apply && <><h2>Position overview</h2><p>{[j.employmentType,j.workplaceType,j.location,j.experienceLevel].filter(Boolean).join(" · ")}</p><p>{j.overview}</p><p>{j.experienceRequirements}</p>
      <Lines title="Responsibilities" items={j.responsibilities}/><Lines title="Required qualifications" items={j.requiredQualifications}/><Lines title="Preferred qualifications" items={j.preferredQualifications}/><Lines title="Technical skills" items={j.technicalSkills}/><Lines title="Benefits" items={j.benefits}/>
      {j.salaryRange && <p>Salary range · {j.salaryRange} {j.currency}</p>}{j.applicationDeadline && <p>Apply before <time>{j.applicationDeadline}</time></p>}</>}
      <h2>Application instructions</h2><ApplicationAccess job={j} apply={apply} endpoint={apply && j.applicationMethod==="online"?secure:undefined}/>
      {!apply && related.length>0 && <><h2>Related open positions</h2><Jobs jobs={related}/></>}</div></Container></div>;
}
