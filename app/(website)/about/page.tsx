import { AboutHero } from "@/components/sections/about/about-hero";
import { CompanyOverview, OurStory, MissionVision, CoreValues, CompanyCulture } from "@/components/sections/about/company-identity";
import { HealthcareExpertise, CompanyCapabilities, WhyChooseUs, DevelopmentProcess, QualitySecurity } from "@/components/sections/about/company-expertise";
import { CompanyAchievements, LeadershipTeam, ClientsPartners, CompanyProfile } from "@/components/sections/about/company-publications";
import { GlobalCollaboration, CareerCta } from "@/components/sections/about/collaboration";
import { site } from "@/config/site";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/about.css";

export const metadata = pageMetadata(routes.about);

export default function AboutPage() {
  const url = site.url && new URL("/about/", site.url).href;
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Us | " + site.name,
    description: metadata.description,
    url,
    about: site.url ? { "@id": site.url.href + "#organization" } : { "@type": "Organization", name: site.name },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url?.href ?? "/" },
        { "@type": "ListItem", position: 2, name: "About Us", item: url ?? "/about/" },
      ],
    },
  };
  return <div className="about-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>
    <AboutHero />
    <CompanyOverview />
    <OurStory />
    <MissionVision />
    <CoreValues />
    <HealthcareExpertise />
    <CompanyCapabilities />
    <WhyChooseUs />
    <DevelopmentProcess />
    <CompanyAchievements />
    <LeadershipTeam />
    <CompanyCulture />
    <ClientsPartners />
    <QualitySecurity />
    <GlobalCollaboration />
    <CompanyProfile />
    <CareerCta />
  </div>;
}
