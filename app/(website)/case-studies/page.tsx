import { PortfolioListing } from "@/components/sections/portfolio/showcase";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/enterprise.css";
import "@/styles/portfolio.css";

export const metadata = pageMetadata(routes.caseStudies);
export default function Page() { return <PortfolioListing studies/>; }
