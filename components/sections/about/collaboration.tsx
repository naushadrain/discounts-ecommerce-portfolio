import { Container } from "@/components/shared/container";
import { HomeLink } from "@/components/sections/home/home-ui";
import { routes } from "@/constants";
import { Heading, Points, Section } from "./about-ui";

export function GlobalCollaboration() {
  return <Section id="global-reach" tone="about-dark"><div className="about-split">
    <div><Heading id="global-reach" label="Collaborate with us" title="Technology Without Boundaries">Digital collaboration allows us to explore technology projects with organizations across different locations and industries. We adapt to the project requirements, communication preferences and delivery arrangements.</Heading>
      <div className="mt-6"><HomeLink href={routes.quote} variant="dark">Discuss Your Project</HomeLink></div>
    </div>
    <div className="network-panel"><svg viewBox="0 0 360 82" aria-hidden="true" fill="none">
      <path d="m10 58 66-38 74 42 57-48 75 42 68-36M10 58l140 4 132-6M76 20l131-6 143 6" stroke="currentColor" strokeOpacity=".65"/>
      {[[10,58],[76,20],[150,62],[207,14],[282,56],[350,20]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}
    </svg><Points items={["Remote project collaboration", "Flexible engagement arrangements", "Structured communication", "Digital project management", "Scalable development workflows"]}/></div>
  </div></Section>;
}

export function CareerCta() {
  return <section id="careers" aria-labelledby="careers-title" className="about-careers"><Container>
    <div className="flex flex-wrap items-end justify-between gap-5">
      <Heading id="careers" label="Grow with us" title="Build the Future of Technology With Us">Interested in software development, healthcare innovation and meaningful digital solutions? Explore opportunities to collaborate and grow with Discounts Pvt. Ltd.</Heading>
      <HomeLink href={routes.careers} variant="outline">Explore Careers</HomeLink>
    </div>
  </Container></section>;
}
