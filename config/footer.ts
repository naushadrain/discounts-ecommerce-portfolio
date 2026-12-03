import { routes } from "@/constants";
import { companyLinks, contactLink, healthcareLinks, insightLinks, legalLinks, serviceGroups } from "@/config/navigation";
import type { NavigationGroup } from "@/types/navigation";

const footerServices = new Set([
  "web-development", "mobile-app-development", "custom-software-development", "ecommerce-development",
  "ui-ux-design", "cloud-devops", "ai-automation", "it-consulting",
]);

export const footerGroups: readonly NavigationGroup[] = [
  {
    title: "Company",
    links: [
      companyLinks.about, companyLinks.team, companyLinks.whyUs,
      companyLinks.process, companyLinks.engagement, companyLinks.careers, companyLinks.internships, { label: "Portfolio", href: routes.portfolio }, contactLink,
    ],
  },
  {
    title: "IT Services",
    links: serviceGroups.flatMap(({ links }) => links).filter(({ href }) => footerServices.has(href.split("/").at(-1) ?? "")),
  },
  { title: "Healthcare Solutions", links: healthcareLinks },
  {
    title: "Resources",
    links: [
      { ...insightLinks.blog, label: "Blog & Insights" }, insightLinks.caseStudies,
      insightLinks.technologies, insightLinks.architecture, insightLinks.quality, insightLinks.faq, ...legalLinks,
    ],
  },
];
