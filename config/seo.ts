import type { Metadata } from "next";
import { site } from "@/config/site";
import { routes, type WebsiteRoute } from "@/constants";

export const pageContent: Record<
  WebsiteRoute,
  { title: string; description: string; published?: true }
> = {
  [routes.home]: {
    title: `${site.name} | Healthcare Technology & Software Development Company`,
    description: "Discounts Pvt. Ltd. provides healthcare technology, telemedicine platform development, web development, mobile applications, e-commerce and custom enterprise software solutions.",
    published: true,
  },
  [routes.about]: {
    title: "About Us",
    description: `Meet ${site.name} and explore our approach to healthcare technology, telemedicine, e-commerce and enterprise software development.`,
    published: true,
  },
  [routes.services]: {
    title: "Services",
    description: "Explore software development, design, infrastructure, and consulting services.",
    published: true,
  },
  [routes.industries]: {
    title: "Industry-Specific Software Solutions",
    description: "Explore software workflows for ten industries, from healthcare and education to manufacturing, retail, hospitality and logistics.",
    published: true,
  },
  [routes.healthcare]: {
    title: "Healthcare Software & Telemedicine Development",
    description: `Explore healthcare software development, telemedicine platforms, hospital management systems, electronic medical records, online pharmacy solutions and healthcare mobile applications from ${site.name}`,
    published: true,
  },
  [routes.products]: {
    title: "Enterprise Software Products & Digital Solutions",
    description: "Browse healthcare and business software concepts by workflow, including enterprise ERP, school administration, fleet operations, CRM and multi-tenant SaaS.",
    published: true,
  },
  [routes.portfolio]: { title: "Software Development Portfolio", description: "Explore software projects, healthcare technology, enterprise software, mobile applications, e-commerce platforms and digital solution concepts from Discounts Pvt. Ltd.", published: true },
  [routes.caseStudies]: { title: "Software Development Case Studies", description: "Explore technical walkthroughs, design decisions, workflows and proposed software architectures from Discounts Pvt. Ltd.", published: true },
  [routes.technologies]: { title: "Software Development Technologies & Technology Stack", description: "Explore frontend, backend, mobile, database, cloud and automation tools and the criteria for selecting a maintainable software stack.", published:true },
  [routes.architecture]: { title: "Software Architecture & SaaS Engineering", description: "Explore full-stack, modular, distributed and multi-tenant reference architectures, including integration boundaries and data isolation.", published:true },
  [routes.process]: { title: "Software Development Process & Methodology", description: "Follow eight software delivery stages, from discovery and architecture through testing, release and ongoing improvement.", published:true },
  [routes.quality]: { title: "Software Quality Assurance & Application Security", description: "Explore testing methods, release readiness, secure design, data protection and workload-based performance checks.", published:true },
  [routes.engagement]: { title: "Software Development Engagement Models", description: "Compare fixed-scope development, time and materials, dedicated teams and maintenance arrangements against your project requirements.", published:true },
  [routes.team]: {title:"Our Team",description:"Meet the people behind Discounts software, design and engineering.",published:true},
  [routes.internships]: {title:"Technology Internships",description:"Explore technology learning paths and confirmed internship openings.",published:true},
  [routes.careers]: { title: "Technology Careers", description: "Explore confirmed positions, recruitment information and internships at Discounts Pvt. Ltd.",published:true },
  [routes.blog]: {title:"Technology Blog and Insights",description:"Perspectives on software development, healthcare technology, enterprise applications and digital transformation.",published:true},
  [routes.contact]: { title: "Contact", description: "Verified contact details are pending." },
  [routes.quote]: { title: "Get a Quote", description: "Online quote requests will be available in a future phase." },
  [routes.privacy]: { title: "Privacy Policy", description: "The privacy policy is pending publication." },
  [routes.terms]: { title: "Terms and Conditions", description: "The terms and conditions are pending publication." },
};

export const defaultMetadata: Metadata = {
  metadataBase: site.url,
  icons: { icon: { url: site.brand.faviconPath, type: "image/png" } },
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  robots: { index: Boolean(site.url), follow: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: site.url,
  },
  twitter: { card: "summary", title: site.name, description: site.description },
};

export function contentMetadata(title: string, description: string, path: string): Metadata {
  const url = site.url ? new URL(path.endsWith("/") ? path : `${path}/`, site.url) : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: site.name, title, description, url },
    twitter: { card: "summary", title, description },
  };
}

export function pageMetadata(path: WebsiteRoute): Metadata {
  const { title, description, published } = pageContent[path];
  return {
    ...contentMetadata(title, description, path),
    robots: { index: Boolean(published && site.url), follow: true },
  };
}
