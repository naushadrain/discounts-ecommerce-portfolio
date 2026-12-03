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
  [routes.technologies]: { title: "Technologies", description: "Technology profiles are pending." },
  [routes.careers]: { title: "Careers", description: "There are no published job listings." },
  [routes.blog]: { title: "Blog", description: "There are no published articles." },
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
