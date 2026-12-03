export const routes = {
  home: "/",
  about: "/about",
  services: "/services",
  industries: "/industries",
  healthcare: "/healthcare",
  products: "/products",
  portfolio: "/portfolio",
  caseStudies: "/case-studies",
  technologies: "/technologies",
  careers: "/careers",
  blog: "/blog",
  contact: "/contact",
  quote: "/get-a-quote",
  privacy: "/privacy-policy",
  terms: "/terms-and-conditions",
} as const;

export type WebsiteRoute = (typeof routes)[keyof typeof routes];
