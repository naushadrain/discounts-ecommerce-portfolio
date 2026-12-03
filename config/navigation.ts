import { routes } from "@/constants";
import { team } from "@/data/team";
import { partners } from "@/data/home-publication";
import { business, healthcare, industries, infrastructure, innovation, isHealthcareActive, isServiceActive, software, type Destination } from "@/data/navigation-destinations";
import type { NavigationGroup, NavigationItem, NavigationLink } from "@/types/navigation";

function destinationLinks(base: string, items: readonly Destination[]): NavigationLink[] {
  const published = base === routes.services ? items.filter(([slug]) => isServiceActive(slug)) : items;
  return published.map(([slug, label, description, icon]) => ({
    href: `${base}/${slug}`, label, description, icon,
  }));
}

export const startProject = { label: "Start a Project", href: routes.quote };
export const contactLink = { label: "Contact Us", href: routes.contact };
export const legalLinks = [
  { label: "Privacy Policy", href: routes.privacy },
  { label: "Terms & Conditions", href: routes.terms },
];
export const companyLinks = {
  about: { label: "About Us", href: routes.about, description: "Get to know Discounts Pvt. Ltd." },
  mission: { label: "Mission, Vision & Values", href: `${routes.about}#mission-vision` },
  team: { label: team.length ? "Leadership & Team" : "Company Culture", href: `${routes.about}#${team.length ? "team" : "culture"}` },
  whyUs: { label: "Why Choose Us", href: `${routes.about}#why-choose-us` },
  process: { label: "Our Development Process", href: routes.process },
  engagement: { label:"Engagement Models", href:routes.engagement },
  careers: { label: "Careers", href: routes.careers, description: "Explore career opportunities." },
  partners: { label: partners.length ? "Partners & Clients" : "Collaborate With Us", href: `${routes.about}#${partners.length ? "partners" : "global-reach"}` },
} satisfies Record<string, NavigationLink>;
export const insightLinks = {
  blog: { label: "Blog & Articles", href: routes.blog },
  caseStudies: { label: "Case Studies", href: routes.caseStudies },
  technologies: { label: "Technologies", href: routes.technologies },
  architecture: {label:"Software Architecture",href:routes.architecture},
  quality: {label:"Quality Assurance",href:routes.quality},
  faq: { label: "FAQs", href: `${routes.home}#faq` },
} satisfies Record<string, NavigationLink>;
export const serviceGroups: readonly NavigationGroup[] = [
  { title: "Software Development", links: destinationLinks(routes.services, software) },
  { title: "Design & Innovation", links: destinationLinks(routes.services, innovation) },
  { title: "Infrastructure & Support", links: destinationLinks(routes.services, infrastructure) },
];
export const healthcareLinks = [
  ...destinationLinks(routes.products, healthcare.filter(([slug]) => isHealthcareActive(slug))),
  { label: "View All Healthcare Solutions", href: routes.healthcare + "#healthcare-solutions" },
];
const industryLinks = destinationLinks(routes.industries, industries);

export const primaryNavigation: readonly NavigationItem[] = [
  { label: "Home", href: routes.home },
  { id: "company", label: "Company", groups: [{ links: Object.values(companyLinks) }] },
  {
    id: "services", label: "Services", groups: serviceGroups,
    overview: { label: "View All Services", href: routes.services },
  },
  {
    id: "solutions", label: "Solutions",
    groups: [
      { title: "Healthcare Technology", links: [{ label: "Healthcare Overview", href: routes.healthcare }, ...healthcareLinks] },
      { title: "Business Technology", links: [
        ...destinationLinks(routes.products, business),
        { label: "School Management", href: routes.products + "/school-management", icon: "school" },
      ] },
    ],
    featured: {
      label: "Explore Healthcare Solutions", href: routes.healthcare,
      description: "Explore technology for virtual care, hospitals, pharmacies, and clinical workflows.",
    },
    overview: { label: "View All Products & Solutions", href: routes.products },
  },
  {
    id: "industries", label: "Industries",
    groups: [{ links: industryLinks.slice(0, 5) }, { links: industryLinks.slice(5) }],
    overview: { label: "View All Industries", href: routes.industries },
  },
  { label: "Portfolio", href: routes.portfolio },
  { id: "insights", label: "Insights", groups: [{ links: Object.values(insightLinks) }] },
  { label: "Contact", href: routes.contact },
];
