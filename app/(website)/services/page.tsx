import { ServicesListing } from "@/components/sections/services/services-listing";
import { contentMetadata } from "@/config/seo";
import { site } from "@/config/site";
import { routes } from "@/constants";
import "@/styles/services.css";

export const metadata = contentMetadata(
  "IT Services & Software Development Solutions",
  `Explore software development, web development, mobile applications, healthcare technology, e-commerce, cloud services, AI automation and IT consulting solutions from ${site.name}`,
  routes.services,
);

export default function ServicesPage() {
  return <ServicesListing/>;
}
