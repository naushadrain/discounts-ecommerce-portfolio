import { HeroSection } from "@/components/sections/home/hero-section";
import { AboutSection, ExpertiseStrip } from "@/components/sections/home/overview-sections";
import { IndustriesSection, ServicesSection, SolutionsSection } from "@/components/sections/home/offering-sections";
import { HealthcareSection } from "@/components/sections/home/healthcare-section";
import { EngagementSection, ProcessSection, TechnologiesSection, WhyChooseUsSection } from "@/components/sections/home/partnership-sections";
import { AchievementsSection, InsightsSection, PartnersSection, PortfolioSection, TeamSection, TestimonialsSection } from "@/components/sections/home/published-sections";
import { FaqSection } from "@/components/sections/home/faq-section";
import { pageContent, pageMetadata } from "@/config/seo";
import { site } from "@/config/site";
import { routes } from "@/constants";
import "@/styles/home.css";

const homepageMetadata = pageMetadata(routes.home);
export const metadata = {
  ...homepageMetadata,
  title: { absolute: pageContent[routes.home].title },
};

function HomeStructuredData() {
  const origin = site.url?.href;
  const organizationId = origin ? `${origin}#organization` : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        url: origin,
        logo: site.url ? new URL(site.brand.logoPath, site.url).href : undefined,
        description: homepageMetadata.description,
      },
      {
        "@type": "WebSite",
        name: site.name,
        url: origin,
        publisher: organizationId ? { "@id": organizationId } : { "@type": "Organization", name: site.name },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <HeroSection />
      <ExpertiseStrip />
      <AboutSection />
      <ServicesSection />
      <HealthcareSection />
      <SolutionsSection />
      <IndustriesSection />
      <PortfolioSection />
      <WhyChooseUsSection />
      <TechnologiesSection />
      <ProcessSection />
      <EngagementSection />
      <AchievementsSection />
      <PartnersSection />
      <TestimonialsSection />
      <TeamSection />
      <InsightsSection />
      <FaqSection />
    </>
  );
}
