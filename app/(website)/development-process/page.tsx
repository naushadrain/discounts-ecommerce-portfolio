import { ProcessGuide } from "@/components/sections/engineering/guides";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/engineering.css";

export const metadata = pageMetadata(routes.process);
export default function Page() { return <ProcessGuide/>; }
