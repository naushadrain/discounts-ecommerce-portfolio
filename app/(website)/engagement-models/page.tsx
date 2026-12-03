import { EngagementGuide } from "@/components/sections/engineering/guides";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/engineering.css";

export const metadata = pageMetadata(routes.engagement);
export default function Page() { return <EngagementGuide/>; }
